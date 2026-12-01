# External Proof Runbook (PROPOSED)

> **No completion claims.** Each proof requires captured artifacts tied to a commit SHA and environment.

## A. Live two-node P2P with individual revocation

**Goal:** Two separately running IAM Node processes/machines exchange signed messages; revoking one node denies its subsequent messages.

**Preconditions:** Two hosts/VMs/containers, independent node identities, network path, Maincore or test harness endpoint, audit/log capture.

**Steps (template):**
1. Record commit SHA, hostnames, OS/arch, network topology.
2. Start Node A and Node B with distinct identity keys and config.
3. Exchange signed envelopes (HMAC compatibility mode and/or Ed25519 mode if enabled).
4. Confirm receipt/verification logs on both sides.
5. Revoke Node B via authorised control path.
6. Confirm Node B's new messages are rejected with `revoked_sender`/equivalent and audit event recorded.
7. Capture logs, screenshots/output, timestamps, redacted configs.

**Status:** NOT RUN - requires two separate running nodes/environments not available in this session.

## B. ARM64 runtime

**Goal:** Install and run IAM Node on actual ARM64 hardware.

**Capture:** `uname -a`, `cat /etc/os-release`, CPU model, package/image hashes, install/run commands, health check output, commit SHA.

**Status:** NOT RUN - no ARM64 hardware available in this session.

## C. Signed emergency engage/resume drill

**Goal:** Full signed engage and resume against a running stack with audit evidence.

**Preconditions:** Running Maincore + Node, authorised signer credentials/hardware per OD policy, audit store.

**Status:** NOT RUN - requires running stack, signed credentials, and operator/hardware approval.

## D. GitHub CI on exact committed tree

**Goal:** CI results tied to the exact commit SHA.

**How:** Commit changes, push branch, record workflow run URL, conclusion, and SHA. For dirty local trees, commit first; CI cannot validate uncommitted state.

**Status:** Scaffold workflow added (`.github/workflows/ci.yml`). Run evidence must be recorded after push.