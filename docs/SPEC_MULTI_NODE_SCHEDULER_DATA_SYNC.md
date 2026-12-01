# Spec: Multi-Node Scheduler / Data Sync (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**

## Scope

Coordinate work across multiple IAM Nodes without exposing Maincore private internals. This is a design draft, not an implemented scheduler.

## Proposed model

- **Maincore**: authoritative capability registry, policy, audit, revocation, global job authorization.
- **Nodes**: advertise capabilities/resources/trust level; accept only authorised jobs; run local execution; report status.
- **Scheduler contract**: job id, capability id, input refs, data classification, required trust level, idempotency key, expiry, revocation/cancel policy.
- **Data sync**: scoped, policy-defined sync. Protected memory never replicated to untrusted nodes. Use content hashes/manifests; avoid raw secret sync.

## Conflict / consistency

- Idempotent job submission.
- Optimistic local queue + authoritative Maincore status for protected jobs.
- Per-node monotonic sequence numbers and signed status updates.
- Revocation cancels/blocks in-flight protected jobs.

## Not implemented

No multi-node scheduler, no data replication engine, no distributed consensus. Requires owner-approved contract and security review.