import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { stringify } from "yaml";
import { COMPATIBILITY_PATH, COMPATIBILITY_SOURCE, validateDocumentation, validateCompatibility, verifyCompatibilityGitSource, validateSourceBindings, collectNavigationResources, sha256 } from "../scripts/document-harness.mjs";

const REPO = path.resolve(import.meta.dirname, ".."), TASK = "plans/321-document-test";
function temporary(t) {
  const root = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), "document-harness-"));
  t.after(() => {
    const rel = path.relative(fs.realpathSync.native(os.tmpdir()), fs.realpathSync.native(root));
    assert.ok(rel && rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel));
    fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  });
  return root;
}
function write(root, relative, value) {
  fs.mkdirSync(path.dirname(path.join(root, relative)), { recursive: true });
  fs.writeFileSync(path.join(root, relative), value);
}
function document(type, extra = {}, body = "# Document\n") {
  return `---\n${stringify({ type, layer: "canonical", scope: "test", summary: "Real executable test fixture", owner: "test-owner", created: "2026-10-18", updated: "2026-10-19", state: "active", version: "v1.0", ...extra })}---\n\n${body}`;
}
function fixture(t) {
  const root = temporary(t);
  write(root, COMPATIBILITY_PATH, fs.readFileSync(path.join(REPO, COMPATIBILITY_PATH)));
  write(root, "docs/spec/[SPEC]_Contract.md", document("spec"));
  const fields = { layer: "working", task: "321-document-test", tracking: "https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257" };
  write(root, `${TASK}/INDEX.md`, document("guide", { ...fields, plan: "./[PLAN]_Execution.md", report: "./[REPORT]_Execution.md", canonical: ["../../docs/spec/[SPEC]_Contract.md"] }));
  write(root, `${TASK}/[PLAN]_Execution.md`, document("plan", fields));
  write(root, `${TASK}/[REPORT]_Execution.md`, document("report", fields));
  return root;
}
function replace(root, relative, from, to) {
  const file = path.join(root, relative);
  const text = fs.readFileSync(file, "utf8");
  assert.ok(text.includes(from), from);
  fs.writeFileSync(file, text.replace(from, to));
}
const bad = (root, pattern) => { const result = validateDocumentation(root); assert.equal(result.ok, false); assert.match(result.errors.join("\n"), pattern); };

const WORK = "plans/R17-example-work";
function workFixture(t) {
  const root = fixture(t);
  const nav = "[Project](PROJECT.md) · [Constitution](CONSTITUTION.md)";
  for (const name of ["AGENTS.md", "README.md"]) write(root, name, nav.replaceAll("](", "](docs/"));
  write(root, "docs/INDEX.md", document("guide", {}, nav));
  for (const type of ["project", "constitution"]) {
    const body = "# Document\n\n## Scope\n\n" + nav + "\n\n## Status\n\nDraft\n";
    write(root, "docs/" + type.toUpperCase() + ".md", document(type, {}, body));
  }
  const template = fs.readFileSync(path.join(REPO, "docs/_templates/TEMPLATE_WORK.md"), "utf8");
  const examples = [...template.matchAll(/```markdown\r?\n([\s\S]+?)```/g)].map(match =>
    match[1].replaceAll("〈ID〉", "R17").replaceAll("〈URL〉", "https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/321")
      .replace(/〈[^〉]+〉/g, "测试内容"));
  assert.equal(examples.length, 4);
  for (const [i, name] of ["INTENT.md", "DESIGN.md", "PLAN.md"].entries()) write(root, WORK + "/" + name, examples[i]);
  return { root, report: examples[3] };
}

test("instantiated Work ID templates coexist with strict INDEX tasks and an optional report", t => {
  const { root, report } = workFixture(t);
  const result = validateDocumentation(root, { file: WORK + "/PLAN.md" });
  assert.deepEqual(result.errors, []);
  assert.equal(result.tasks.length, 2);
  assert.deepEqual(result.tasks.find(task => task.workId === "R17"), {
    task: path.posix.basename(WORK), workId: "R17", intent: WORK + "/INTENT.md", design: WORK + "/DESIGN.md",
    plan: WORK + "/PLAN.md", report: null,
  });
  write(root, WORK + "/REPORT.md", report);
  bad(root, /PLAN must link .*REPORT/);
  fs.appendFileSync(path.join(root, WORK, "PLAN.md"), "\n[结果](REPORT.md#实施与证据)\n");
  assert.deepEqual(validateDocumentation(root).errors, []);
  replace(root, TASK + "/INDEX.md", "plan:", "wrong:");
  bad(root, /INDEX plan metadata/);
});

