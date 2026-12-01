# Spec: Ed25519 Attestation-Bound WS Handshake (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**

## Goal

Upgrade P2P WS trust from shared-secret/header fallback to per-node Ed25519 identity with Maincore-bound attestation, while retaining HMAC compatibility during a versioned migration window.

## Current state

- Transport: HMAC-SHA256 envelopes (`alg=hmac-sha256`) with replay/durability.
- Attestation service exists in Maincore (`attestation_service.py`) but is not bound to P2P WS accept path.
- WS accepts `?secret=` / `x-iam-p2p-secret` fallback.

## Proposed protocol

1. **Node identity**: Ed25519 keypair generated locally; private key never leaves node.
2. **Attestation**: Maincore issues signed attestation binding `node_id`, pubkey, trust level, capabilities, release hash, expiry, revocation id.
3. **WS connect**: client sends `hello` with `protocol_version`, `node_id`, `pubkey`, `attestation`, `nonce`, `ts`, signature.
4. **Maincore verify**: checks signature, attestation issuer/signature, expiry, trust level, revocation, replay window; returns signed `welcome`.
5. **Message envelopes**: `alg=ed25519` envelopes signed per message; receiver verifies against attested pubkey and revocation state.
6. **Dual mode**: accept `hmac-sha256` only for explicitly configured compatibility peers; emit audit telemetry. Default for new nodes: `ed25519`.

## Revocation

- Revocation checked at handshake and per message.
- Disconnected/restricted mode: cached revocations must be enforced locally; no protected capability access after revocation effective time.

## Compatibility / migration

- `protocol_version` negotiation.
- No silent break; dual accept window owner-approved.
- Metrics/audit: mode used, verification failures, revoked rejects.

## Tests required before claim

- Unit: sign/verify, tamper, replay, expired attestation, revoked node, unknown key.
- Integration: two nodes HMAC->Ed25519 migration, dual mode, revocation propagation.
- External proof: separate nodes, real network, recorded logs.