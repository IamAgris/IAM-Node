# Spec: Offline / Restricted / Revocation Enforcement (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**

## Modes

| Mode | Allowed | Denied |
|---|---|---|
| Connected | Authorised published capabilities, sync, P2P, telemetry | Private source/secrets/signing keys/protected storage/Creator-only protected ops |
| Disconnected | Permitted local workloads, local UI, cached non-sensitive capability metadata, queued permitted ops | Any protected remote action requiring Maincore; any revocation bypass |
| Restricted | Health/status/recovery metadata allowed by policy | All revoked/suspended capabilities, protected actions, new privileged sessions |

## Revocation rules

- Revocation is authoritative security state, not a UI hint.
- Node caches latest revocation/attestation state locally (signed, timestamped).
- On reconnect, node must refresh revocation state before resuming protected capabilities.
- If revocation effective time has passed, local enforcement applies even when disconnected.
- Queued protected operations must be dropped or held for authorised review; never replayed after revocation.

## Data handling

- Local queue contains only permitted operation metadata; secrets/tokens redacted.
- Audit events are append-only locally and synced when authorised.