for (const file of ["INTENT.md", "DESIGN.md", "PLAN.md"]) {
  test("missing work record fails full collection validation: " + file, t => {
    const { root } = workFixture(t);
    fs.unlinkSync(path.join(root, WORK, file));
    const result = validateDocumentation(root, { file: TASK + "/INDEX.md" });
    assert.equal(result.ok, false);
    assert.ok(result.errors.some(message => message.includes(file)), result.errors.join("\n"));
  });
}

test("public work records can track only their own existing plan status", t => {
  const { root } = workFixture(t);
  const url = "https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/321";
  const status = "PLAN.md#r17-进度";
  for (const name of ["INTENT.md", "DESIGN.md", "PLAN.md"]) {
    replace(root, WORK + "/" + name, url, status);
  }
  bad(root, /missing heading/);
  replace(root, WORK + "/PLAN.md", "## 阶段与分工", "## R17 进度");
  assert.deepEqual(validateDocumentation(root).errors, []);
  const design = WORK + "/DESIGN.md";
  replace(root, design, status, "PLAN.md#r18-进度");
  bad(root, /stable tracking URL in work introduction/);
  replace(root, design, "PLAN.md#r18-进度", url);
  bad(root, /share the same stable tracking/);
  replace(root, design, url, url + ") [Status](" + status);
  bad(root, /stable tracking URL in work introduction/);
});

test("independent Work IDs may coexist but a second slug cannot reserve the same identity", t => {
  const { root } = workFixture(t);
  for (const file of ["INTENT.md", "DESIGN.md", "PLAN.md"]) {
    const original = fs.readFileSync(path.join(root, WORK, file), "utf8");
    write(root, "plans/XY-other/" + file, original.replaceAll("R17", "XY"));
  }
  assert.deepEqual(validateDocumentation(root).errors, []);
  fs.cpSync(path.join(root, WORK), path.join(root, "plans/R17-another"), { recursive: true });
  const result = validateDocumentation(root, { file: "plans/XY-other/INTENT.md" });
  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /duplicate Work ID R17/);
});

for (const [file, from, to, expected] of [
  ["INTENT.md", "来源与接受基线", "其他", /ordered unique INTENT/],
  ["DESIGN.md", "# R17", "# R18", /H1 starting with Work ID/],
  ["PLAN.md", "issues/321", "issues/999", /share the same stable tracking/],
  ["INTENT.md", "../../docs/PROJECT.md", "../../docs/INDEX.md", /must link PROJECT/],
  ["PLAN.md", "DESIGN.md", "INTENT.md", /missing sibling link: DESIGN/],
  ["DESIGN.md", "[计划](PLAN.md)", "<!-- [计划](PLAN.md) -->", /missing sibling link: PLAN/],
  ["DESIGN.md", "[计划](PLAN.md)", "![计划](PLAN.md)", /missing sibling link: PLAN/],
  ["DESIGN.md", "[计划](PLAN.md)", "计划](PLAN.md)", /missing sibling link: PLAN/],
  ["DESIGN.md", "[计划](PLAN.md)", "\\[计划](PLAN.md)", /missing sibling link: PLAN/],
  ["DESIGN.md", "[计划](PLAN.md)", "[计划](../321-document-test/[PLAN]_Execution.md)", /missing sibling link: PLAN/],
  ["INTENT.md", "[方案](DESIGN.md)", "`[方案](DESIGN.md)`", /missing sibling link: DESIGN/],
  ["INTENT.md", "PLAN.md", "PLAN.md#absent", /missing heading/],
  ["INTENT.md", "PLAN.md", "PLAN.md#阶段与分工#extra", /missing heading/],
  ["DESIGN.md", "PLAN.md", "missing.md", /ENOENT/],
  ["PLAN.md", "测试内容", "〈主题〉", /template prompts/],
  ["PLAN.md", "[方案](DESIGN.md)", "[方案](../../../outside.md)", /invalid owned path/],
  ["PLAN.md", "## 阶段与分工", "## 待办\n\n## 阶段与分工", /empty section/],
]) test("work record rejects invalid " + file + " " + from, t => {
  const { root } = workFixture(t);
  replace(root, WORK + "/" + file, from, to);
  bad(root, expected);
});

