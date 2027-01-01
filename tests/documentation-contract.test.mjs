// tests/documentation-contract.test.mjs (plan §4 Task 5 / §6)
//
// Locks the release-doc surface with a heading/code-fence parser rather than substring matching.
// Four rules of thumb:
//   - a disclosure set is locked to whichever SINGLE `## [...]` section carries all of it —
//     deliberately including HISTORICAL sections, because these disclosures belong to the release
//     that introduced them and must survive every later release landing on top. Anchoring to the
//     newest section instead makes the lock lapse the moment anything is released after it. What
//     stops a false pass is co-occurrence: every anchor must appear in ONE section, so phrases
//     scattered across unrelated entries cannot add up to a pass.
//   - structure is enforced separately: every heading must parse, and a line that merely LOOKS
//     like a section heading is reported. See HEADING_LOOKALIKE for why an ignored heading is the
//     dangerous case rather than a merely malformed one.
//   - substance is checked on the newest section that ships content; an empty `## [Unreleased]`
//     may sit above it ([RUNBOOK]_Release_Operations §3.3 prescribes exactly that after a cut).
//   - forbidden install tokens are checked inside CODE FENCES only — the READMEs legitimately
//     mention `uv tool install` / `--force` / bare `$three-views` in *negation* prose ("do NOT use
//     …"), which must stay allowed.
//
// Historical disclosures survive later releases. Version changes and the current
// release notes are checked separately by scripts/check-main-version.mjs.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { verifySpeArtifact } from "../scripts/verify-spe-artifact.mjs";
import { RUNTIME_PLUGINS } from "../scripts/validate-portable.mjs";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), "utf8");

test("planning, authoring, validation and PR checklists distinguish both task formats", () => {
  for (const file of [
    ...["flow-plan", "doc-author", "doc-validate"].map(name => ".agents/skills/mp-" + name + "/SKILL.md"),
    ".github/PULL_REQUEST_TEMPLATE.md", ".github/PULL_REQUEST_TEMPLATE/documentation.md",
  ]) {
    const text = read(file);
    for (const term of ["Work ID", "INTENT", "DESIGN", "PLAN", "REPORT", "原制", "INDEX"]) {
      assert.ok(text.includes(term), file + " missing " + term);
    }
    assert.match(text, /不(?:加|套)原制 YAML 或 INDEX/, file);
    assert.match(text, /原制[^\n。]*INDEX[^\n。]*PLAN/, file);
  }
});

/** All fenced code blocks: [{ lang, code, lines }]. */
function fences(text) {
  const out = [];
  const re = /(?:```|~~~)([^\n]*)\n([\s\S]*?)(?:```|~~~)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    out.push({ lang: m[1].trim(), code: m[2], lines: m[2].split("\n") });
  }
  return out;
}

const PLUGIN_CHANGELOGS = Object.keys(RUNTIME_PLUGINS).map(name => `plugins/${name}/CHANGELOG.md`);
const CHANGELOGS = ["CHANGELOG.md", "docs/archive/[DEPRECATED]_LearnKit_CHANGELOG_v4.0.1.md", ...PLUGIN_CHANGELOGS];

