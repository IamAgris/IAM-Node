# Node Frontend Independence Contract (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**

## Decision needed

Owner must select A/B/C:

- **A** - Maincore shared frontend package, Node pins version. Less drift, weaker independence.
- **B** - Node fully independent frontend; optional starter kit copied. Maximum independence; more drift.
- **C** - Independent frontends sharing design tokens/contracts only. Balanced.

## Minimum contract (regardless of option)

- Frontend uses only published Maincore capability APIs/SDK; no direct protected internals.
- Frontend cannot bypass auth/policy/protected-core gates.
- Capability discovery driven by `/api/v1/capabilities/published` or versioned successor.
- Node identity/revocation/restricted state visible in UI.
- No embedded secrets/signing keys.
- Accessibility, error states, and audit-sensitive action confirmations required for protected operations.