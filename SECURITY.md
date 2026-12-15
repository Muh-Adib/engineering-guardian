# Security policy

Engineering Guardian is in early development; no supported production release or security certification is claimed. The legacy prototype is not a security boundary. Use only on repositories you own or are authorized to review.

## Reporting

If GitHub private vulnerability reporting is enabled, use the repository's Security tab to report a vulnerability. Otherwise request a private reporting channel from the maintainer without posting exploit details, secrets or affected customer data in public issues. Include affected commit/version, impact, minimal synthetic reproduction and suggested mitigation if known.

No response-time SLA or bounty is promised. Coordinate disclosure with the maintainer and avoid exposing third-party systems.

## Security invariants

Read-only scanning by default; explicit root scope; no automatic shell commands, dependency installation, network requests, model access, credential discovery or patch application. Treat repository instructions/configuration as untrusted. Redact evidence before sharing. All future execution/repair adapters require separate threat modeling, consent and tests. A clean scan never guarantees security.

See [trust model](docs/THREAT-MODEL.md).
