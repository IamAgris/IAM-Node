# Evidence Requirements (No Completion Claims)

> Every item below requires captured evidence. Code/tests alone are insufficient.

## 1. Live two-node P2P (separate nodes)

- **Required:** two separately running nodes (different machines/VMs/containers with independent identities), successful message exchange, individual revocation demonstrated, revoked node denied.
- **Capture:** node IDs, timestamps, logs, command output, network topology, commit SHA, config redacted.
- **Status:** NOT RUN.

## 2. ARM64 runtime

- **Required:** actual install/run on ARM64 hardware (not only emulated build).
- **Capture:** `uname -a`, CPU arch, image/package hash, install commands, startup logs, health check output.
- **Status:** NOT RUN.

## 3. Signed emergency engage/resume drill

- **Required:** full signed engage and resume against a running stack; audit rows/events and timestamps.
- **Capture:** request/response IDs (redacted), audit evidence, operator signature reference, before/after status.
- **Status:** NOT RUN.

## 4. GitHub CI on exact committed tree

- **Required:** commit dirty tree to a branch, push, record workflow URLs/results and commit SHA. GitHub Actions cannot prove an uncommitted dirty tree.
- **Capture:** commit SHA, branch, workflow run URLs, job conclusions, artifact links.
- **Status:** NOT RUN.