for (const [kind, wrap] of [
  ["indented", line => "    " + line],
  ["tab-indented", line => "\t" + line],
  ["quoted indented", line => ">     " + line],
  ["quoted fenced", line => "> ```md\n> " + line + "\n> ```"],
  ["nested quoted fenced", line => "> > ~~~\n> > " + line + "\n> > ~~~"],
]) {
  test("work navigation cannot come from " + kind + " code", t => {
    const { root } = workFixture(t), file = WORK + "/DESIGN.md";
    const nav = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/).find(line => line.startsWith("[主任务]"));
    replace(root, file, nav, wrap(nav));
    bad(root, /stable tracking URL in work introduction/);
  });
  test("root navigation cannot come from " + kind + " code", t => {
    const { root } = workFixture(t);
    write(root, "README.md", wrap(fs.readFileSync(path.join(root, "README.md"), "utf8")));
    bad(root, /README.md must link docs\/PROJECT.md/);
  });
}

test("ordinary and quoted navigation remain visible outside code blocks", t => {
  const { root } = workFixture(t), file = WORK + "/DESIGN.md";
  const nav = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/).find(line => line.startsWith("[主任务]"));
  replace(root, file, nav, "> ```\n> [示例](missing.md)\n> ```\n> " + nav);
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  write(root, "README.md", "> ~~~\n> [示例](missing.md)\n" + readme);
  assert.deepEqual(validateDocumentation(root).errors, []);
  write(root, "README.md", "    [示例](missing.md)\n\n> > " + readme);
  assert.deepEqual(validateDocumentation(root).errors, []);
});

for (const [fragment, valid] of [["发布-version", true], ["发布-code", false]]) {
  test("heading anchors use inline code text: " + fragment, t => {
    const { root } = workFixture(t);
    fs.appendFileSync(path.join(root, WORK, "PLAN.md"), "\n## 发布 `VERSION`\n\n`[示例](missing.md)`\n");
    replace(root, WORK + "/DESIGN.md", "(PLAN.md)", "(PLAN.md#" + fragment + ")");
    if (valid) assert.deepEqual(validateDocumentation(root).errors, []);
    else bad(root, /missing heading/);
  });
}

test("inline code in headings supplies no work navigation", t => {
  const { root } = workFixture(t), file = WORK + "/DESIGN.md";
  replace(root, file, "[计划](PLAN.md)", "");
  replace(root, file, "# R17", "# R17 `[计划](PLAN.md)`");
  bad(root, /missing sibling link: PLAN/);
});

for (const ticks of ["`", "``", "```"]) {
  test("multiline code cannot supply PLAN navigation with " + ticks.length + " backticks", t => {
    const { root } = workFixture(t);
    const sample = ticks + "sample\n[计划](PLAN.md)\nend" + ticks;
    replace(root, WORK + "/DESIGN.md", "[计划](PLAN.md)", sample);
    bad(root, /missing sibling link: PLAN/);
  });
  test("multiline code keeps real links on both sides with " + ticks.length + " backticks", t => {
    const { root } = workFixture(t);
    const sample = ticks + "sample\n[示例](missing.md)\nend" + ticks;
    replace(root, WORK + "/DESIGN.md", "[计划](PLAN.md)", sample + " [计划](PLAN.md)");
    assert.deepEqual(validateDocumentation(root).errors, []);
  });
}

test("multiline code requires matching runs in the same paragraph", t => {
  const { root } = workFixture(t), file = WORK + "/DESIGN.md";
  const link = "[计划](PLAN.md)";
  for (const sample of ["`open\n\n" + link + "\nclose`", "``open\n  \n" + link + "\nclose``",
    "`open\n" + link + "\nclose``", "`open\n\n> " + link + "\n>\n> close`"]) {
    replace(root, file, link, sample);
    assert.deepEqual(validateDocumentation(root).errors, [], sample);
    replace(root, file, sample, link);
  }
  replace(root, file, link, "``a ` literal\n" + link + "\n` b``");
  bad(root, /missing sibling link: PLAN/);
});

test("multiline code in quoted root navigation cannot satisfy project links", t => {
  const { root } = workFixture(t);
  const nav = fs.readFileSync(path.join(root, "README.md"), "utf8");
  write(root, "README.md", "> ``sample\n> " + nav + "\n> end``");
  bad(root, /README.md must link docs\/PROJECT.md/);
  write(root, "README.md", "> ``sample\n>\n> " + nav + "\n> end``");
  assert.deepEqual(validateDocumentation(root).errors, []);
});

