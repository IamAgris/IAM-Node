# Owner Decisions Required (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**  
> This records decisions needed before proposed Node architecture can be treated as authorized implementation.

| # | Decision | Options / Notes | Status |
|---|---|---|---|
| D1 | Repo split | `IAM` private Maincore, `IAM-Node` public Node platform, SDK in `IAM-Node/packages/*` initially | User approved creating repo/scaffold; formal authority record still needed |
| D2 | Node frontend independence | A: shared Maincore frontend package; B: fully independent Node frontend + optional starter; C: independent frontends sharing tokens/contracts | Pending |
| D3 | Capability publication boundary | Which capability classes/data are publishable, scoped, read-only, Creator-gated, or forbidden | Pending |
| D4 | Ed25519 P2P migration | Versioned dual-mode HMAC+Ed25519, deprecation window, telemetry/audit | Pending |
| D5 | Data ownership/sync/retention | Local/shared/protected memory boundaries, retention, deletion, sync | Pending |
| D6 | Offline/restricted revocation | Revocation enforcement while disconnected, queued protected ops behavior | Pending |
| D7 | Release/signing/SBOM/provenance | Signing keys/OIDC, SBOM format, provenance level, rollback policy | Pending |
| D8 | External proof acceptance | What counts as acceptable evidence for two-node, ARM64, signed emergency drill, CI | Pending |

## CodeQL / Code scanning

Repo setting action required by owner/admin: enable GitHub code scanning for `IamAgris/IAM` and ensure CodeQL workflow has `security-events: write` (already present) and repo setting allows uploads. Without this, CodeQL alerts cannot be triaged from API/UI as normal.