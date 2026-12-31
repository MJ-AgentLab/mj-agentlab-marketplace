import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { parseDocument } from "yaml";
import { frozenEvidenceResources } from "./frozen-evidence-resources.mjs";
import { validateIntentInventory, declaresIntent, INTENT_INDEX } from "./intent-harness.mjs";

export const COMPATIBILITY_PATH = "docs/_meta/document-layer-compatibility.json";
export const COMPATIBILITY_SOURCE = "a2a57d11cfb2a43ccc19bf0c54c44a242a3cc9cd";
// Pins the reviewed inventory, not a signature or a replacement for PR review.
export const COMPATIBILITY_SHA256 = "88677eef5e88ed1d3e8592d2f3d0d255d37ee96c64302ca98b509fddf2ba3796";
const TYPES = new Set(["adr", "guide", "runbook", "spec", "standard", "postmortem", "plan", "report", "intent"]);
const PROJECT_DOCS = new Map([["docs/PROJECT.md", "project"], ["docs/CONSTITUTION.md", "constitution"]]);
const WORK_DIRECTORY = /^([A-Z][A-Z0-9]*)-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORK_CORE = ["INTENT.md", "DESIGN.md", "PLAN.md"];
const WORK_INTENT_SECTIONS = ["问题与现状", "期望结果", "成功判断", "范围与约束", "来源与接受基线", "未决项"];
const FIELDS = ["type", "scope", "summary", "owner", "created", "updated", "state", "version"];
const LOCATORS = ["related", "supersedes", "replaced-by", "plan", "report", "canonical", "sources", "requirements", "acceptance", "implementation", "evidence"];
const SHA = /^[0-9a-f]{64}$/, COMMIT = /^[0-9a-f]{40}$/;
const nonempty = value => typeof value === "string" && !!value.trim();
export const sha256 = bytes => crypto.createHash("sha256").update(bytes).digest("hex");
const blob = bytes => crypto.createHash("sha1").update(`blob ${bytes.length}\0`).update(bytes).digest("hex");
const exact = (value, keys, optional = []) => {
  if (!value || typeof value !== "object" || Array.isArray(value) || keys.some(key => !Object.hasOwn(value, key)) || Object.keys(value).some(key => ![...keys, ...optional].includes(key))) throw new Error("unexpected or missing schema fields");
};
function parse(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) throw new Error("missing YAML frontmatter");
  const document = parseDocument(match[1], { uniqueKeys: true });
  if (document.errors.length) throw new Error(document.errors.map(error => error.message).join("; "));
  const metadata = document.toJS();
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) throw new Error("frontmatter must be a mapping");
  return { metadata, body: text.slice(match[0].length) };
}
function parseJson(text) {
  const document = parseDocument(text, { uniqueKeys: true });
  if (document.errors.length) throw new Error(`duplicate or invalid JSON keys: ${document.errors.map(error => error.message).join("; ")}`);
  return JSON.parse(text);
}
function validDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;
}
function relativePath(value) {
  if (!nonempty(value) || path.isAbsolute(value) || /[\\:\0]/.test(value) || value.split("/").some(part => !part || part === "." || part === "..")) throw new Error(`invalid owned path: ${value}`);
  return value;
}
function rejectLegacyPlanRoot(root) {
  // Reject every entity, including empty directories and dangling links.
  if (fs.lstatSync(path.join(root, "plan"), { throwIfNoEntry: false })) throw new Error("legacy plan root is forbidden; task documents must use plans/");
}
export function documentResource(root, relative, { allowDirectory = false } = {}) {
  relativePath(relative);
  if (fs.lstatSync(root).isSymbolicLink()) throw new Error("document root must not be a symlink or junction");
  let file = root;
  for (const part of relative.split("/")) {
    file = path.join(file, part);
    if (fs.lstatSync(file).isSymbolicLink()) throw new Error(`document resource must not contain a symlink or junction: ${relative}`);
  }
  const stat = fs.statSync(file);
  if (!stat.isFile() && !(allowDirectory && stat.isDirectory())) throw new Error(`document resource must be an ordinary file: ${relative}`);
  return file;
}
function walk(root, relative) {
  const directory = path.join(root, relative);
  if (!fs.existsSync(directory)) return [];
  if (fs.lstatSync(directory).isSymbolicLink()) throw new Error(`document directory must not be a symlink or junction: ${relative}`);
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const next = `${relative}/${entry.name}`;
    if (entry.isSymbolicLink()) throw new Error(`document resource must not contain a symlink or junction: ${next}`);
    return entry.isDirectory() ? walk(root, next) : [next];
  });
}
function intentCandidateBytes(root, relative) {
  const file = documentResource(root, relative);
  if (/\.md$/i.test(relative) || declaresIntent(relative, "") || relative.startsWith("docs/intent/")) return fs.readFileSync(file);
  // Every formal file is classified. Only opening frontmatter needs a full
  // text read, so a renamed .bin original cannot hide among binary evidence.
  const descriptor = fs.openSync(file, "r"), leading = Buffer.alloc(5);
  let count;
  try { count = fs.readSync(descriptor, leading, 0, leading.length, 0); }
  finally { fs.closeSync(descriptor); }
  return /^---\r?\n/.test(leading.subarray(0, count).toString("utf8")) ? fs.readFileSync(file) : null;
}
function proseLinks(body) {
  const prose = body.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1\s*$/gm, "").replace(/`[^`\n]+`/g, "");
  return [...prose.matchAll(/\]\(([^)\r\n]+)\)/g)].map(match => match[1]);
}
function locatorValues(metadata) {
  return LOCATORS.flatMap(key => {
    if (!Object.hasOwn(metadata, key)) return [];
    const value = metadata[key];
    if (nonempty(value)) return [value];
    if (Array.isArray(value) && value.every(nonempty)) return value;
    throw new Error(`document locator ${key} must be a string or string array`);
  });
}
function localTarget(root, relative, target) {
  target = target.trim().replace(/^<|>$/g, "");
  if (/^(?:https?:|mailto:|#)/i.test(target)) return null;
  if (/^[a-z][a-z0-9+.-]*:|^[\\/]|[{}<>\0]/i.test(target)) throw new Error(`unsupported document locator: ${target}`);
  let pathname;
  try { pathname = decodeURIComponent(target.split("#")[0]); } catch { throw new Error(`invalid document locator encoding: ${target}`); }
  if (!pathname) return null;
  const result = path.posix.normalize(path.posix.join(path.posix.dirname(relative), pathname)).replace(/\/$/, "");
  if (result === "plan" || result.startsWith("plan/")) throw new Error(`legacy plan locator is forbidden: ${target}`);
  documentResource(root, result, { allowDirectory: true });
  return result;
}
function gitBytes(root, commit, relative) {
  if (typeof commit !== "string" || !COMMIT.test(commit)) throw new Error("source commit must be a full lowercase Git SHA string");
  relativePath(relative);
  if (!fs.existsSync(path.join(root, ".git"))) return null; // portable ordinary copy
  const available = spawnSync("git", ["--no-replace-objects", "cat-file", "-t", commit], { cwd: root, env: { ...process.env, LC_ALL: "C" }, encoding: "utf8", windowsHide: true, timeout: 10000 });
  if (available.error && available.error.code !== "ENOENT") throw new Error(`cannot determine Git source availability: ${available.error.message}`);
  if (available.error?.code === "ENOENT") return null;
  if (available.status !== 0) {
    if (/could not get object info|Not a valid object name/i.test(available.stderr)) return null;
    throw new Error(`cannot inspect Git source availability: ${available.stderr.trim()}`);
  }
  if (available.stdout.trim() !== "commit") throw new Error("source Git object must be a commit");
  const args = ["--no-replace-objects", "ls-tree", "-z", commit, "--", relative];
  const listing = spawnSync("git", args, { cwd: root, encoding: "utf8", windowsHide: true, timeout: 10000, maxBuffer: 1024 * 1024 });
  if (listing.status !== 0) throw new Error(`cannot inspect available Git source: ${commit}:${relative}`);
  const record = listing.stdout.split("\0").filter(Boolean);
  if (record.length !== 1 || !record[0].startsWith("100644 blob ") && !record[0].startsWith("100755 blob ") || record[0].split("\t")[1] !== relative) throw new Error(`source is missing or is not an ordinary Git file: ${commit}:${relative}`);
  const result = spawnSync("git", ["--no-replace-objects", "show", "--no-textconv", `${commit}:${relative}`], { cwd: root, windowsHide: true, timeout: 10000, maxBuffer: 32 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`cannot read Git source: ${commit}:${relative}`);
  return result.stdout;
}

/** Real-byte closure for Agent reading in isolated smoke sources. */
export function collectNavigationResources(root, seeds, { onEvidence = () => {} } = {}) {
  rejectLegacyPlanRoot(root);
  const pending = [...seeds], collected = new Set();
  // An isolated projection must retain the whole formal identity collection,
  // including an unlinked deprecated original, not just the visible index links.
  for (const relative of walk(root, "docs")) {
    const bytes = intentCandidateBytes(root, relative);
    if (relative === INTENT_INDEX || bytes && declaresIntent(relative, bytes.toString("utf8"))) pending.push(relative);
  }
  while (pending.length) {
    const relative = pending.pop();
    if (collected.has(relative)) continue;
    const file = documentResource(root, relative, { allowDirectory: true });
    if (/(?:^|\/)(?:\.git|\.env[^/]*|credentials[^/]*)(?:\/|$)/i.test(relative)) throw new Error(`restricted navigation dependency: ${relative}`);
    collected.add(relative);
    if (fs.statSync(file).isDirectory()) {
      pending.push(...walk(root, relative));
      continue;
    }
    const archivedIntent = relative.startsWith("docs/archive/") && declaresIntent(relative, fs.readFileSync(file, "utf8"));
    if (/^docs\/_templates\//.test(relative) || relative.startsWith("docs/archive/") && !archivedIntent || /^\.github\/(?:PULL_REQUEST_TEMPLATE|ISSUE_TEMPLATE)\//.test(relative) || /^plans\/[^/]+\/evidence\/sources\//.test(relative) || path.posix.basename(relative) === "CHANGELOG.md") continue;
    if (relative.endsWith(".md")) {
      const text = fs.readFileSync(file, "utf8"), parsed = text.startsWith("---") ? parse(text) : { metadata: {}, body: text };
      for (const target of [...proseLinks(parsed.body), ...locatorValues(parsed.metadata)]) {
        // Absolute provenance locators are traceability only, never a local dependency.
        if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(target.trim())) continue;
        const resolved = localTarget(root, relative, target);
        if (resolved) pending.push(resolved);
      }
    } else if (/^plans\/[^/]+\/source-bindings\.json$/.test(relative)) {
      const directory = path.posix.dirname(relative), bindings = validateSourceBindings(root, directory);
      for (const source of bindings.sources) {
        const snapshot = source.kind === "snapshot" ? source.path : source.snapshot;
        if (snapshot) pending.push(`${directory}/${snapshot}`);
        else throw new Error(`portable source binding requires a controlled snapshot: ${source.id}`);
      }
    } else if (relative.endsWith(".json")) {
      const frozen = frozenEvidenceResources(root, relative, documentResource);
      if (frozen) { pending.push(...frozen.resources); onEvidence(frozen.coverage); }
    }
  }
  return [...collected].sort();
}

export function validateCompatibility(root) {
  const file = documentResource(root, COMPATIBILITY_PATH), bytes = fs.readFileSync(file);
  if (sha256(bytes) !== COMPATIBILITY_SHA256) throw new Error("compatibility inventory differs from its reviewed pin");
  const manifest = parseJson(bytes.toString("utf8"));
  exact(manifest, ["schemaVersion", "sourceCommit", "documents"]);
  if (manifest.schemaVersion !== 1 || manifest.sourceCommit !== COMPATIBILITY_SOURCE || !Array.isArray(manifest.documents)) throw new Error("invalid compatibility source identity");
  const entries = new Map();
  for (const entry of manifest.documents) {
    exact(entry, ["path", "sha256", "gitBlob"]);
    relativePath(entry.path);
    if (!entry.path.startsWith("docs/") || /\/(?:archive|_templates|evidence)\//.test(entry.path) || !entry.path.endsWith(".md") || typeof entry.sha256 !== "string" || !SHA.test(entry.sha256) || typeof entry.gitBlob !== "string" || !COMMIT.test(entry.gitBlob) || entries.has(entry.path)) throw new Error("invalid or duplicate compatibility entry");
    entries.set(entry.path, entry);
  }
  return { manifest, entries };
}

/** Rebuildable proof of the pinned inventory against original Git objects. */
export function verifyCompatibilityGitSource(root) {
  const { manifest } = validateCompatibility(root);
  for (const entry of manifest.documents) {
    const bytes = gitBytes(root, manifest.sourceCommit, entry.path);
    if (!bytes || sha256(bytes) !== entry.sha256 || blob(bytes) !== entry.gitBlob) throw new Error(`compatibility Git bytes differ or unavailable: ${entry.path}`);
  }
  return { sourceCommit: manifest.sourceCommit, documents: manifest.documents.length };
}
function legacyMatches(bytes, entry) {
  if (sha256(bytes) === entry.sha256) return true;
  // Only the deterministic text checkout representation is accepted. Frozen evidence
  // and source snapshots are never normalized by this compatibility mechanism.
  const original = Buffer.from(bytes.toString("utf8").replaceAll("\r\n", "\n"));
  return sha256(original) === entry.sha256 && bytes.equals(Buffer.from(original.toString("utf8").replaceAll("\n", "\r\n")));
}
function trackingUrl(value) {
  if (typeof value !== "string") return false;
  if (/^https:\/\/github\.com\/MJ-AgentLab\/mj-agentlab-marketplace\/(?:issues|pull)\/[1-9]\d*$/.test(value)) return true;
  const uuid = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
  return new RegExp(`^(?:codex:\/\/threads\/|https:\/\/chatgpt\\.com\/c\/)${uuid}$`, "i").test(value);
}

// A fence belongs to its containing quote. Leaving that quote also ends
// an unclosed fence, and a deeper quoted marker cannot close an outer fence.
function proseBlocks(body) {
  let fence, paragraphDepth;
  return body.split(/\r?\n/).map(raw => {
    let line = raw, depth = 0;
    while (/^ {0,3}>/.test(line)) {
      line = line.replace(/^ {0,3}>[ \t]?/, "");
      depth++;
    }
    if (fence && depth < fence.depth) fence = undefined;
    const mark = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (depth === fence.depth && mark && mark[1].startsWith(fence.marker) && !mark[2].trim()) fence = undefined;
      return "";
    }
    if (mark) {
      fence = { depth, marker: mark[1] };
      paragraphDepth = undefined;
      return "";
    }
    // Four columns cannot start an indented code block inside a paragraph.
    if (/^(?: {4}| {0,3}\t)/.test(line) && depth !== paragraphDepth) return "";
    paragraphDepth = !line.trim() || /^ {0,3}#{1,6}(?:[ \t]|$)/.test(line) ? undefined : depth;
    return raw;
  }).join("\n").replace(/<!--[\s\S]*?(?:-->|$)/g, "");
}
function visibleText(body) {
  // Code spans can cross soft line breaks, but never a paragraph boundary.
  // Keep the original text for heading anchors in proseBlocks.
  const blocks = [];
  let paragraphDepth;
  for (const line of proseBlocks(body).split("\n")) {
    const [, prefix, content] = line.match(/^((?: {0,3}>[ \t]?)*)(.*)$/);
    const depth = prefix.split(">").length - 1;
    const separate = !content.trim() || /^ {0,3}#{1,6}(?:[ \t]|$)/.test(content);
    if (separate || depth !== paragraphDepth || /^ {0,3}(?:[-+*]|\d{1,9}[.)])[ \t]/.test(content)) {
      blocks.push(line);
    } else {
      blocks[blocks.length - 1] += "\n" + line;
    }
    paragraphDepth = separate ? undefined : depth;
  }
  return blocks.map(block => block.replace(/(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)/gs, "CODE")).join("\n");
}
function documentSections(text, id) {
  const titles = [...text.matchAll(/^# [ \t]*(\S.*)$/gm)];
  if (titles.length !== 1 || id && !new RegExp("^" + id + "[ ·｜|:：—-]").test(titles[0][1]))
    throw new Error("expected one H1" + (id ? " starting with Work ID " + id : ""));
  const headings = [...text.matchAll(/^## [ \t]*(\S.*)$/gm)];
  if (headings.length < 2) throw new Error("expected at least two substantive H2 sections");
  for (const [i, heading] of headings.entries()) {
    const content = text.slice(heading.index + heading[0].length, headings[i + 1]?.index);
    if (!content.trim()) throw new Error("empty section: " + heading[1]);
  }
  return { intro: text.slice(0, headings[0].index), sections: headings.map(match => match[1].trim()) };
}
// Images, escaped links and stray closing brackets never supply navigation.
function navigationLinks(text) {
  return [...text.matchAll(/(?<![!\\])\[[^\]\r\n]+\]\(([^)\r\n]+)\)/g)].map(match => match[1].trim());
}
function checkedTarget(root, relative, value) {
  if (trackingUrl(value)) return null;
  const target = localTarget(root, relative, value);
  const locator = value.trim().replace(/^<|>$/g, "");
  const fragment = locator.slice(locator.indexOf("#") + 1);
  if (fragment && locator.includes("#") && (target || locator.startsWith("#"))) {
    if (!(target ?? relative).endsWith(".md")) throw new Error("expected Markdown heading: " + value);
    const file = documentResource(root, target ?? relative);
    const anchors = new Set();
    for (const heading of proseBlocks(fs.readFileSync(file, "utf8")).matchAll(/^ {0,3}#{1,6}[ \t]+(.+)$/gm)) {
      const base = heading[1].replace(/[ \t]+#+[ \t]*$/, "").trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}_ -]/gu, "").replaceAll(" ", "-");
      let anchor = base;
      for (let i = 1; anchors.has(anchor); i++) anchor = base + "-" + i;
      anchors.add(anchor);
    }
    if (!anchors.has(decodeURIComponent(fragment))) throw new Error("missing heading: " + value);
  }
  return target;
}
function workDocument(root, relative, id, body) {
  const name = path.posix.basename(relative);
  if (relative.split("/").length !== 3 || ![...WORK_CORE, "REPORT.md"].includes(name))
    throw new Error("unexpected Work ID document; do not mix task formats");
  if (/^---\r?\n/.test(body) || /〈[^〉\r\n]+〉/.test(body)) throw new Error("use instantiated Markdown work records without YAML or template prompts");
  const text = visibleText(body), { intro, sections } = documentSections(text, id);
  if (name === "INTENT.md" && WORK_INTENT_SECTIONS.some((title, i) => sections[i] !== title || sections.lastIndexOf(title) !== i))
    throw new Error("expected ordered unique INTENT sections including 来源与接受基线");
  const links = navigationLinks(intro);
  // A public Work ID can point at its own plan when the session URL is private.
  // checkedTarget below verifies both the file and the actual heading.
  const planStatus = `PLAN.md#${id.toLowerCase()}-进度`;
  const tracking = links.filter(link => trackingUrl(link) || link === planStatus);
  if (tracking.length !== 1) throw new Error("expected one stable tracking URL in work introduction");
  const destinations = new Map(proseLinks(text).map(link => [link.trim(), checkedTarget(root, relative, link)]));
  const nav = links.map(link => destinations.get(link));
  const directory = path.posix.dirname(relative);
  for (const other of name === "REPORT.md" ? ["PLAN.md"] : WORK_CORE) {
    if (other !== name && !nav.includes(directory + "/" + other)) throw new Error("missing sibling link: " + other);
  }
  if (name === "INTENT.md" && !nav.includes("docs/PROJECT.md") && !nav.includes("README.md"))
    throw new Error("INTENT must link PROJECT directly or via README");
  const targets = navigationLinks(text).map(link => destinations.get(link)).filter(Boolean);
  return { metadata: { type: name.slice(0, -3).toLowerCase(), layer: "working", tracking: tracking[0] }, body, targets, legacy: false };
}