test("project documents retain their canonical roles and real root navigation", t => {
  const { root } = workFixture(t);
  replace(root, WORK + "/INTENT.md", "../../docs/PROJECT.md", "../../README.md");
  assert.deepEqual(validateDocumentation(root).errors, []);
  replace(root, "README.md", "[Project](docs/PROJECT.md)", "PROJECT");
  bad(root, /README.md must link docs\/PROJECT.md/);
  replace(root, "README.md", "PROJECT", "[Project](docs/PROJECT.md)");
  replace(root, "AGENTS.md", "[Project](docs/PROJECT.md)", "PROJECT");
  bad(root, /AGENTS.md must link docs\/PROJECT.md/);
  replace(root, "docs/CONSTITUTION.md", "layer: canonical", "layer: working");
  bad(root, /project documents must be canonical/);
  replace(root, "docs/PROJECT.md", "type: project", "type: guide");
  bad(root, /unsupported document type/);
});

test("a Work ID needs real records even if a task is empty or still lacks all three documents", t => {
  const { root } = workFixture(t);
  fs.mkdirSync(path.join(root, "plans/NEW-empty"));
  bad(root, /NEW-empty.*missing or invalid work document/);
  write(root, "plans/NEW-empty/INDEX.md", document("guide"));
  bad(root, /unexpected Work ID document/);
});

test("work bodies check local targets outside the introductory links", t => {
  const { root } = workFixture(t);
  const file = path.join(root, WORK, "PLAN.md");
  fs.appendFileSync(file, "\n[原意](INTENT.md#成功判断)\n[本页](#阶段与分工)\n");
  assert.deepEqual(validateDocumentation(root).errors, []);
  fs.appendFileSync(file, "\n[证据](missing.json)\n");
  bad(root, /missing.json/);
});

test("work records cannot hide old declarations, unbound Markdown, or invalid source bindings", t => {
  const { root } = workFixture(t);
  const source = snapshot(root), original = fs.readFileSync(path.join(root, TASK, source.path));
  binding(root, [source]);
  write(root, WORK + "/" + source.path, original);
  bad(root, /unexpected Work ID document/);
  write(root, WORK + "/source-bindings.json", JSON.stringify({ schemaVersion: 1, task: path.posix.basename(WORK), sources: [source] }));
  bad(root, /PLAN must link .*source-bindings/);
  fs.appendFileSync(path.join(root, WORK, "PLAN.md"), "\n[原件](source-bindings.json)\n");
  assert.deepEqual(validateDocumentation(root).errors, []);
  write(root, WORK + "/" + source.path, "tampered");
  bad(root, /SHA-256 differs/);
  write(root, WORK + "/INTENT.md", "---\ntype: intent\nintent-id: invalid\n---\n");
  bad(root, /INTENT requires explicit/);
});

for (const kind of ["empty-directory", "populated-directory", "file", "directory-link", "dangling-link"]) {
  test(`current documentation and navigation reject legacy plan root ${kind}`, t => {
    const root = fixture(t), legacy = path.join(root, "plan"), expected = /legacy plan root is forbidden/;
    if (kind === "file") fs.writeFileSync(legacy, "legacy root file\n");
    else if (kind.endsWith("link")) {
      const target = kind === "dangling-link" ? path.join(root, "missing-link-target") : temporary(t);
      fs.symlinkSync(target, legacy, process.platform === "win32" ? "junction" : "dir");
    } else {
      fs.mkdirSync(legacy);
      if (kind === "populated-directory") fs.writeFileSync(path.join(legacy, "old-plan.md"), "legacy plan\n");
    }
    bad(root, expected);
    assert.equal(validateDocumentation(root, { file: `${TASK}/INDEX.md` }).ok, false);
    assert.throws(() => collectNavigationResources(root, [`${TASK}/INDEX.md`]), expected);
    if (fs.lstatSync(legacy).isDirectory()) fs.rmSync(legacy, { recursive: true });
    else fs.unlinkSync(legacy);
    assert.equal(validateDocumentation(root).ok, true);
    assert.ok(collectNavigationResources(root, [`${TASK}/INDEX.md`]).includes(`${TASK}/[PLAN]_Execution.md`));
  });
}

