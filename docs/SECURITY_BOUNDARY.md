# Security Boundary (PROPOSED)

## Never in this public repo

- Maincore source code, private configs, or protected data.
- Maincore signing keys, provider keys, API secrets, tokens, passwords.
- Real node credentials, private identity keys, or audit logs with sensitive data.

## Node trust rules

- A node is untrusted until registered and attested by approved policy.
- Revoked/restricted nodes must be denied protected capabilities in connected and disconnected modes.
- Frontend customization cannot bypass auth, policy, or protected-core gates.
- All releases must be signed/verifiable before production claims (proposed).

## Current transport status

- **HMAC shared-secret:** compatibility path, documented, not Ed25519 identity.
- **Ed25519 attestation-bound WS:** proposed upgrade; requires versioned migration and tests before claims.