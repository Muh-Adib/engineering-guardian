# Contributing

Start with a GitHub issue describing the problem, expected behavior, minimal synthetic reproduction and proposed acceptance criteria. For substantial architecture changes, discuss an ADR first. Never attach secrets, client repositories or personal data.

1. Fork or branch from the current main commit.
2. Keep changes scoped; add fixtures that demonstrate the failure and the correction.
3. Run the checks documented for the affected package once its implementation lands. Until then, the foundation check is `npm run check:foundation`.
4. Submit a PR with exact test commands, outputs, limitations, security/compatibility implications and source/license provenance.
5. Address review findings before requesting merge.

Contributions must be your own or appropriately licensed and authorized for MIT redistribution. Disclose third-party origins and preserve attribution. AI assistance is permitted, but the human contributor is responsible for correctness, licensing, security and review. Generated output is not evidence of testing. Do not submit confidential material.

See [Code of Conduct](CODE_OF_CONDUCT.md) and [Security](SECURITY.md). Maintainers may decline work that is out of scope, unverified or unsafe.