for (const target of ["../../plan", "../../plan/old.md", "../../%70lan/old.md", "../../plans/../plan/old.md"]) {
  for (const source of ["body", "metadata"]) test(`current ${source} cannot retain legacy locator ${target}`, t => {
    const root = fixture(t), relative = "docs/spec/[SPEC]_Old_Link.md", expected = /legacy plan locator is forbidden/;
    write(root, relative, document("spec", source === "metadata" ? { related: target } : {}, source === "body" ? `[Old plan](${target})` : "# Old locator\n"));
    bad(root, expected);
    assert.throws(() => collectNavigationResources(root, [relative]), expected);
  });
}

test("fixed Git provenance and raw source text retain historical plan paths without restoring a current root", t => {
  const root = fixture(t), relative = "docs/spec/[SPEC]_History.md";
  write(root, relative, document("spec", { related: `https://github.com/MJ-AgentLab/mj-agentlab-marketplace/blob/${COMPATIBILITY_SOURCE}/plan/communication-kit-implementation-plan.md` }, "Historical locator: `plan/communication-kit-implementation-plan.md`.\n"));
  const source = snapshot(root), bytes = Buffer.from("[Original historical path](../../plan/communication-kit-implementation-plan.md)\r\n");
  write(root, `${TASK}/${source.path}`, bytes);
  source.sha256 = sha256(bytes); binding(root, [source]);
  assert.equal(validateDocumentation(root).ok, true);
  assert.ok(collectNavigationResources(root, [relative, `${TASK}/INDEX.md`]).includes(`${TASK}/${source.path}`));
});

test("new task documents require explicit layer and preserve draft canonical/completed working distinction", t => {
  const root = fixture(t);
  replace(root, "docs/spec/[SPEC]_Contract.md", "state: active", "state: draft");
  assert.equal(validateDocumentation(root).ok, true);
  replace(root, `${TASK}/[REPORT]_Execution.md`, "state: active", "state: archived");
  assert.equal(validateDocumentation(root).ok, true);
  replace(root, `${TASK}/[REPORT]_Execution.md`, "layer: working", "layer: canonical");
  bad(root, /PLAN and REPORT must be working/);
});

for (const [from, to, expected] of [
  ["layer: canonical", "layer: other", /layer must be canonical or working/],
  ["layer: canonical\n", "", /changed\/new/],
  ["type: spec", "type: assessment", /unsupported document type/],
  ["type: spec", "type: guide", /filename must match/],
  ["state: active", "state: complete", /unsupported document state/],
  ["created: 2026-10-18", "created: 2026-02-30", /invalid document dates/],
  ["updated: 2026-10-19", "updated: 2026-01-01", /invalid document dates/],
]) test(`rejects invalid metadata ${to || "missing layer"}`, t => {
  const root = fixture(t); replace(root, "docs/spec/[SPEC]_Contract.md", from, to); bad(root, expected);
});

test("public working records require their maintained purpose and owner", t => {
  const root = fixture(t);
  write(root, "docs/runbook/[RUNBOOK]_Shared.md", document("runbook", { layer: "working", purpose: "Shared cross-task execution ledger", owner: "operations" }));
  assert.equal(validateDocumentation(root).ok, true);
  replace(root, "docs/runbook/[RUNBOOK]_Shared.md", "purpose: Shared cross-task execution ledger\n", "");
  bad(root, /requires purpose and owner/);
});

test("canonical domain paths and task nested template/evidence escape attempts are rejected", t => {
  const root = fixture(t);
  write(root, "docs/guide/[SPEC]_Wrong_Domain.md", document("spec")); bad(root, /directory must match/);
  fs.unlinkSync(path.join(root, "docs/guide/[SPEC]_Wrong_Domain.md"));
  write(root, "docs/unknown/[REPORT]_Ledger.md", document("report", { layer: "working", purpose: "Shared ledger" })); bad(root, /maintained docs domain/);
  fs.unlinkSync(path.join(root, "docs/unknown/[REPORT]_Ledger.md"));
  write(root, `${TASK}/_templates/hidden.md`, "not a native template\n"); bad(root, /missing YAML frontmatter/);
});

for (const [file, from, to, expected] of [
  ["[PLAN]_Execution.md", "task: 321-document-test", "task: other", /matching task/],
  ["[PLAN]_Execution.md", "tracking: https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257", "tracking: https://example.com/257", /tracking URL/],
  ["INDEX.md", "plan: ./[PLAN]_Execution.md", "plan: ./[REPORT]_Execution.md", /must navigate|plan metadata/],
  ["INDEX.md", "canonical:\n  - ../../docs/spec/[SPEC]_Contract.md", "canonical: []", /canonical domain/],
  ["INDEX.md", "type: guide", "type: plan", /INDEX document type/],
]) test(`task identity and navigation reject ${file} ${to}`, t => {
  const root = fixture(t); replace(root, `${TASK}/${file}`, from, to); bad(root, expected);
});

