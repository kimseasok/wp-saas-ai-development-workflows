import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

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

    const entry = join(output, 'functions.php');
    const original = await readFile(entry);
    assert.match(original.toString(), /\\WpThemeFactory\\Starter\\register_theme_setup\(\)/);
    assert.throws(() => execFileSync(process.execPath, [
      'tools/builder/build-starter.mjs', 'themes/starter/starter.json', output,
    ], { stdio: 'pipe' }), /EEXIST/);
    assert.deepEqual(await readFile(entry), original);
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});

test('starter rejects unavailable setup source and ambiguous namespace declarations before writing', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'wptf-build-setup-'));
  const builder = join(scratch, 'tools/builder/build-starter.mjs');
  const setup = join(scratch, 'packages/theme-core/setup.php');
  const output = join(scratch, 'output');
  const declaration = 'namespace WpThemeFactory\\ThemeCore;';
  try {
    await mkdir(join(scratch, 'tools/builder'), { recursive: true });
    await mkdir(join(scratch, 'packages/theme-core'), { recursive: true });
    await copyFile('tools/builder/build-starter.mjs', builder);
    await symlink(fileURLToPath(new URL('../../tools/validator', import.meta.url)), join(scratch, 'tools/validator'), 'dir');
    await symlink(fileURLToPath(new URL('../../packages/design-system', import.meta.url)), join(scratch, 'packages/design-system'), 'dir');
    await symlink(fileURLToPath(new URL('../../themes', import.meta.url)), join(scratch, 'themes'), 'dir');

    const build = () => execFileSync(process.execPath, [builder, 'themes/starter/starter.json', output], { stdio: 'pipe' });
    assert.throws(build, /Theme Core setup source.*setup\.php/);
    await mkdir(setup);
    assert.throws(build, /Theme Core setup source.*setup\.php/);
    await rm(setup, { recursive: true });
    for (const contents of ['<?php\n', `<?php\n${declaration}\n${declaration}\n`]) {
      await writeFile(setup, contents);
      assert.throws(build, /exactly one.*namespace declaration/);
    }
    await assert.rejects(readdir(output), { code: 'ENOENT' });
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});
