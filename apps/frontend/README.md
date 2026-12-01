# IAM Node Frontend (PROPOSED - Independent)

This directory is a placeholder for the independent Node frontend. Per owner direction, it must not be locked to Maincore's single-page layout.

## Contract

- Consume only published Maincore capability APIs/SDK.
- No direct protected internals, secrets, or signing keys.
- Support revocation/restricted/disconnected states.
- Owner decision required: starter kit vs fully custom (see `docs/NODE_FRONTEND_CONTRACT.md`).

## Starter suggestion (proposed)

- Vite/React or Next.js independent app.
- `packages/maincore-client` for capability discovery.
- Feature flags driven by capability registry, not hardcoded Maincore internals.