test("required main-document metadata cannot be replaced by body links; initial tasks may omit REPORT", t => {
  const root = fixture(t), index = `${TASK}/INDEX.md`;
  const fields = { layer: "working", task: "321-document-test", tracking: "https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257", canonical: ["../../docs/spec/[SPEC]_Contract.md"] };
  const links = "[Plan](./[PLAN]_Execution.md) [Report](./[REPORT]_Execution.md)";
  write(root, index, document("guide", fields, links)); bad(root, /INDEX plan metadata is required/);
  write(root, index, document("guide", { ...fields, plan: "./[PLAN]_Execution.md" }, links)); bad(root, /INDEX report metadata is required/);
  write(root, index, document("guide", { ...fields, plan: "./[PLAN]_Execution.md", report: "./[REPORT]_Execution.md" }, links));
  assert.equal(validateDocumentation(root).ok, true);
  write(root, `${TASK}/[PLAN]_Duplicate.md`, fs.readFileSync(path.join(root, `${TASK}/[PLAN]_Execution.md`)));
  bad(root, /exactly one main PLAN/);
  fs.unlinkSync(path.join(root, `${TASK}/[PLAN]_Duplicate.md`));
  fs.unlinkSync(path.join(root, index)); bad(root, /requires one INDEX/);
  fs.unlinkSync(path.join(root, `${TASK}/[REPORT]_Execution.md`));
  write(root, index, document("guide", { ...fields, plan: "./[PLAN]_Execution.md" }));
  assert.equal(validateDocumentation(root).ok, true);
});

test("a task without an Issue can use a stable existing conversation identity without forced issue creation", t => {
  const root = fixture(t), task = "stable-document-task", target = `plans/${task}`;
  fs.renameSync(path.join(root, TASK), path.join(root, target));
  for (const filename of ["INDEX.md", "[PLAN]_Execution.md", "[REPORT]_Execution.md"]) replace(root, `${target}/${filename}`, "task: 321-document-test", `task: ${task}`);
  const original = "https://github.com/MJ-AgentLab/mj-agentlab-marketplace/issues/257";
  const codex = "codex://threads/123e4567-e89b-12d3-a456-426614174000";
  for (const filename of ["INDEX.md", "[PLAN]_Execution.md", "[REPORT]_Execution.md"]) replace(root, `${target}/${filename}`, original, codex);
  assert.equal(validateDocumentation(root).ok, true); // format only; no claim this synthetic task exists live
  replace(root, `${target}/INDEX.md`, codex, "https://chatgpt.com/c/123e4567-e89b-12d3-a456-426614174000");
  bad(root, /must share the same stable tracking/);
  for (const filename of ["[PLAN]_Execution.md", "[REPORT]_Execution.md"]) replace(root, `${target}/${filename}`, codex, "https://chatgpt.com/c/123e4567-e89b-12d3-a456-426614174000");
  assert.equal(validateDocumentation(root).ok, true);
  const text = fs.readFileSync(path.join(root, `${target}/INDEX.md`), "utf8");
  for (const tracking of ["unknown", "current", "TODO", "../current-task", "codex://threads/current", "https://chatgpt.com/c/TODO", "https://github.com/other/repo/issues/257"]) {
    write(root, `${target}/INDEX.md`, text.replace("https://chatgpt.com/c/123e4567-e89b-12d3-a456-426614174000", tracking));
    bad(root, /stable tracking URL/);
  }
});

test("local Markdown and metadata paths are checked, including encoded traversal and missing targets", t => {
  const root = fixture(t);
  for (const key of ["related", "supersedes", "replaced-by", "requirements", "acceptance", "implementation", "evidence"]) {
    const relative = "docs/spec/[SPEC]_Bad.md";
    write(root, relative, document("spec", { [key]: "./missing.md" })); bad(root, /ENOENT/);
    fs.unlinkSync(path.join(root, relative));
  }
  write(root, "docs/spec/[SPEC]_Bad.md", document("spec", {}, "[escape](../../../%2e%2e/secret.md)"));
  bad(root, /invalid owned path/);
});

