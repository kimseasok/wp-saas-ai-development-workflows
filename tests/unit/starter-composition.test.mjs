import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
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

test('starter rejects invalid setup and component sources before writing', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'wptf-build-setup-'));
  const builder = join(scratch, 'tools/builder/build-starter.mjs');
  const setup = join(scratch, 'packages/theme-core/setup.php');
  const output = join(scratch, 'output');
  const declaration = 'namespace WpThemeFactory\\ThemeCore;';
  try {
    await mkdir(join(scratch, 'tools/builder'), { recursive: true });
    await mkdir(join(scratch, 'packages/theme-core'), { recursive: true });
    await copyFile('tools/builder/build-starter.mjs', builder);
    await copyFile('tools/builder/resolve-components.mjs', join(scratch, 'tools/builder/resolve-components.mjs'));
    await symlink(fileURLToPath(new URL('../../tools/validator', import.meta.url)), join(scratch, 'tools/validator'), 'dir');
    await symlink(fileURLToPath(new URL('../../packages/design-system', import.meta.url)), join(scratch, 'packages/design-system'), 'dir');
    const patterns = join(scratch, 'packages/pattern-library');
    await cp('packages/pattern-library', patterns, { recursive: true });
    await symlink(fileURLToPath(new URL('../../packages/template-library', import.meta.url)), join(scratch, 'packages/template-library'), 'dir');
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

    await copyFile('packages/theme-core/setup.php', setup);
    const intro = join(patterns, 'intro.php');
    const originalIntro = await readFile(intro, 'utf8');
    await rm(intro);
    assert.throws(build, /Component pattern\/intro: source intro\.php: ENOENT/);
    await assert.rejects(readdir(output), { code: 'ENOENT' });
    await writeFile(intro, originalIntro.replace('Introduce the purpose', '@bad-placeholder@'));
    assert.throws(build, /Component pattern\/intro: unresolved placeholder @bad-placeholder@/);
    await assert.rejects(readdir(output), { code: 'ENOENT' });
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});

test('v1 empty patterns omits only intro from the packaged component set', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'wptf-starter-no-intro-'));
  try {
    const config = JSON.parse(await readFile('themes/starter/starter.json', 'utf8'));
    config.patterns = [];
    const input = join(scratch, 'config.json');
    const output = join(scratch, 'theme');
    await writeFile(input, JSON.stringify(config));
    execFileSync(process.execPath, ['tools/builder/build-starter.mjs', input, output]);
    assert.deepEqual((await readdir(join(output, 'patterns'))).sort(), [
      'call-to-action.php', 'feature-grid.php', 'hero.php', 'not-found.php',
    ]);
    assert.match(await readFile(join(output, 'templates/404.html'), 'utf8'), /"slug":"starter\/not-found"/);
    execFileSync('python3', ['-B', 'tools/packager/pack-starter.py', output, join(scratch, 'starter.zip')]);
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});

test('both starter configurations produce deterministic distinct archives and a common variation', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'wptf-design-archives-'));
  try {
    const archives = [];
    let variation;
    for (const [variant, surface] of [['starter', '#ffffff'], ['starter-warm', '#fff5e7']]) {
      const repeats = [];
      for (let index = 0; index < 2; index += 1) {
        const directory = join(scratch, `${variant}-${index}`);
        const zip = `${directory}.zip`;
        execFileSync(process.execPath, ['tools/builder/build-starter.mjs', `themes/starter/${variant}.json`, directory]);
        execFileSync('python3', ['-B', 'tools/packager/pack-starter.py', directory, zip]);
        repeats.push(await readFile(zip));
        const base = JSON.parse(await readFile(join(directory, 'theme.json'), 'utf8'));
        assert.equal(base.settings.color.palette[0].color, surface);
        const alternate = await readFile(join(directory, 'styles/alternate.json'), 'utf8');
        assert.equal(JSON.parse(alternate).settings.color.palette[0].color, '#fcf2df');
        variation ??= alternate;
        assert.equal(alternate, variation);
      }
      assert.deepEqual(repeats[0], repeats[1]);
      archives.push(repeats[0]);
    }
    assert.notDeepEqual(archives[0], archives[1]);
  } finally {
    await rm(scratch, { force: true, recursive: true });
  }
});
