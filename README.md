# IAM Node (PROPOSED)

> **Status:** PROPOSED — NON-AUTHORITATIVE — NOT FROZEN — OWNER APPROVAL REQUIRED  
> This repository is a proposed, independent Node platform for connecting to private IAM Maincore through authorised, versioned interfaces. It does **not** contain Maincore source code, secrets, signing keys, or protected data.

## Boundary

- Maincore remains private and authoritative for protected intelligence, policy, signing, and protected storage.
- IAM Node is independently deployable and customisable.
- Nodes may use only **authorised, published** Maincore capabilities. No unrestricted access to private source, secrets, signing keys, protected storage, or Creator-only protected operations.
- HMAC transport remains the documented current compatibility path; Ed25519 node-attestation is a proposed versioned upgrade.

## Initial layout

- `apps/frontend/` — independent, customisable Node frontend (starter, not locked to Maincore).
- `apps/node-runtime/` — identity, Maincore connection, P2P, capability discovery, monitoring, emergency handling.
- `packages/maincore-client/` — typed Maincore API client.
- `packages/api-contracts/` — versioned contracts/schemas.
- `packages/node-sdk/` — Node integration SDK.
- `packages/security/` — signing/verification/replay-protection helpers.
- `docs/` — architecture, integration, security, and evidence templates.

## Evidence gates (not completion claims)

- Live two-node P2P on separate nodes with individual revocation.
- ARM64 runtime on physical hardware.
- Full signed emergency engage/resume drill.
- GitHub CI run recorded against an exact commit SHA.

## Development

```bash
# install (when package manifests are finalized)
npm install
npm test
```

See `docs/ARCHITECTURE_PLAN.md` and `docs/EVIDENCE_REQUIREMENTS.md`.