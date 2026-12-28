import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { parse } from "yaml";

test("main PR merge candidates run the full existing checks with no privileged fork trigger", () => {
  const ci = parse(fs.readFileSync(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8"));
  const a6 = parse(fs.readFileSync(new URL("../.github/workflows/a6.yml", import.meta.url), "utf8"));
  assert.deepEqual(ci.on.pull_request.branches, ["main"]);
  assert.deepEqual(ci.on.push.branches, ["feature/*", "fix/*", "docs/*", "chore/*"]);
  assert.equal(ci.on.pull_request_target, undefined); assert.equal(a6.on.pull_request_target, undefined);
  assert.equal(ci.jobs.validate.name, "Validate Structure");
  assert.equal(ci.jobs.validate.steps[0].with.ref, undefined); // default is the actual PR merge candidate
  assert.equal(ci.jobs.validate.steps[0].with["fetch-depth"], 0);
  assert.match(ci.jobs["codex-compat"].if, /github.event_name != 'push'/);
  assert.equal(a6.jobs.a6.if, "github.event.pull_request.base.ref == 'main'");
  assert.deepEqual(a6.on.pull_request_review.types, ["submitted", "edited", "dismissed"]);
  const range = ci.jobs.validate.steps.find(step => step.id === "range");
  assert.equal(range.shell, "bash");
  assert.equal(range.if, undefined);
  assert.deepEqual(range.env, { PR_BASE: "${{ github.event.pull_request.base.sha }}", PR_HEAD: "${{ github.event.pull_request.head.sha }}" });
  const version = ci.jobs.validate.steps.find(step => step.name === "Check main version and release intent");
  assert.equal(version.env.BASE_SHA, "${{ steps.range.outputs.base }}");
  assert.equal(version.run, 'node scripts/check-main-version.mjs "$BASE_SHA" "$GITHUB_SHA"');
  assert.equal(version.if, undefined);
  assert.equal(a6.jobs.a6.name, "A6 / Check");
  assert.equal(a6.jobs.a6.steps[0].with.ref, "${{ github.event.pull_request.base.sha }}");
  assert.equal(a6.jobs.a6.steps[0].with["persist-credentials"], false);
  assert.deepEqual(a6.permissions, { contents: "read", "pull-requests": "read" });
  const evaluation = a6.jobs.a6.steps.find(step => step.name === "Evaluate A6");
  assert.equal(evaluation.if, undefined);
  assert.equal(evaluation.env.A6_BASE_SHA, "${{ github.event.pull_request.base.sha }}");
  assert.equal(evaluation.env.A6_HEAD_SHA, "${{ github.event.pull_request.head.sha }}");
  assert.equal(a6.jobs.a6.steps.find(step => step.name === "Resolve the checker").env.A6_BASE_SHA, evaluation.env.A6_BASE_SHA);
  assert.equal(evaluation.run, 'node "${RUNNER_TEMP}/check-a6.mjs"');
});

test("performance diagnostics remain scoped to labeled same-repo issue 245 PRs", () => {
  const perf = parse(fs.readFileSync(new URL("../.github/workflows/ci-performance.yml", import.meta.url), "utf8"));
  assert.deepEqual(perf.on, { pull_request: { types: ["labeled"], branches: ["main"] } });
  for (const [name, label] of [["benchmark", "perf-245"], ["diagnose-git", "perf-245-diagnostic"]]) {
    assert.equal(perf.jobs[name].if, "github.event.label.name == '" + label + "'"
      + " && github.event.pull_request.head.repo.full_name == github.repository"
      + " && github.event.pull_request.base.ref == 'main'"
      + " && startsWith(github.event.pull_request.head.ref, 'feature/245-')");
  }
  assert.match(perf.jobs.benchmark.env.MJ_BENCHMARK_STAGE, /'feature\/245-fixtures'/);
});

test("release events stay limited to main VERSION pushes and explicit dispatch", () => {
  const release = parse(fs.readFileSync(new URL("../.github/workflows/release.yml", import.meta.url), "utf8"));
  assert.deepEqual(Object.keys(release.on).sort(), ["push", "workflow_dispatch"]);
  assert.deepEqual(release.on.push, { branches: ["main"], paths: ["VERSION"] });
  assert.ok(release.on.workflow_dispatch.inputs.release_sha);
});

test("main is the workspace default and both existing protected names remain excluded from cleanup", () => {
  const script = name => fs.readFileSync(new URL("../scripts/" + name + ".ps1", import.meta.url), "utf8");
  assert.match(script("clone-bare"), /\[string\]\$Branches = "main"/);
  const cleanup = script("safe-bulk-cleanup");
  assert.match(cleanup, /\[string\]\$IntegrationBranch = "main"/);
  assert.match(cleanup, /\$ProtectedPattern = '\^\(main\|develop\)\$'/);
  assert.equal(cleanup.match(/\$_ -notmatch \$ProtectedPattern/g).length, 2);
  assert.match(cleanup, /\$leakedRemote = .* -match \$ProtectedPattern/);
});
