# Architecture

Status: target boundaries, not a claim that the packages are implemented.

```text
CLI / GitHub Action / MCP (transport and user consent)
                    |
              core (orchestration)
                 /         \
       rules (pure)      reporters (pure)
                    |
     scoped filesystem / git / project-profile ports
```

Core owns shared contracts, configuration, scope validation, finding lifecycle, deterministic ordering and gate evaluation. Rules consume normalized contexts and return evidence-backed findings; they must not write files, execute commands or access the network. CLI owns arguments, exit codes, terminal rendering and explicit file output. MCP is a separate read-only adapter with bounded workspace authorization. GitHub Action invokes a version-pinned CLI and preserves its exit semantics.

Dependency direction: core exposes contracts; rules implement them; adapters compose core and rules. Avoid core importing CLI or MCP. Reporter implementations may live in core initially, split only when needed. Shared contracts include stable rule IDs, severity, confidence, normalized relative path, location, fingerprint, evidence, remediation and rule version.

Preserve existing CLI commands and semantics until an ADR and migration notice authorize changes. Configuration is versioned and validated; no implicit executable config. A finding is not a proven defect; a passing gate is not a security attestation.

See [provenance](PROVENANCE.md) and [threat model](THREAT-MODEL.md).
