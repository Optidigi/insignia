import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

// The command itself moved to Optidigi/infra (bin/insignia-publication-hold) and is tested there.
// The old wrapper path stays as a pointer that runs nothing.
const script = resolve(import.meta.dirname, '../../deployment/m5-runtime/publication-hold.sh');

test('the old wrapper only points to the infra command and never runs docker', () => {
  const root = mkdtempSync(join(tmpdir(), 'publication-hold-'));
  try {
    writeFileSync(join(root, 'docker'), `#!/bin/sh\ntouch "${root}/ran"\n`, { mode: 0o700 });
    const result = spawnSync('bash', [script, 'inspect', '--shop', 's', '--config', 'c'], {
      encoding: 'utf8',
      env: { PATH: `${root}:${process.env.PATH}`, HOME: root },
    });
    assert.equal(result.status, 2);
    assert.equal(result.stdout, '');
    assert.match(result.stderr, /\/srv\/stacks\/bin\/insignia-publication-hold <env>/);
    assert.throws(() => readFileSync(join(root, 'ran')));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
