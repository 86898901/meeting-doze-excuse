const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

test('entry meets the bounty and output requirements', async (t) => {
  const dir = mkdtempSync(join(__dirname, 'output-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: dir },
    encoding: 'utf8',
  });
  const file = readFileSync(join(dir, 'entry.txt'), 'utf8');

  await t.test('one nonblank line with a single trailing newline', () => {
    assert.match(file, /^[^\r\n\u2028\u2029]+\n$/);
    assert.ok(file.trim());
  });
  await t.test('at most 160 characters before the newline', () => {
    assert.ok(Array.from(file.slice(0, -1)).length <= 160);
  });
  await t.test('stdout matches entry.txt exactly', () => {
    assert.equal(stdout, file);
  });
});