test("canonical navigation cannot point to arbitrary JSON, working ledgers, archive or undeclared legacy", t => {
  const root = fixture(t), index = `${TASK}/INDEX.md`;
  write(root, "docs/evidence/unrelated.json", "{}");
  write(root, "docs/runbook/[RUNBOOK]_Working.md", document("runbook", { layer: "working", purpose: "Public ledger" }));
  write(root, "docs/archive/old.md", "historical raw format");
  const entry = validateCompatibility(root).manifest.documents[0];
  write(root, entry.path, execFileSync("git", ["show", `${COMPATIBILITY_SOURCE}:${entry.path}`], { cwd: REPO }));
  const original = fs.readFileSync(path.join(root, index), "utf8");
  for (const target of ["../../docs/evidence/unrelated.json", "../../docs/runbook/[RUNBOOK]_Working.md", "../../docs/archive/old.md", `../../${entry.path}`]) {
    write(root, index, original.replace("../../docs/spec/[SPEC]_Contract.md", target));
    bad(root, /requires validated explicit canonical/);
  }
});

test("pinned legacy inventory proves original Git bytes, supports deterministic CRLF checkout and denies changed/new bypass", t => {
  const proof = verifyCompatibilityGitSource(REPO);
  assert.equal(proof.sourceCommit, COMPATIBILITY_SOURCE); assert.equal(proof.documents, 53);
  const root = fixture(t), { manifest } = validateCompatibility(root), entry = manifest.documents[0];
  const original = execFileSync("git", ["show", `${COMPATIBILITY_SOURCE}:${entry.path}`], { cwd: REPO });
  // Original links may be absent from this small isolated fixture. The compatibility
  // assertion concerns layer eligibility only, not a fabricated complete repository.
  write(root, entry.path, original);
  assert.ok(!validateDocumentation(root).errors.some(error => error.startsWith(`${entry.path}:`) && error.includes("layer")));
  write(root, entry.path, original.toString("utf8").replaceAll("\n", "\r\n"));
  assert.ok(!validateDocumentation(root).errors.some(error => error.startsWith(`${entry.path}:`) && error.includes("layer")));
  fs.appendFileSync(path.join(root, entry.path), "\nchanged\n"); bad(root, /changed\/new documents/);
  write(root, "docs/spec/[SPEC]_New.md", document("spec").replace("layer: canonical\n", "")); bad(root, /changed\/new documents/);
  const manifestFile = path.join(root, COMPATIBILITY_PATH), modified = JSON.parse(fs.readFileSync(manifestFile));
  modified.documents.push({ path: "docs/spec/[SPEC]_New.md", sha256: sha256(fs.readFileSync(path.join(root, "docs/spec/[SPEC]_New.md"))), gitBlob: "a".repeat(40) });
  fs.writeFileSync(manifestFile, JSON.stringify(modified)); bad(root, /inventory differs from its reviewed pin/);
});

function binding(root, sources) {
  write(root, `${TASK}/source-bindings.json`, JSON.stringify({ schemaVersion: 1, task: "321-document-test", sources }));
  const index = path.join(root, `${TASK}/INDEX.md`), text = fs.readFileSync(index, "utf8");
  if (!text.includes("sources: ./source-bindings.json")) fs.writeFileSync(index, text.replace("\n---\n", "\nsources: ./source-bindings.json\n---\n"));
  if (!text.includes("[Bound sources]")) fs.appendFileSync(index, "\n[Bound sources](./source-bindings.json)\n");
}
function snapshot(root) {
  const bytes = Buffer.from("# Original unmodified source\r\nNo governance metadata.\r\n");
  write(root, `${TASK}/evidence/sources/original.md`, bytes);
  return { id: "owner-source", kind: "snapshot", path: "evidence/sources/original.md", original: "owner supplied original text", sha256: sha256(bytes), purpose: "Accepted decision", scope: "This task only" };
}

test("bound snapshot original bytes remain raw; an unbound Markdown file cannot hide in evidence", t => {
  const root = fixture(t), source = snapshot(root); binding(root, [source]);
  assert.equal(validateDocumentation(root).ok, true);
  const original = fs.readFileSync(path.join(root, `${TASK}/${source.path}`));
  write(root, `${TASK}/${source.path}`, original.toString("utf8").replaceAll("\r\n", "\n"));
  bad(root, /SHA-256 differs/);
  write(root, `${TASK}/${source.path}`, original);
  write(root, `${TASK}/evidence/unbound.md`, "unbound working document"); bad(root, /missing YAML frontmatter/);
});

