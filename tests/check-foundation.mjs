import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const required = ['README.md','LICENSE','AGENTS.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','SECURITY.md','GOVERNANCE.md','MAINTAINERS.md','CHANGELOG.md','ROADMAP.md','ADOPTERS.md','CITATION.cff','package.json','docs/ARCHITECTURE.md','docs/PROVENANCE.md','docs/THREAT-MODEL.md','packages/core/README.md','packages/cli/README.md','packages/rules/README.md','packages/mcp-server/README.md','integrations/github-action/README.md','examples/README.md','benchmarks/README.md','.github/PULL_REQUEST_TEMPLATE.md','.github/ISSUE_TEMPLATE/bug_report.md','.github/ISSUE_TEMPLATE/feature_request.md','.github/workflows/foundation.yml'];
for (const path of required) {
  const file = new URL(path, root);
  assert(statSync(fileURLToPath(file)).isFile(), path);
  assert(readFileSync(file, 'utf8').trim().length > 0, path + ' is empty');
}
const manifest = JSON.parse(readFileSync(new URL('package.json', root), 'utf8'));
assert.equal(manifest.private, true, 'Do not publish foundation workspace');
assert.equal(manifest.license, 'MIT');
console.log('Foundation structure validated (' + required.length + ' files). No runtime or security tests executed.');
