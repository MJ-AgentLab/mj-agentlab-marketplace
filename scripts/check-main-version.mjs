// Read committed trees only. A VERSION path change on main starts the release workflow.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

function parseVersion(raw) {
  if (!/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}(?:\r?\n)?$/.test(raw)) {
    throw new Error("Expected VERSION to contain a single X.Y.Z");
  }
  return raw.trim();
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Both files use the same line-level exclusions for code blocks and HTML comments.
function visibleText(raw, state) {
  if (state.fence) {
    if (state.fence.test(raw)) state.fence = undefined;
    return "";
  }
  const html = !state.comment && /^ {0,3}<(pre|script|style|textarea)(?=\s|>|$)/i.exec(raw);
  if (html) {
    const end = new RegExp("</" + html[1] + ">", "i");
    if (!end.test(raw)) state.fence = end;
    return "";
  }
  const opening = !state.comment && /^ {0,3}(`{3,}|~{3,})/.exec(raw);
  if (opening) {
    const run = opening[1];
    state.fence = new RegExp("^ {0,3}" + run[0] + "{" + run.length + ",}[ \\t]*$");
    return "";
  }
  // Preserve visible text on either side of one or more multiline comments.
  let visible = "", rest = raw;
  while (rest) {
    const marker = state.comment ? "-->" : "<!--";
    const i = rest.indexOf(marker);
    if (!state.comment) visible += i < 0 ? rest : rest.slice(0, i);
    if (i < 0) break;
    state.comment = !state.comment;
    rest = rest.slice(i + marker.length);
  }
  return visible;
}

function hasVersionBadge(readme, version) {
  const expected = "![Version](https://img.shields.io/badge/version-" + version + "-blue)";
  const versionImage = /!\[Version\]\(|!\[[^\]]*\]\(https:\/\/img\.shields\.io\/badge\/version-/i;
  const state = {};
  const lines = readme.split(/\r?\n/);
  const visible = lines.map(raw => visibleText(raw, state));
  // Require the repository's standalone paragraph. Soft breaks inside a code
  // span cannot delimit it. Comments and fenced blocks leave empty lines.
  const boundary = line => !line?.trim() || /^ {0,3}#{1,6}(?:[ \t]|$)/.test(line);
  let found = false;
  for (const [i, line] of visible.entries()) {
    if (/^(?: {4}| {0,3}\t)/.test(line) || !versionImage.test(line)) continue;
    if (found || line.trim() !== expected || lines[i].trim() !== expected) return false;
    if (!boundary(visible[i - 1]) || !boundary(visible[i + 1])) return false;
    found = true;
  }
  return found;
}

function hasNotesText(lines) {
  // Only definitions disappear from the rendered notes. Keep actual link uses.
  // A destination may follow a line break. A quoted title may itself span lines.
  const label = String.raw`^ {0,3}\[(?:\\.|[^\[\]\\\n])+\]:[ \t]*(?:\n[ \t]*)?`;
  const destination = String.raw`(?:<[^>\n]*>|\S+)`;
  const title = String.raw`(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^()\\])*\))`;
  const definition = new RegExp(label + destination
    + String.raw`(?:(?:[ \t]+|[ \t]*\n[ \t]*)` + title + String.raw`)?[ \t]*$`, "gm");
  // Indented lines and heading-like lines can belong to a reference title.
  // Remove complete definitions before testing the remaining lines for prose.
  return lines.join("\n").replace(definition, "").split("\n").some(line =>
    !/^(?: {4}| {0,3}\t| {0,3}#{3,6}\s)/.test(line) && /[\p{L}\p{N}]/u.test(line.replace(/<[^>]*>/g, "")));
}

function hasReleaseNotes(changelog, version) {
  // run-release reads the first raw matching heading and stops at the next raw
  // "## [". A hidden heading must never select or truncate different notes.
  const lines = changelog.split(/\r?\n/);
  const prefix = "## [" + version + "]";
  if (lines.filter(line => line.startsWith(prefix)).length !== 1) return false;
  const state = {};
  const body = [];
  let unreleased = false, selected = false;
  for (const raw of lines) {
    const boundary = raw.startsWith("## [");
    if (boundary && (state.fence || state.comment)) return false;
    const visible = visibleText(raw, state);
    if (boundary) {
      if (selected) return hasNotesText(body);
      if (!unreleased && raw.trimEnd() === "## [Unreleased]") {
        unreleased = true;
        continue;
      }
      if (!raw.startsWith(prefix + " - ") || !validDate(raw.slice(prefix.length + 3))) return false;
      selected = true;
      continue;
    }
    if (selected && /^ {0,3}#{1,2}(?:\s|$)/.test(visible)) return false;
    if (selected) body.push(visible);
  }
  return selected && !state.fence && !state.comment && hasNotesText(body);
}

export function checkVersion({ base, candidate, readme, changelog, tagExists }) {
  const before = parseVersion(base);
  const version = parseVersion(candidate);
  if (!hasVersionBadge(readme, version)) throw new Error("README version badge mismatch");
  if (base === candidate) return "unchanged";

  // A whitespace-only edit would also trigger a release. Compare the components numerically.
  const previous = before.split(".");
  const next = version.split(".");
  const first = next.findIndex((part, i) => part !== previous[i]);
  if (first < 0 || BigInt(next[first]) <= BigInt(previous[first])) {
    throw new Error("VERSION changes must advance the release version");
  }
  if (!hasReleaseNotes(changelog, version)) {
    throw new Error("VERSION requires matching, dated, nonempty top CHANGELOG notes");
  }
  if (tagExists("v" + version)) throw new Error("Release tag already exists");
  return "release candidate (requires explicit authorization)";
}

export function checkTrees(base, head) {
  if (![base, head].every(sha => /^[a-f0-9]{40}$/.test(sha))) throw new Error("Expected two full commit SHAs");
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  git("merge-base", base, head);
  function versionAt(sha) {
    if (!git("ls-tree", sha, "--", "VERSION").startsWith("100644 blob ")) {
      throw new Error("Missing VERSION or unexpected file mode");
    }
    return git("show", sha + ":VERSION");
  }
  return checkVersion({
    base: versionAt(base), candidate: versionAt(head),
    readme: git("show", head + ":README.md"), changelog: git("show", head + ":CHANGELOG.md"),
    tagExists: name => git("tag", "--list", name).trim() !== "",
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log("main VERSION:", checkTrees(process.argv[2], process.argv[3]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
