# Initial threat model

Assets: authorized source tree, local secrets, findings, policy, Git history, runner credentials and integrity of release evidence.

| Threat | Required control / test |
| --- | --- |
| Path traversal or symlink escape | Canonical root containment, reject escaping links, synthetic fixtures |
| Untrusted project config / Git ref | Strict schema, fixed argv, no shell expansion, reject option-like input |
| Repository prompt injection | Treat scanned text and tool results as inert data; no AI by default |
| Secret leakage in reports | Minimize evidence; redact; no telemetry; synthetic secret fixtures |
| Arbitrary execution | Discovery only unless explicit opt-in; bounded executable/arguments; isolated runner |
| False confidence | Separate severity/confidence; negative fixtures; visible limitations |
| Malicious PR / Action | Least privilege, no untrusted code with secrets, pinned reviewed dependencies |
| Unauthorized patch / publish | Preview only by default, explicit review and separate release authorization |

This is an initial design artifact, not a completed security assessment. Validate controls in implementation and update this document with residual risks.
