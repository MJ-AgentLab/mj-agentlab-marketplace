import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import path from "node:path";

// SPE v0.5.0, source 7201d0f38d2eacc6b3a21d1f2a051ab8ec7a729b. Pins from the independently verified release.
// Never load verification code or derive expected hashes from the plugin being checked.
const manifestSha256 = "bd54455a64ccecb0ab45720175a924998f57c957c0850adb2d66657eecfcafd7";
const artifactSha256 = "978b533e0a33456eb0da72de7ebb8fc4608af5f7e00c201f9df5891e6c3dbb0d";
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
