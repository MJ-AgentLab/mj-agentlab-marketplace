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

test("README requires one visible original Version image, including when another color is present", () => {
  const right = badge("8.3.5"), wrong = badge("8.3.4").replace("-blue", "-green");
  const check = readme => checkVersion({ ...release, base: "8.3.5\n", candidate: "8.3.5\n", readme });
  for (const hidden of ["<!-- " + right + " -->", "<!--\n" + right + "\n-->",
    "```md\n" + right + "\n```", "  ~~~\n" + right + "\n~~~"]) {
    assert.throws(() => check(hidden), /badge/);
    assert.throws(() => check(hidden + "\n" + wrong), /badge/);
    assert.equal(check(hidden + "\r\n" + right), "unchanged");
  }
  for (const readme of ["https://img.shields.io/badge/version-8.3.5-blue", right.slice(1),
    "    " + right, "`" + right + "`", wrong, right + "\n" + right,
    right + "\n" + wrong, wrong + "\n" + right, right + " " + wrong,
    right + "\n" + badge("8.3.4").replace("Version", "Legacy")]) {
    assert.throws(() => check(readme), /badge/);
  }
});

test("CHANGELOG link reference definitions cannot serve as release notes", () => {
  const check = body => checkVersion({ ...release, changelog: release.changelog.replace("New notes", body) });
  const link = "[8.3.6]: https://example.invalid/diff";
  for (const body of [link, "  " + link, link + "\n   [more]: <https://example.invalid> \"Title\"",
    "<!-- hidden -->\n" + link + "\n<!-- hidden\nagain -->", "[ref]:\n  https://example.invalid/diff\n  \"Title\""]) {
    assert.throws(() => check(body), /CHANGELOG/);
  }
  assert.match(check("- Real notes\n\n" + link), /release candidate/);
  assert.match(check(link + "\n\n详见 [变更][8.3.6]。"), /release candidate/);
  for (const definition of ['[ref]: https://example.invalid/page "first\nsecond"',
    '[ref]: https://example.invalid/page\n  "first\n  second"']) {
    assert.throws(() => check(definition), /CHANGELOG/);
    assert.throws(() => check(link + "\n" + definition + "\n<!-- hidden -->"), /CHANGELOG/);
    assert.match(check(definition + "\n\nActual notes."), /release candidate/);
  }
});

test("README badge must stand alone outside soft-line code spans", () => {
  const check = readme => checkVersion({ ...release, readme });
  const image = release.readme;
  for (const ticks of ["`", "``"]) {
    assert.throws(() => check(ticks + "sample\n" + image + "\nend" + ticks), /badge/);
    assert.match(check(ticks + "sample\n\n" + image + "\n\nend" + ticks), /release candidate/);
  }
  for (const adjacent of ["# Title", "<!-- comment -->", "<!--\ncomment\n-->", "```md\nexample\n```"]) {
    assert.match(check(adjacent + "\r\n" + image + "\r\n" + adjacent), /release candidate/);
  }
});

test("definition continuations preserve indentation and line boundaries until removed", () => {
  const check = body => checkVersion({ ...release, changelog: release.changelog.replace("New notes", body) });
  const url = "https://example.invalid/diff";
  for (const indent of ["    ", "\t"]) {
    for (const definition of [
      `[ref]:\n${indent}${url}`,
      `[ref]: ${url} "first\n${indent}second"`,
      `[ref]: ${url} "start\n${indent}end"`,
      `[ref]: ${url}\n${indent}"start\n  end"`,
      `[ref]:\n${indent}${url}\n  "title"`,
      `[ref]: ${url} "first\n### second"`,
    ]) {
      assert.throws(() => check(definition), /CHANGELOG/);
      assert.throws(() => check(definition + "\n### Added\n    example"), /CHANGELOG/);
      assert.match(check(definition + "\n\nReal release notes."), /release candidate/);
    }
  }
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
