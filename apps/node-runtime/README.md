# Node Runtime (PROPOSED)

Planned modules:
- `identity/` — node identity key, attestation, rotation/revocation hooks.
- `connection/` — Maincore capability discovery, auth, retry/backoff.
- `p2p/` — HMAC compatibility + proposed Ed25519 attestation-bound upgrade.
- `capabilities/` — local capability cache and authorised invocation.
- `monitoring/` — health/resource reporting.
- `emergency/` — restricted/disconnected mode enforcement, no revocation bypass.

No implementation claims yet.