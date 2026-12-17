#!/usr/bin/env node
// Reject a partial release, including a tag on the wrong revision.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const release = read('tokens.css').match(/--oo-release:\s*"(\d+\.\d+\.\d+)";/)?.[1];
assert.ok(release, 'Missing --oo-release');
assert.equal(read('components.css').match(/components v([\d.]+)/)?.[1], release, 'Mixed stylesheet versions');
assert.equal(read('DESIGN.md').match(/^contract: "(.+)"$/m)?.[1], release, 'Stale design contract');
for (const sheet of ['tokens.css', 'components.css']) {
  assert.ok(read('README.md').includes(`\`${sheet}\` v${release}`), `Stale ${sheet} adoption instructions`);
}
if (process.env.GITHUB_REF_TYPE === 'tag') {
  assert.equal(process.env.GITHUB_REF_NAME, `v${release}`, 'Tag does not match the contract');
}
console.log(`PASS [release] Open Outcry ${release}`);
