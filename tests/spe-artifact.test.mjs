import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { verifySpeArtifact } from "../scripts/verify-spe-artifact.mjs";

const source = path.resolve(import.meta.dirname, "../plugins/spe-framework");

test("SPE pins cover the manifest, nested resources and exact directory contents", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "spd-check-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const root = path.join(fs.realpathSync.native(dir), "spe-framework");
  fs.cpSync(source, root, { recursive: true });
  assert.deepEqual(verifySpeArtifact(root), verifySpeArtifact(source));
  for (const rel of ["spc-manifest.json", "resources/package.json", "assets/icon.png", "LICENSE"]) {
    const file = path.join(root, rel);
    const bytes = fs.readFileSync(file);
    fs.appendFileSync(file, "\r\n");
    assert.throws(() => verifySpeArtifact(root), /digest mismatch/);
    fs.unlinkSync(file);
    assert.throws(() => verifySpeArtifact(root), /digest mismatch/);
    fs.writeFileSync(file, bytes);
  }
  fs.mkdirSync(path.join(root, "extra"));
  assert.throws(() => verifySpeArtifact(root), /empty SPE directory/);
  fs.writeFileSync(path.join(root, "extra", "note"), "extra");
  assert.throws(() => verifySpeArtifact(root), /artifact digest mismatch/);
});
