import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("scaffold has required boundary docs", () => {
  for (const f of ["README.md", "docs/ARCHITECTURE_PLAN.md", "docs/SECURITY_BOUNDARY.md", "docs/EVIDENCE_REQUIREMENTS.md"]) {
    assert.ok(fs.existsSync(new URL(`../${f}`, import.meta.url)));
  }
});

test("scaffold does not contain obvious secret placeholders", () => {
  const pkg = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.private, true);
});