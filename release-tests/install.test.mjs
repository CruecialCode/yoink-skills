import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, symlinkSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sandbox } from './run.mjs';

const script = fileURLToPath(new URL('../install.mjs', import.meta.url));
function project(t) {
  const { file, cwd } = sandbox(t);
  const install = (agent, ...args) =>
    spawnSync(process.execPath, [script, agent, cwd, ...args], {
      cwd,
      encoding: 'utf8',
      env: { HOME: cwd, PATH: '' }
    });
  return { file, cwd, install };
}
test('an offline install previews, copies, runs the installed skill and repeats without changes', (t) => {
  const { file, cwd, install } = project(t);
  const preview = install('codex');
  assert.equal(preview.status, 0, preview.stderr);
  assert.equal(readdirSync(cwd).length, 0);
  assert.match(preview.stdout, /12/);
  for (const [agent, dir] of [
    ['codex', '.agents'],
    ['claude-code', '.claude']
  ]) {
    const result = install(agent, '--apply');
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /0 of 7569/);
    assert.equal(readdirSync(file(dir + '/skills')).length, 12);
    assert.ok(existsSync(file(dir + '/skills/yoink-ui/scripts/lib/cdp.mjs')));
    const second = install(agent, '--apply');
    assert.equal(second.status, 0, second.stderr);
    assert.match(second.stdout, /12 unchanged/);
  }
});
test('an edited or redirected destination stops all copies before the first write', (t) => {
  const { file, cwd, install } = project(t);
  assert.equal(install('not-an-agent', '--apply').status, 2);
  assert.equal(install('codex', '--yes').status, 2);
  const top = file('.agents/skills');
  mkdirSync(file('.agents/skills/yoink-writing'), { recursive: true });
  const mine = file('.agents/skills/yoink-writing/SKILL.md');
  writeFileSync(mine, 'my version');
  const collision = install('codex', '--apply');
  assert.equal(collision.status, 2);
  assert.match(collision.stderr, /yoink-writing/);
  assert.deepEqual(readdirSync(top), ['yoink-writing']);
  assert.equal(readFileSync(mine, 'utf8'), 'my version');
  if (process.platform !== 'win32') {
    symlinkSync(cwd, file('.claude'), 'dir');
    assert.equal(install('claude-code', '--apply').status, 2);
    assert.ok(!existsSync(file('skills')));
  }
});