function validateProjectNavigation(root, documents) {
  for (const relative of ["README.md", "AGENTS.md", "docs/INDEX.md", ...PROJECT_DOCS.keys()]) {
    const body = relative.startsWith("docs/") ? documents.get(relative)?.body : fs.readFileSync(documentResource(root, relative), "utf8");
    if (!body) throw new Error("missing project entry: " + relative);
    const links = navigationLinks(visibleText(body));
    const targets = links.map(link => checkedTarget(root, relative, link));
    for (const required of PROJECT_DOCS.keys()) {
      if (required !== relative && !targets.includes(required)) throw new Error(relative + " must link " + required);
    }
  }
}

export function validateSourceBindings(root, taskDirectory) {
  relativePath(taskDirectory);
  if (!/^plans\/[^/]+$/.test(taskDirectory)) throw new Error("source binding must belong to one task directory");
  const task = path.posix.basename(taskDirectory), relative = `${taskDirectory}/source-bindings.json`;
  const value = parseJson(fs.readFileSync(documentResource(root, relative), "utf8"));
  exact(value, ["schemaVersion", "task", "sources"]);
  if (value.schemaVersion !== 1 || value.task !== task || !Array.isArray(value.sources) || !value.sources.length) throw new Error("invalid task source binding identity");
  const ids = new Set();
  const snapshotBytes = local => {
    relativePath(local);
    if (!local.startsWith("evidence/sources/")) throw new Error("source snapshot must be controlled in task evidence/sources");
    return fs.readFileSync(documentResource(root, `${taskDirectory}/${local}`));
  };
  for (const source of value.sources) {
    const common = ["id", "kind", "path", "sha256", "purpose", "scope"];
    if (source.kind === "git") exact(source, [...common, "commit"], ["snapshot"]);
    else if (source.kind === "snapshot") exact(source, [...common, "original"]);
    else throw new Error("source kind must be git or snapshot");
    if (!nonempty(source.id) || ids.has(source.id) || typeof source.sha256 !== "string" || !SHA.test(source.sha256) || !nonempty(source.purpose) || !nonempty(source.scope)) throw new Error("invalid source identity/hash/purpose/scope");
    ids.add(source.id);
    let bytes;
    if (source.kind === "git") {
      bytes = gitBytes(root, source.commit, source.path);
      if (source.snapshot !== undefined) {
        const snapshot = snapshotBytes(source.snapshot);
        if (sha256(snapshot) !== source.sha256) throw new Error(`source snapshot SHA-256 differs: ${source.id}`);
        if (!bytes) bytes = snapshot;
      }
      if (!bytes) throw new Error(`Git source is unavailable without a controlled snapshot: ${source.id}`);
    } else {
      if (!nonempty(source.original)) throw new Error("snapshot original locator is required");
      bytes = snapshotBytes(source.path);
    }
    if (sha256(bytes) !== source.sha256) throw new Error(`source SHA-256 differs: ${source.id}`);
  }
  return value;
}

