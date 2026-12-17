# Roadmap

Control issue: [#1](https://github.com/Muh-Adib/engineering-guardian/issues/1). Status reflects evidence, not aspiration. Target sequencing is provisional; no delivery date is promised.

| WP | Scope | Acceptance gate | Dependency |
| --- | --- | --- | --- |
| WP00 | Foundation and governance | Reviewed documents, structural check, explicit owner gates | None |
| WP01 | Legacy migration | Confirm MIT redistribution rights; preserve source, tests, PRD and provenance; reproducible baseline | WP00 |
| WP02 | Modular CLI/core/rules | ESM init regression fixed; locked dependencies; parity tests; Linux/macOS/Windows CI | WP01 |
| WP03 | Rule and trust hardening | AST-backed checks, schema validation, safe paths/Git, deterministic outputs, SARIF validation, expiring suppressions | WP02 |
| WP04 | Distribution and CI integration | Reproducible pack/install, exit-code and Action integration tests, release approval | WP03 |
| WP05 | MCP adapter | Explicit scoped read-only tools; no execution or edits; protocol and adversarial tests | WP03 |
| WP06 | Community and evidence | Runnable synthetic examples, repeatable benchmark methodology, real adoption and support records | WP04 |

## Later, not committed for first release

Architecture rule packs; optional existing-tool adapters (ESLint, TypeScript, Semgrep, Knip); evidence manifests; supervisor workflow verification; optional AI proposal provider with redaction, diff validation and human approval. Add these only when core contracts are stable and real user needs justify them.

## Release definition

A release must have reviewed provenance and license notices, lockfile, passing test matrix, tested install/uninstall, CLI contract, risk review, known limitations, versioned changelog and explicit maintainer approval. No numeric performance or security claim without reproducible evidence.
