import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import path from "node:path";

// SPE v0.3.0, source 9fc074264718edc87641a7f8b12e4061381dcfcc. Pins from the independently verified release.
// Never load verification code or derive expected hashes from the plugin being checked.
const manifestSha256 = "5af6432c3ba23e68565b42d74158c3448bfae6853ae024ce8fa9ae075ac6ab19";
const artifactSha256 = "ee0c6892777d5f0ed09743e70bac662c7d9525f36fdbc7f80dd8b85db22b1da5";
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");

export function verifySpeArtifact(pluginRoot) {
  const root = path.resolve(pluginRoot);
  if (path.relative(root, realpathSync.native(root)) || !lstatSync(root).isDirectory()) {
    throw new Error("invalid SPE plugin root");
  }
  const records = [];
  function walk(dir) {
    const entries = readdirSync(dir);
    if (!entries.length) throw new Error("unexpected empty SPE directory");
    for (const name of entries) {
      const file = path.join(dir, name);
      const stat = lstatSync(file);
      if (stat.isDirectory()) {
        walk(file);
        continue;
      }
      if (!stat.isFile() || stat.nlink !== 1) throw new Error("unexpected SPE resource or link");
      const rel = path.relative(root, file).split(path.sep).join("/");
      const bytes = readFileSync(file);
      records.push({ path: rel, size: bytes.length, sha256: sha256(bytes) });
    }
  }
  walk(root);
  if (records.find(r => r.path === "spc-manifest.json")?.sha256 !== manifestSha256) {
    throw new Error("SPE manifest digest mismatch");
  }
  // Match the upstream receiptFor ordering and serialization, including its final LF.
  records.sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
  if (sha256(JSON.stringify(records, null, 2) + "\n") !== artifactSha256) {
    throw new Error("SPE artifact digest mismatch");
  }
  return { manifestSha256, artifactSha256 };
}
