import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

const descriptor = 'themes/relayframe-saas/product.json';
const builder = 'tools/builder/build-starter.mjs';
const build = (input, output) => spawnSync(process.execPath, [builder, '--relayframe', input, output], { encoding: 'utf8' });

test('approved Relayframe generates isolated native files and exact catalog', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'relayframe-build-'));
  try {
    const output = join(scratch, 'theme');
    const result = build(descriptor, output);
    assert.equal(result.status, 0, result.stderr);
    assert.equal((await readdir(join(output, 'patterns'))).length, 14);
    assert.equal((await readdir(join(output, 'templates'))).length, 8);
    assert.deepEqual((await readdir(join(output, 'parts'))).sort(), ['footer.html', 'header.html']);
    assert.deepEqual((await readdir(join(output, 'styles'))).sort(), ['alternative-brand.json', 'modern-dark.json']);
    assert.match(await readFile(join(output, 'style.css'), 'utf8'), /Text Domain: relayframe-saas/);
    assert.match(await readFile(join(output, 'inc/setup.php'), 'utf8'), /namespace WpThemeFactory\\RelayframeSaas;/);
    for (const name of await readdir(join(output, 'patterns'))) {
      const markup = await readFile(join(output, 'patterns', name), 'utf8');
      assert.ok(markup.includes(`Slug: relayframe-saas/${name.slice(0, -4)}`));
      assert.equal(markup.includes('Inserter: no'), name === 'not-found.php');
      for (const button of markup.matchAll(/<a class="wp-block-button__link[^"]*"[^>]*>/g)) {
        assert.match(button[0], / href="[^"]+/, name);
      }
    }
    assert.doesNotMatch(await readFile(join(output, 'parts', 'header.html'), 'utf8'), /wp:button/);
    const theme = JSON.parse(await readFile(join(output, 'theme.json'), 'utf8'));
    assert.deepEqual(theme.customTemplates.map(item => item.name), ['landing']);
    assert.deepEqual(theme.settings.spacing.spacingSizes.map(item => item.slug), ['section', 'cluster']);
    assert.equal(build(descriptor, output).status, 1);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
});

test('Relayframe rejects invalid descriptors before creating output', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'relayframe-invalid-'));
  try {
    const input = join(scratch, 'input.json');
    const output = join(scratch, 'output');
    const original = JSON.parse(await readFile(descriptor, 'utf8'));
    const failures = [
      [{ slug: 'starter' }, /slug/],
      [{ archiveRoot: '../relayframe-saas' }, /archiveRoot/],
      [{ customSetting: true }, /customSetting/],
      [{ patterns: ['home-enterprise'] }, /patterns/],
      [{ patterns: original.patterns.map(() => 'intro') }, /patterns/],
      [{ patterns: [...original.patterns.slice(0, -1), 'unknown'] }, /patterns/],
      [{ templates: [...original.templates.slice(0, -1), 'unknown'] }, /templates/],
      [{ tokens: { ...original.tokens, accent: '#ffffff' } }, /contrast/],
    ];
    for (const [override, expected] of failures) {
      await writeFile(input, JSON.stringify({ ...original, ...override }));
      const result = build(input, output);
      assert.equal(result.status, 1, result.stderr);
      assert.match(result.stderr, expected);
      await assert.rejects(readdir(output), { code: 'ENOENT' });
    }
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
});

test('Relayframe rejects an in-catalog source symlink before writing output', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'relayframe-source-'));
  try {
    for (const directory of ['tools', 'packages', 'themes']) {
      await cp(directory, join(scratch, directory), { recursive: true });
    }
    await mkdir(join(scratch, '.cache'));
    await cp('.cache/wordpress-7.2-theme-schema.json', join(scratch, '.cache/wordpress-7.2-theme-schema.json'));
    await symlink(resolve('node_modules'), join(scratch, 'node_modules'), 'dir');
    const run = output => spawnSync(process.execPath, [builder, '--relayframe', descriptor, output], {
      cwd: scratch, encoding: 'utf8',
    });
    const regular = run('regular');
    assert.equal(regular.status, 0, regular.stderr);

    const catalog = join(scratch, 'packages', 'pattern-library');
    await rename(join(catalog, 'intro.php'), join(catalog, 'original-intro.php'));
    await symlink('original-intro.php', join(catalog, 'intro.php'));
    const rejected = run('rejected');
    assert.equal(rejected.status, 1, 'an in-catalog alias must fail the build');
    assert.match(rejected.stderr, /Component pattern\/intro: source intro\.php:.*symlink/i);
    await assert.rejects(readdir(join(scratch, 'rejected')), { code: 'ENOENT' });
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
});

test('the product ZIP policy rejects extra files, invalid roots, and wrong-product inspection', async () => {
  const scratch = await mkdtemp(join(tmpdir(), 'relayframe-zip-'));
  const packager = (...args) => spawnSync('python3', ['-B', 'tools/packager/pack-starter.py', ...args], { encoding: 'utf8' });
  try {
    const source = join(scratch, 'theme');
    const archive = join(scratch, 'relayframe.zip');
    const unexpected = join(scratch, 'unexpected.zip');
    const result = build(descriptor, source);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(packager('--relayframe', source, archive).status, 0);
    assert.equal(packager('--relayframe', '--inspect', archive).status, 0);
    assert.equal(packager('--inspect', archive).status, 1);
    await writeFile(join(source, 'unexpected.php'), '<?php');
    assert.match(packager('--relayframe', source, unexpected).stderr, /unexpected runtime files/);
    assert.equal(packager('--archive-root', '../invalid', source, unexpected).status, 2);
    await assert.rejects(readFile(unexpected), { code: 'ENOENT' });
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
});