/** Governed documents only; frozen evidence, archive/templates and native formats retain their contracts. */
export function validateDocumentation(root, { file } = {}) {
  root = path.resolve(root);
  const errors = [], documents = new Map(), tasks = [];
  const check = (label, run) => { try { return run(); } catch (error) { errors.push(`${label}: ${error.message}`); } };
  check("task document root", () => rejectLegacyPlanRoot(root));
  const compatibility = check(COMPATIBILITY_PATH, () => validateCompatibility(root));
  const entries = compatibility?.entries ?? new Map();
  const taskNames = new Set(), workIds = new Map();
  const inventory = check("documentation inventory", () => {
    documentResource(root, "docs", { allowDirectory: true });
    const paths = [...walk(root, "docs"), ...walk(root, "plans")];
    if (fs.existsSync(path.join(root, "plans"))) {
      for (const task of fs.readdirSync(path.join(root, "plans"))) {
        taskNames.add(task);
        const id = WORK_DIRECTORY.exec(task)?.[1];
        if (!id) continue;
        if (workIds.has(id)) errors.push("duplicate Work ID " + id + ": " + workIds.get(id) + ", " + task);
        workIds.set(id, task);
      }
    }
    return paths;
  });
  const paths = inventory ?? [];
  if (file !== undefined) check("requested document", () => { relativePath(file); documentResource(root, file); if (!paths.includes(file)) throw new Error("requested document is outside the formal collection"); });
  const rawSources = new Set();
  for (const relative of paths.filter(relative => /^plans\/[^/]+\/source-bindings\.json$/.test(relative))) check(relative, () => {
    const taskDirectory = path.posix.dirname(relative), bindings = validateSourceBindings(root, taskDirectory);
    for (const source of bindings.sources) {
      const snapshot = source.kind === "snapshot" ? source.path : source.snapshot;
      if (snapshot) rawSources.add(`${taskDirectory}/${snapshot}`);
    }
  });
  const contents = new Map();
  const intentFiles = paths.map(relative => {
    try { const bytes = intentCandidateBytes(root, relative); if (bytes) contents.set(relative, bytes); return { relative, text: bytes?.toString("utf8") ?? "" }; }
    catch (error) { return { relative, error }; }
  });
  const intents = validateIntentInventory(intentFiles, { complete: inventory !== undefined, excludedSnapshots: rawSources });
  errors.push(...intents.errors);
  for (const relative of paths.filter(relative => /\.md$/i.test(relative) && !/^docs\/(?:archive|_templates)\//.test(relative) && !rawSources.has(relative))) check(relative, () => {
    const bytes = contents.get(relative) ?? fs.readFileSync(documentResource(root, relative)), text = bytes.toString("utf8");
    const workId = relative.startsWith("plans/") && WORK_DIRECTORY.exec(relative.split("/")[1])?.[1];
    if (workId) {
      documents.set(relative, workDocument(root, relative, workId, text));
      return;
    }
    const { metadata, body } = parse(text);
    for (const field of FIELDS) if (!nonempty(metadata[field])) throw new Error(`missing or invalid document field ${field}`);
    const projectType = PROJECT_DOCS.get(relative);
    if (projectType ? metadata.type !== projectType : !TYPES.has(metadata.type)) throw new Error("unsupported document type");
    if (!["draft", "active", "deprecated", "archived"].includes(metadata.state)) throw new Error("unsupported document state");
    if (!validDate(metadata.created) || !validDate(metadata.updated) || metadata.updated < metadata.created) throw new Error("invalid document dates");
    const filename = path.posix.basename(relative);
    if (!projectType && filename !== "INDEX.md" && !filename.startsWith(`[${metadata.type.toUpperCase()}]_`)) throw new Error("document filename must match its type");
    if (filename === "INDEX.md" && metadata.type !== "guide") throw new Error("INDEX document type must be guide");
    const legacy = !Object.hasOwn(metadata, "layer") && entries.has(relative) && legacyMatches(bytes, entries.get(relative));
    if (!legacy && !["canonical", "working"].includes(metadata.layer)) throw new Error("document layer must be canonical or working; changed/new documents cannot use legacy compatibility");
    if (["plan", "report"].includes(metadata.type) && metadata.layer !== "working") throw new Error("PLAN and REPORT must be working documents");
    if (projectType) {
      if (metadata.layer !== "canonical") throw new Error("project documents must be canonical");
      documentSections(visibleText(body));
    } else if (relative.startsWith("plans/")) {
      const parts = relative.split("/");
      if (parts.length !== 3 || !/^(?:[1-9]\d*-)?[a-z0-9]+(?:-[a-z0-9]+)*$/.test(parts[1]) || metadata.layer !== "working" || metadata.task !== parts[1] || !trackingUrl(metadata.tracking)) throw new Error("task document requires plans/<stable-task>/, working layer, matching task and stable tracking URL");
    } else {
      if (relative !== "docs/INDEX.md" && !/^docs\/(?:rule|adr|spec|guide|runbook|postmortem|intent)\//.test(relative)) throw new Error("document must use a maintained docs domain directory");
      if (metadata.layer === "working" && !nonempty(metadata.purpose)) throw new Error("public/field working document requires purpose and owner");
      const directory = { standard: "rule", adr: "adr", guide: "guide", runbook: "runbook", spec: "spec", postmortem: "postmortem", intent: "intent" }[metadata.type];
      if (metadata.layer === "canonical" && relative !== "docs/INDEX.md" && relative !== INTENT_INDEX && !relative.startsWith(`docs/${directory}/`)) throw new Error("canonical document directory must match its maintained domain/type");
    }
    const targets = [...proseLinks(body), ...locatorValues(metadata)].map(target => localTarget(root, relative, target)).filter(Boolean);
    documents.set(relative, { metadata, body, targets, legacy });
  });
  for (const [relative, item] of intents.documents) if (relative.startsWith("docs/archive/")) check(relative, () => {
    const targets = [...proseLinks(item.body), ...locatorValues(item.metadata)].map(target => localTarget(root, relative, target)).filter(Boolean);
    documents.set(relative, { ...item, targets, legacy: false });
  });
  if (intents.documents.size) check(INTENT_INDEX, () => {
    const index = documents.get(INTENT_INDEX);
    if (!index) throw new Error("formal INTENT originals require their guide/canonical INDEX");
    const registrations = proseLinks(index.body).map(target => localTarget(root, INTENT_INDEX, target)).filter(Boolean);
    for (const relative of intents.documents.keys()) {
      const count = registrations.filter(target => target === relative).length;
      if (count !== 1) throw new Error(`INTENT INDEX must register every formal original exactly once: ${relative} (found ${count})`);
    }
  });
  if (workIds.size || [...PROJECT_DOCS.keys()].some(relative => paths.includes(relative)))
    check("project navigation", () => validateProjectNavigation(root, documents));
  for (const task of taskNames) check(`plans/${task}`, () => {
    const directory = `plans/${task}`, index = documents.get(`${directory}/INDEX.md`);
    const members = [...documents.entries()].filter(([relative]) => relative.startsWith(`${directory}/`));
    const workId = WORK_DIRECTORY.exec(task)?.[1];
    if (workId) {
      const [intent, design, plan] = WORK_CORE.map(name => directory + "/" + name);
      const report = directory + "/REPORT.md", sources = directory + "/source-bindings.json";
      for (const required of [intent, design, plan]) {
        if (!documents.has(required)) throw new Error("missing or invalid work document: " + required);
      }
      if (new Set(members.map(([, item]) => item.metadata.tracking)).size !== 1)
        throw new Error("work documents must share the same stable tracking URL");
      for (const target of [report, sources]) {
        if (paths.includes(target) && !documents.get(plan).targets.includes(target))
          throw new Error("PLAN must link " + target);
      }
      tasks.push({ task, workId, intent, design, plan, report: documents.has(report) ? report : null });
      return;
    }
    const plans = members.filter(([, item]) => item.metadata.type === "plan"), reports = members.filter(([, item]) => item.metadata.type === "report");
    if (!index || plans.length !== 1 || reports.length > 1) throw new Error("task requires one INDEX, exactly one main PLAN and at most one main REPORT");
    if (members.some(([, item]) => item.metadata.tracking !== index.metadata.tracking)) throw new Error("task documents must share the same stable tracking URL");
    if (!Object.hasOwn(index.metadata, "plan")) throw new Error("INDEX plan metadata is required");
    if (reports.length && !Object.hasOwn(index.metadata, "report")) throw new Error("INDEX report metadata is required when the REPORT exists");
    if (!index.targets.includes(plans[0][0]) || reports.some(([relative]) => !index.targets.includes(relative))) throw new Error("task INDEX must navigate to its main PLAN and REPORT");
    for (const [key, candidates] of [["plan", plans], ["report", reports]]) if (Object.hasOwn(index.metadata, key)) {
      if (!nonempty(index.metadata[key]) || candidates.length !== 1 || localTarget(root, `${directory}/INDEX.md`, index.metadata[key]) !== candidates[0][0]) throw new Error(`INDEX ${key} metadata must identify its main document`);
    }
    const canonical = index.metadata.canonical;
    if (!Array.isArray(canonical) || !canonical.length || canonical.some(target => {
      if (!nonempty(target)) return true;
      const resolved = localTarget(root, `${directory}/INDEX.md`, target);
      return !/^docs\/(?:rule|adr|spec|guide|runbook|postmortem|intent)\/.+\.md$/.test(resolved ?? "") || documents.get(resolved)?.metadata.layer !== "canonical";
    })) throw new Error("task INDEX requires validated explicit canonical domain-document navigation");
    if (paths.includes(`${directory}/source-bindings.json`)) {
      if (!nonempty(index.metadata.sources) || localTarget(root, `${directory}/INDEX.md`, index.metadata.sources) !== `${directory}/source-bindings.json`) throw new Error("INDEX sources metadata must identify its source-bindings.json");
      if (!index.targets.includes(`${directory}/source-bindings.json`)) throw new Error("task INDEX must navigate to source-bindings.json");
      validateSourceBindings(root, directory);
    }
    tasks.push({ task, plan: plans[0][0], report: reports[0]?.[0] ?? null });
  });
  return { ok: errors.length === 0, errors, documents: documents.size, tasks, legacyDocuments: [...documents.values()].filter(document => document.legacy).length, intents: { documents: intents.documents.size, identities: intents.identities, uniqueness: intents.uniqueness }, ...(file === undefined ? {} : { requestedFile: file, validationScope: "complete-formal-collection" }) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2), root = args[0] && !args[0].startsWith("--") ? args.shift() : path.resolve(import.meta.dirname, "..");
  if (args.length && (args.length !== 2 || args[0] !== "--file")) throw new Error("expected [repository] [--file relative-document]");
  const result = validateDocumentation(root, args.length ? { file: args[1] } : {});
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  process.exitCode = result.ok ? 0 : 1;
}
