import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

test('starter build contains the native hierarchy, shared parts and style variation', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'wptf-build-test-'));
  const output = join(scratch, 'starter');
  try {
    execFileSync(process.execPath, ['tools/builder/build-starter.mjs', 'themes/starter/starter.json', output]);
    const templates = (await readdir(join(output, 'templates'))).sort();
    assert.deepEqual(templates, ['404', 'archive', 'front-page', 'home', 'index', 'page', 'search', 'single'].map(name => `${name}.html`));
    for (const name of templates) {
      const markup = await readFile(join(output, 'templates', name), 'utf8');
      assert.match(markup, /"slug":"header"/);
      assert.match(markup, /"slug":"footer"/);
    }
    const variation = JSON.parse(await readFile(join(output, 'styles', 'alternate.json'), 'utf8'));
    assert.equal(variation.version, 3);
    assert.equal(variation.title, 'Warm');
    assert.deepEqual((await readdir(join(output, 'patterns'))).sort(), ['call-to-action.php', 'feature-grid.php', 'hero.php', 'intro.php', 'not-found.php']);
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});