const FENCE_LINE = /^ {0,3}(?:```|~~~)/;
/** A real section heading — the exact form `run-release.mjs` greps for. */
const SECTION_HEADING = /^## \[([^\]]+)\]/;
/**
 * A line TRYING to be a section heading: any ATX heading whose text opens with an optional `[`
 * then `Unreleased` or a semver. `SECTION_HEADING` silently ignores near-misses (`##  [x]` with
 * two spaces, `  ## [x]` indented, `### [x]`, unbracketed `## x`) — all of which render as
 * ordinary headings, so the defect is invisible on GitHub. An ignored heading is worse than a
 * malformed one: its release merges into the section ABOVE it, which both hides a hollow entry
 * and lets anchors scattered across two releases look co-occurring, while `run-release.mjs` —
 * whose lookup is likewise `^## [X.Y.Z]` — misses it and fails the release closed.
 */
const HEADING_LOOKALIKE = /^ {0,3}#{1,6}[ \t]*\[?\s*(?:Unreleased|v?\d+\.\d+\.\d+)/i;
const RELEASED_HEADING = /^## \[\d+\.\d+\.\d+\] - \d{4}-\d{2}-\d{2}$/;
const isReleaseLabel = (label) => /^\d+\.\d+\.\d+$/.test(label);

/**
 * Parse a CHANGELOG into `{ sections, malformed }`. `sections` is newest-first, each with `body`
 * EXCLUDING its heading line so an anchor can never be satisfied by the version number in the
 * heading itself. `malformed` collects heading lookalikes that did not parse as sections.
 *
 * Fence-aware: a `## [` line inside a code fence is content, not a section boundary — a release
 * note that shows a CHANGELOG snippet must not split the entry containing it.
 */
function parseChangelog(text) {
  const sections = [];
  const malformed = [];
  let cur = null;
  let inFence = false;
  text.split(/\r?\n/).forEach((line, i) => {
    if (FENCE_LINE.test(line)) {
      inFence = !inFence;
    } else if (!inFence) {
      const m = SECTION_HEADING.exec(line);
      if (m) {
        cur = { label: m[1], heading: line, line: i + 1, body: [] };
        sections.push(cur);
        return;
      }
      if (HEADING_LOOKALIKE.test(line)) malformed.push({ line: i + 1, text: line });
    }
    if (cur) cur.body.push(line);
  });
  return { sections: sections.map((s) => ({ ...s, body: s.body.join("\n") })), malformed };
}

/**
 * The single section whose body carries EVERY anchor (string or RegExp), or null. Only
 * `[Unreleased]` / `[X.Y.Z]` sections are searched, so a stray `## [notes]` block cannot be
 * appended to host a disclosure set. Because all anchors must co-occur in ONE section, phrases
 * scattered across unrelated entries cannot fake a pass — while the lock still survives any
 * number of newer sections landing above it.
 */
function sectionCarryingAll(text, anchors) {
  return (
    parseChangelog(text)
      .sections.filter((s) => s.label === "Unreleased" || isReleaseLabel(s.label))
      .find((s) => anchors.every((a) => (a instanceof RegExp ? a.test(s.body) : s.body.includes(a)))) ?? null
  );
}

/** True if any fenced block contains `needle`. */
const inAnyFence = (text, needle) => fences(text).some((f) => f.code.includes(needle));

// ------------------------------------------------------------------ CHANGELOGs

// Parser self-tests. Every CHANGELOG check below is only as strong as this parser, and its failure
// mode is SILENCE — an unrecognised heading merges into the section above rather than erroring — so
// it is exercised directly against synthetic input, not only against the real files.
test("parseChangelog: section boundaries, heading-free bodies, fence blindness fixed", () => {
  const { sections, malformed } = parseChangelog(
    [
      "# Changelog",
      "",
      "## [Unreleased]",
      "",
      "## [1.2.0] - 2026-01-02",
      "",
      "- real 1.2.0 content",
      "",
      "```markdown",
      "## [9.9.9] - 2020-01-01",
      "```",
      "",
      "- still 1.2.0",
      "",
      "## [1.1.0] - 2026-01-01",
      "",
      "- older",
    ].join("\n"),
  );
  assert.deepEqual(malformed, [], "well-formed input must report no lookalikes");
  assert.deepEqual(
    sections.map((s) => s.label),
    ["Unreleased", "1.2.0", "1.1.0"],
    "a fenced heading must not open a section",
  );
  assert.equal(sections[0].body.trim(), "", "an empty [Unreleased] must have an empty body");
  assert.ok(sections[1].body.includes("still 1.2.0"), "a fenced heading must not close the section either");
  assert.ok(!sections[1].body.includes("## [1.2.0]"), "a body must exclude its own heading line");
  assert.ok(sections[1].body.includes("## [9.9.9]"), "fenced text stays in the body as content");
});

test("parseChangelog: flags heading lookalikes, leaves ordinary prose alone", () => {
  for (const bad of [
    "##  [1.2.0] - 2026-01-02", // two spaces
    "  ## [1.2.0] - 2026-01-02", // indented
    "### [1.2.0] - 2026-01-02", // wrong level
    "## 1.2.0 - 2026-01-02", // unbracketed
    "### Unreleased",
  ]) {
    const { sections, malformed } = parseChangelog(`## [1.0.0] - 2026-01-01\n\n- x\n\n${bad}\n\n- y\n`);
    assert.equal(malformed.length, 1, `must flag lookalike: ${JSON.stringify(bad)}`);
    assert.equal(malformed[0].text, bad);
    assert.equal(sections.length, 1, `lookalike must not open a section: ${JSON.stringify(bad)}`);
  }
  for (const fine of ["### Added", "### Fixed", "# Changelog", "- 1.2.0 shipped on Tuesday", "## Notes"]) {
    const { malformed } = parseChangelog(`## [1.0.0] - 2026-01-01\n\n${fine}\n\n- y\n`);
    assert.deepEqual(malformed, [], `must not flag ordinary line: ${JSON.stringify(fine)}`);
  }
});

// A heading that only LOOKS like a section heading is the failure this parser exists to surface:
// it renders identically on GitHub, so nothing but a byte-level check catches it.
test("no CHANGELOG has a heading that only looks like a section heading", () => {
  for (const rel of CHANGELOGS) {
    const { malformed } = parseChangelog(read(rel));
    assert.deepEqual(
      malformed,
      [],
      `${rel}: heading(s) that neither parse as "## [label]" nor read as prose — ` +
        `run-release.mjs would miss them too: ${JSON.stringify(malformed)}`,
    );
  }
});

test("release headings are dated except the three exact upstream SPE headings in the pinned artifact", () => {
  for (const rel of CHANGELOGS) {
    for (const s of parseChangelog(read(rel)).sections) {
      if (s.label === "Unreleased") {
        assert.equal(s.heading.trim(), "## [Unreleased]", `${rel}:${s.line}: malformed Unreleased heading`);
      } else {
        assert.ok(isReleaseLabel(s.label), `${rel}:${s.line}: label must be [Unreleased] or [X.Y.Z], got "${s.label}"`);
        // The Marketplace release reads only the root CHANGELOG. SPE ships these
        // headings without dates. Verify the whole upstream package before accepting them.
        if (rel === "plugins/spe-framework/CHANGELOG.md" && ["0.5.0", "0.4.0", "0.3.1"].includes(s.label)) {
          verifySpeArtifact(path.join(repoRoot, "plugins/spe-framework"));
          assert.equal(s.heading, "## [" + s.label + "]");
          continue;
        }
        assert.match(
          s.heading,
          RELEASED_HEADING,
          `${rel}:${s.line}: released heading must be "## [X.Y.Z] - YYYY-MM-DD", got "${s.heading}"`,
        );
      }
    }
  }
});

// Substance is checked on the newest section that actually SHIPS content. An empty `## [Unreleased]`
// may legitimately sit on top — [RUNBOOK]_Release_Operations §3.3 prescribes exactly that shape
// after a release cut — so anchoring this to the literally-newest section would reject the repo's
// own documented transform.
test("the newest shipping CHANGELOG section is substantive and names its own version", () => {
  for (const [rel, minBody] of [
    ["CHANGELOG.md", 200],
    ["docs/archive/[DEPRECATED]_LearnKit_CHANGELOG_v4.0.1.md", 100],
    ...PLUGIN_CHANGELOGS.map(rel => [rel, 100]),
  ]) {
    const { sections } = parseChangelog(read(rel));
    assert.ok(sections.length, `${rel}: changelog has no version section`);
    const s = sections.find((x) => !(x.label === "Unreleased" && x.body.trim() === ""));
    assert.ok(s, `${rel}: every section is an empty [Unreleased] staging block`);
    assert.ok(s.body.trim().length > minBody, `${rel}: [${s.label}] must not be a hollow heading`);
    if (isReleaseLabel(s.label)) {
      assert.ok(s.body.includes(s.label), `${rel}: [${s.label}] body must name its own version`);
    }
  }
});

// Permanent disclosure locks. These stay pinned to whichever section carries them (today the
// v7.0.0 / learn-kit 4.0.0 entries) no matter how many releases land on top.
test("root CHANGELOG permanently carries the NLM-only BREAKING disclosures in one section", () => {
  const section = sectionCarryingAll(read("CHANGELOG.md"), [
    "NLM-only BREAKING",
    "7.0.0",
    "4.0.0",
    "0.2.0",
    "Node.js 22+",
    "uv 0.11.21+",
    "Python 3.12",
    "connector 0.8.7",
    "6-tool",
    "Gate A/B",
    "learn-kit-nlm-bridge",
    "nlm login",
  ]);
  assert.ok(section, "no single root CHANGELOG section carries the full NLM-only BREAKING disclosure set");
});

test("learn-kit CHANGELOG permanently marks the 4.0.0 NLM break in one section", () => {
  const section = sectionCarryingAll(read("docs/archive/[DEPRECATED]_LearnKit_CHANGELOG_v4.0.1.md"), [
    "4.0.0",
    "BREAKING",
    "learn-kit-nlm-bridge",
    "Node.js 22+",
    "6-tool",
    "Gate A/B",
  ]);
  assert.ok(section, "no single learn-kit CHANGELOG section marks the 4.0.0 NLM break");
});

test("diagram-kit CHANGELOG permanently marks the 0.2.0 Codex bump in one section", () => {
  const section = sectionCarryingAll(read("plugins/diagram-kit/CHANGELOG.md"), [
    "0.2.0",
    /Codex|dual-host|host-neutral/,
  ]);
  assert.ok(section, "no single diagram-kit CHANGELOG section marks the 0.2.0 Codex / host-neutral change");
});

// Current entry points and retirement instructions.
test("README covers both clients and every maintained qualified public skill", () => {
  const rd = read("README.md");
  assert.match(rd, /ChatGPT/); assert.match(rd, /CLI.*0\.147\.0/);
  for (const [plugin, skills] of Object.entries(RUNTIME_PLUGINS)) {
    for (const skill of skills) assert.ok(rd.includes(`$${plugin}:${skill}`));
  }
  const install=fences(rd).find(f=>f.code.includes("codex plugin marketplace add"));
  assert.ok(install); assert.ok(install.code.includes("codex plugin add diagram-kit"));
  assert.ok(install.code.includes("codex plugin list")); assert.ok(install.code.includes("codex debug prompt-input"));
  assert.ok(!inAnyFence(rd, "learn-kit")); assert.ok(!inAnyFence(rd, "claude"));
});
test("upgrade guide preserves old data and explains explicit uninstall", () => {
  const guide=read("docs/guide/[GUIDE]_ChatGPT_Codex_Upgrade.md");
  assert.ok(guide.includes("codex plugin remove learn-kit@mj-agentlab-marketplace"));
  assert.match(guide, /保留.*(?:数据|notebook)|(?:数据|notebook).*保留/);
  assert.match(guide, /ChatGPT/);
});
