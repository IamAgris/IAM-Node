# IAM Node Architecture Plan (PROPOSED)

> **PROPOSED — NON-AUTHORITATIVE — NOT FROZEN — OWNER APPROVAL REQUIRED**
>
> This document defines a proposed Node platform. It does not amend IAM Maincore frozen authority docs. It references Maincore ODs/specs by identifier only.

## Boundary

| Area | Maincore (private) | IAM Node (public/proposed) |
|---|---|---|
| Intelligence/policy | Authoritative, protected | Consumes authorised published capabilities |
| Secrets/signing keys | Never leaves Maincore | Never stored in repo; node has own identity key only |
| Frontend | Maincore-owned | Independent, customisable |
| P2P transport | Existing HMAC compatibility; attestation service exists | Must support HMAC compatibility; Ed25519 upgrade proposed |
| Data | Protected/core memory | Local config/runtime data; scoped sync only by approved contract |

## Capability access

Nodes discover capabilities through a versioned Maincore Capability Registry endpoint and invoke only authorised interfaces. No private source, raw DB, secret, or protected signing material is exposed.

## Trust model (proposed)

- Per-node Ed25519 identity key (local to node).
- Short-lived scoped API credential (revocable).
- Maincore signing key stays private.
- HMAC transport: compatibility mode, documented.
- Ed25519 attestation-bound WS handshake: versioned upgrade, dual-accept migration, revocation enforced.

## Offline/restricted modes

- **Connected:** full authorised capability use.
- **Disconnected:** permitted local operations only; queued ops; no revocation bypass.
- **Restricted:** revoked/compromised/suspended; no protected capability access.

## External proof gates

Evidence required before release claims: two-node P2P on separate nodes, ARM64 hardware run, signed emergency engage/resume drill, GitHub CI on exact commit SHA.