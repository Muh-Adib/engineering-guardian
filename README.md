# Engineering Guardian

**Deterministic engineering quality. Human-governed AI assistance.**

Engineering Guardian is a local-first, vendor-independent developer tooling project for evidence-backed quality checks, architecture consistency, and reliable verification in human and AI-assisted software delivery.

> Status: early development. This repository is being established as the canonical project. The existing CLI prototype is maintained separately at [engineering-guardian-cli](https://github.com/Muh-Adib/engineering-guardian-cli/tree/6102d0f5ed043f29b9d9c58ba35f1453703d371a). No installable release is published from this canonical repository yet.

## Why Guardian?

Coding agents can generate changes faster than maintainers can evaluate them. Guardian aims to make findings reproducible and reviewable, distinguish evidence from suspicion, integrate established analyzers rather than duplicate them, and require explicit human approval for any proposed AI-assisted repair.

## Capabilities and status

| Capability | Existing prototype | Canonical target |
| --- | --- | --- |
| Deterministic checks | Three heuristic rules (empty catch, double assertion, Prisma query in loop) | Versioned, fixture-tested rule packs |
| Scope and gate | Changed files, selected paths, severity/confidence | Safe path handling and validated policy |
| Reports | Text, JSON, SARIF | Stable contracts and schema validation |
| Repair | Guidance only; no patch application | Preview-first, approval-gated proposals |
| Verification | Discovers scripts, does not execute | Explicit opt-in, evidence-backed execution |
| CI / MCP | Not established as released integrations | GitHub Action and read-only MCP |

These are prototype capabilities, not independent certification. A clean scan does not demonstrate security, correctness, or release readiness.

## Try the existing prototype

From its own checkout, review the source and dependencies first, then follow its [README](https://github.com/Muh-Adib/engineering-guardian-cli/tree/6102d0f5ed043f29b9d9c58ba35f1453703d371a#readme). The legacy repository's distribution license is not yet established; do not assume the MIT license here covers its source.

## Design principles

- Local-first and read-only by default; no required AI provider, telemetry or cloud account.
- Deterministic detection before optional AI assistance; confidence is not severity.
- Explicit permission for scope, execution, network access and writes.
- Evidence and test results must reflect actual execution.
- Complement existing tooling; make limitations visible.

## Participate

See [roadmap](ROADMAP.md), [architecture](docs/ARCHITECTURE.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md) and [governance](GOVERNANCE.md). Report non-security issues in GitHub Issues. No external adopters are claimed; see [ADOPTERS.md](ADOPTERS.md).

Primary maintainer: [@Muh-Adib](https://github.com/Muh-Adib). The canonical repository is licensed under [MIT](LICENSE); third-party and legacy material requires separate provenance review.
