# Provenance and migration gate

Canonical origin: Muh-Adib/engineering-guardian, main at 6912681fe187cc6a2a084dc6fe61ef2a099e6f8d (MIT; existing copyright notice preserved).

Legacy implementation: [engineering-guardian-cli at 6102d0f5ed043f29b9d9c58ba35f1453703d371a](https://github.com/Muh-Adib/engineering-guardian-cli/tree/6102d0f5ed043f29b9d9c58ba35f1453703d371a). Metadata and root files did not identify a license. Public visibility is not a grant of MIT redistribution rights. Source migration is intentionally blocked pending the maintainer's confirmation of ownership, contributor rights and dependency/fixture licenses.

Migration checklist:
- Inventory every tracked source/test/config/doc file, authorship and third-party material at the pinned commit.
- Preserve the PRD, competitive gap analysis, original tests and notices with a path mapping.
- Check tracked history for credentials, client data, nonredistributable assets and insecure defaults; do not expose findings publicly.
- Confirm written authority to distribute source under MIT before copying into this repository.
- Establish a clean baseline and record exact commands/exit codes; distinguish existing defects from migration regressions.
- Migrate mechanically before refactoring; retain legacy repository and history; no archival without approval.

Observed source-level issue: legacy native ESM command module uses require('node:fs') during initialization when .guardian does not exist. Treat as a candidate regression to reproduce and fix with a clean-directory integration test. No local execution was performed during this baseline inspection.
