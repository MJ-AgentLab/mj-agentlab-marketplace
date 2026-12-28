import test from "node:test";
import assert from "node:assert/strict";
import { checkTrees, checkVersion } from "../scripts/check-main-version.mjs";

const badge = v => "![Version](https://img.shields.io/badge/version-" + v + "-blue)";
const release = {
  base: "1.9.0\n", candidate: "1.10.0\n", readme: badge("1.10.0"),
  changelog: "## [Unreleased]\n\n## [1.10.0] - 2026-10-01\n\nNew notes\n## [1.9.0] - 2026-09-01\nOld notes",
  tagExists: name => { assert.equal(name, "v1.10.0"); return false; },
};

test("ordinary changes retain VERSION bytes and a matching badge", () => {
  const ordinary = { ...release, candidate: release.base, readme: badge("1.9.0"), changelog: "" };
  assert.equal(checkVersion(ordinary), "unchanged");
  assert.throws(() => checkVersion({ ...ordinary, readme: release.readme }), /badge/);
  assert.throws(() => checkVersion({ ...ordinary, candidate: "1.9.0\r\n" }), /advance/);
  assert.throws(() => checkVersion({ ...ordinary, candidate: "1.09.0" }), /X.Y.Z/);
});

test("a release needs an increase, dated top notes, badge and unused tag", () => {
  assert.match(checkVersion(release), /release candidate/);
  assert.throws(() => checkVersion({ ...release, base: "2.0.0" }), /advance/);
  assert.throws(() => checkVersion({ ...release, tagExists: () => true }), /tag/);
  for (const changelog of ["## [Unreleased]\nOnly a pre-bump", release.changelog.replace("New notes", ""),
    release.changelog.replace("2026-10-01", "pending"), release.changelog + "\n## [1.10.0]\nDuplicate",
    "## [1.11.0] - 2026-11-01\nUnexpected\n" + release.changelog]) {
    assert.throws(() => checkVersion({ ...release, changelog }), /CHANGELOG/);
  }
});

test("release headings require real calendar dates, including Gregorian leap years", () => {
  const dated = date => checkVersion({ ...release, changelog: release.changelog.replace("2026-10-01", date) });
  for (const date of ["2026-02-30", "2026-13-99", "2026-02-29", "1900-02-29", "2026-04-31"]) {
    assert.throws(() => dated(date), /CHANGELOG/);
  }
  for (const date of ["2026-02-28", "2024-02-29", "2000-02-29"]) assert.match(dated(date), /release candidate/);
});

test("raw release extraction cannot select shadow headings or publish empty notes", () => {
  const check = changelog => checkVersion({ ...release, changelog });
  const heading = "## [1.10.0] - 2026-10-01";
  for (const [start, end] of [["```md", "```"], ["  ~~~~", "~~~~"], ["<!--", "-->"], ["<pre>", "</pre>"]]) {
    const hidden = [start, heading, "Example", end].join("\n");
    assert.throws(() => check("## [Unreleased]\n" + hidden + "\n"), /CHANGELOG/);
    assert.throws(() => check(hidden + "\n" + release.changelog), /CHANGELOG/);
    const cut = [start, "## [0.0.0]", end].join("\n");
    assert.throws(() => check(release.changelog.replace("New notes", "Real\n" + cut)), /CHANGELOG/);
  }
  for (const empty of ["<!-- no notes -->", "<!-- hidden\ntext -->\n<!-- more -->", "### Added",
    "```\nCode only\n```", "    indented example", "## Other\nUnrelated notes"]) {
    assert.throws(() => check(release.changelog.replace("New notes", empty)), /CHANGELOG/);
  }
  const real = release.changelog.replace("New notes", "### Fixed\n<!-- detail --> 修复问题\n~~~\nexample\n~~~");
  assert.match(check(real.replaceAll("\n", "\r\n")), /release candidate/);
});

test("ref names and missing commits cannot stand in for the main tree", () => {
  assert.throws(() => checkTrees("main", "HEAD"), /commit SHAs/);
  assert.throws(() => checkTrees("0".repeat(40), "0".repeat(40)), /merge-base/);
});