test("source bindings read actual contents and reject wrong hashes, lost files, traversal and ambiguous schema", t => {
  const root = fixture(t), source = snapshot(root); binding(root, [source]);
  assert.equal(validateSourceBindings(root, TASK).sources.length, 1);
  replace(root, `${TASK}/INDEX.md`, "sources: ./source-bindings.json\n", ""); bad(root, /INDEX sources metadata/);
  binding(root, [source]);
  binding(root, [{ ...source, sha256: "0".repeat(64) }]); bad(root, /SHA-256 differs/);
  binding(root, [{ ...source, sha256: [source.sha256] }]); bad(root, /identity\/hash\/purpose\/scope/);
  binding(root, [{ ...source, path: "evidence/sources/missing.md" }]); bad(root, /ENOENT/);
  binding(root, [{ ...source, path: "evidence/sources/../../INDEX.md" }]); bad(root, /invalid owned path/);
  binding(root, [{ ...source, path: "../../outside.md" }]); bad(root, /invalid owned path/);
  binding(root, [source, source]); bad(root, /identity\/hash\/purpose\/scope/);
  binding(root, [{ ...source, kind: "html-plan" }]); bad(root, /kind must be/);
  write(root, `${TASK}/source-bindings.json`, '{"schemaVersion":1,"schemaVersion":1}');
  bad(root, /duplicate or invalid JSON keys/);
});

test("Git binding reads pinned version and verifies portable snapshot without conflating the current file", t => {
  const root = fixture(t), originalPath = "plan/communication-kit-implementation-plan.md";
  const bytes = execFileSync("git", ["show", `${COMPATIBILITY_SOURCE}:${originalPath}`], { cwd: REPO });
  write(root, `${TASK}/evidence/sources/git-original.txt`, bytes);
  const source = { id: "git-original", kind: "git", path: originalPath, commit: COMPATIBILITY_SOURCE, sha256: sha256(bytes), purpose: "Frozen accepted text", scope: "Historical mapping", snapshot: "evidence/sources/git-original.txt" };
  binding(root, [source]);
  assert.equal(validateDocumentation(root).ok, true); // no Git objects in the portable fixture
  assert.throws(() => validateSourceBindings(REPO, TASK)); // no fictitious task in the actual repo
  binding(root, [{ ...source, commit: "main" }]); bad(root, /full lowercase Git SHA/);
  binding(root, [{ ...source, commit: [source.commit] }]); bad(root, /Git SHA string/);
  binding(root, [{ ...source, snapshot: undefined }]); bad(root, /unavailable without a controlled snapshot/);
  const git = (...args) => execFileSync("git", args, { cwd: root, stdio: ["ignore", "pipe", "pipe"] }).toString().trim();
  git("init", "-q"); git("config", "user.name", "Fixture"); git("config", "user.email", "fixture@example.invalid");
  write(root, "source.txt", "first version\n"); git("add", "source.txt"); git("-c", "core.autocrlf=false", "commit", "-q", "-m", "first");
  const commit = git("rev-parse", "HEAD");
  const gitSource = { ...source, path: "source.txt", commit, sha256: sha256(Buffer.from("first version\n")), snapshot: undefined };
  binding(root, [gitSource]); assert.equal(validateSourceBindings(root, TASK).sources.length, 1);
  const blob = git("rev-parse", `${commit}:source.txt`);
  binding(root, [{ ...gitSource, commit: blob, snapshot: source.snapshot }]);
  bad(root, /source Git object must be a commit/);
  binding(root, [{ ...gitSource, path: "missing.txt", snapshot: source.snapshot }]);
  bad(root, /source is missing or is not an ordinary Git file/);
  binding(root, [gitSource]);
  write(root, "source.txt", "second version\n");
  assert.equal(validateSourceBindings(root, TASK).sources.length, 1);
  binding(root, [{ ...gitSource, sha256: sha256(Buffer.from("second version\n")) }]); bad(root, /SHA-256 differs/);
});

test("source and documentation junctions cannot escape their owned roots", t => {
  const root = fixture(t), source = snapshot(root), outside = temporary(t);
  fs.unlinkSync(path.join(root, `${TASK}/evidence/sources/original.md`));
  fs.rmdirSync(path.join(root, `${TASK}/evidence/sources`));
  fs.writeFileSync(path.join(outside, "original.md"), "external\n");
  fs.symlinkSync(outside, path.join(root, `${TASK}/evidence/sources`), process.platform === "win32" ? "junction" : "dir");
  binding(root, [source]); bad(root, /symlink or junction/);
});
