import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runCli } from "./run-cli.mjs";
import { validateRepository } from "./validate-portable.mjs";
import { runSmoke } from "./smoke-codex-plugin.mjs";
import { measureSync, measureAsync } from "./perf-metrics.mjs";

/** Validate and install the exact canonical Git tree with an isolated Codex home. */
export async function verifyReleaseInstall({ canonicalSha, repoRoot = path.resolve(import.meta.dirname, ".."), install = runSmoke }) {
  if (!/^[0-9a-f]{40}$/.test(canonicalSha)) throw new Error("canonicalSha must be a 40-character SHA");
  // Expand Windows 8.3 temp aliases before validation and use the same spelling for cleanup.
  const root = fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), "release-install-"));
  const worktree = path.join(root, "canonical");
  let attached = false;
  const git = async args => {
    const r = await runCli("git", args, { cwd: repoRoot, timeoutMs: 60000 });
    if (r.error || r.status !== 0) throw new Error(r.error?.message ?? r.stderr);
    return r.stdout.trim();
  };
  try {
    await measureAsync("worktree.create", () => git(["worktree", "add", "--detach", worktree, canonicalSha]), { scope: "canonical" });
    attached = true;
    const head = await runCli("git", ["rev-parse", "HEAD"], { cwd: worktree, timeoutMs: 10000 });
    if (head.status !== 0 || head.stdout.trim() !== canonicalSha) throw new Error("release installation tree does not match canonical SHA");
    measureSync("validate", () => {
      const validation = validateRepository(worktree);
      if (!validation.ok) throw new Error(validation.errors.join("\n"));
    }, { scope: "canonical" });
    const result = await measureAsync("install", async () => {
      const installed = await install({ repoRoot: worktree });
      if (installed?.ok !== true) throw new Error("canonical installation verification failed");
      return installed;
    }, { scope: "canonical" });
    return result;
  } finally {
    if (attached) await measureAsync("worktree.remove", () => git(["worktree", "remove", worktree]), { scope: "canonical" });
    await measureAsync("cleanup", async () => {
      const relative = path.relative(fs.realpathSync.native(os.tmpdir()), fs.realpathSync.native(root));
      if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) throw new Error("unsafe release verification cleanup path");
      // Windows can briefly retain a directory handle after Git removes the worktree.
      // Retry transient filesystem errors within a bound; persistent failures still throw.
      await fs.promises.rm(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    }, { scope: "canonical" });
  }
}
