#!/usr/bin/env node
import { execSync } from "node:child_process";
import { platform, arch, release } from "node:os";

function cmd(c) { try { return execSync(c, { encoding: "utf8" }).trim(); } catch (e) { return `ERROR: ${e.message}`; } }

const evidence = {
  capturedAt: new Date().toISOString(),
  commit: cmd("git rev-parse HEAD"),
  branch: cmd("git rev-parse --abbrev-ref HEAD"),
  status: cmd("git status --short"),
  node: process.version,
  platform: platform(),
  arch: arch(),
  osRelease: release(),
  uname: cmd(process.platform === "win32" ? "ver" : "uname -a"),
};
console.log(JSON.stringify(evidence, null, 2));
