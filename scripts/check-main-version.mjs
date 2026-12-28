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

function hasReleaseNotes(changelog, version) {
  // run-release reads the first raw matching heading and stops at the next raw
  // "## [". A hidden heading must never select or truncate different notes.
  const lines = changelog.split(/\r?\n/);
  const prefix = "## [" + version + "]";
  if (lines.filter(line => line.startsWith(prefix)).length !== 1) return false;
  let fence, comment = false, unreleased = false, selected = false, prose = false;
  for (const raw of lines) {
    const boundary = raw.startsWith("## [");
    if (boundary && (fence || comment)) return false;
    if (fence) {
      if (fence.test(raw)) fence = undefined;
      continue;
    }
    const html = !comment && /^ {0,3}<(pre|script|style|textarea)(?=\s|>|$)/i.exec(raw);
    if (html) {
      const end = new RegExp("</" + html[1] + ">", "i");
      if (!end.test(raw)) fence = end;
      continue;
    }
    const opening = !comment && /^ {0,3}(`{3,}|~{3,})/.exec(raw);
    if (opening) {
      const run = opening[1];
      fence = new RegExp("^ {0,3}" + run[0] + "{" + run.length + ",}[ \\t]*$");
      continue;
    }
    if (boundary) {
      if (selected) return prose;
      if (!unreleased && raw.trimEnd() === "## [Unreleased]") {
        unreleased = true;
        continue;
      }
      if (!raw.startsWith(prefix + " - ") || !validDate(raw.slice(prefix.length + 3))) return false;
      selected = true;
      continue;
    }
    // Preserve visible text on either side of one or more multiline comments.
    let visible = "", rest = raw;
    while (rest) {
      const marker = comment ? "-->" : "<!--";
      const i = rest.indexOf(marker);
      if (!comment) visible += i < 0 ? rest : rest.slice(0, i);
      if (i < 0) break;
      comment = !comment;
      rest = rest.slice(i + marker.length);
    }
    if (selected && /^ {0,3}#{1,2}(?:\s|$)/.test(visible)) return false;
    if (!selected || /^(?: {4}|\t| {0,3}#{3,6}\s)/.test(visible)) continue;
    if (/[\p{L}\p{N}]/u.test(visible.replace(/<[^>]*>/g, ""))) prose = true;
  }
  return selected && prose && !fence && !comment;
}

export function checkVersion({ base, candidate, readme, changelog, tagExists }) {
  const before = parseVersion(base);
  const version = parseVersion(candidate);
  const badges = [...readme.matchAll(/https:\/\/img\.shields\.io\/badge\/version-([^-)\s]+)-blue\b/g)];
  if (badges.length !== 1 || badges[0][1] !== version) throw new Error("README version badge mismatch");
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
