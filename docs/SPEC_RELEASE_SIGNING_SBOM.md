# Spec: Release, Signing, SBOM, Provenance (PROPOSED)

> **PROPOSED / NON-AUTHORITATIVE / NOT FROZEN / OWNER APPROVAL REQUIRED**

## Requirements before release claims

- Signed git tags/releases; verification instructions.
- SBOM generation (SPDX/CycloneDX) per release artifact.
- Build provenance/attestation (SLSA-aligned target, level owner-approved).
- Reproducible/traceable build inputs; pinned dependencies.
- ARM64 + x64 artifacts built and smoke-tested.
- Rollback artifact and documented rollback procedure.
- No secrets/signing keys in repo; signing uses approved CI/secure key management.

## CI scaffold

- `.github/workflows/ci.yml` - tests on push/PR.
- `.github/workflows/arm64-smoke.yml` - ARM64 runner smoke test (CI evidence, not physical hardware proof).
- `.github/workflows/release.yml` - **draft**; requires owner-approved signing key/OIDC and release policy before enabling production releases.

## Evidence

Record release tag, commit SHA, workflow URLs, artifact hashes, SBOM, signature verification output, ARM64 hardware proof separately.