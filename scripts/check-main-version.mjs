// Read committed trees only. A VERSION path change on main starts the release workflow.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

function parseVersion(raw) {
  if (!/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}(?:\r?\n)?$/.test(raw)) {
    throw new Error("Expected VERSION to contain a single X.Y.Z");
  }
  return raw.trim();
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
  const sections = changelog.replaceAll("\r\n", "\n").split(/^## \[/m).slice(1);
  const top = sections[0]?.startsWith("Unreleased]") ? sections[1] : sections[0];
  const [heading, ...body] = (top ?? "").split("\n");
  if (!heading.startsWith(version + "] - ") || !/^\d{4}-\d{2}-\d{2}$/.test(heading.slice(version.length + 4))
      || !body.join("\n").trim() || sections.filter(s => s.startsWith(version + "]")).length !== 1) {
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
