import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { defaults, makeThemeJson } from '../../packages/design-system/tokens.mjs';
import { readStarterConfig } from '../../tools/validator/validate-starter.mjs';

const fixture = name => new URL(`../../themes/starter/${name}`, import.meta.url);
const base = JSON.parse(await readFile(fixture('starter.json'), 'utf8'));

test('starter v1 preserves JSON.parse duplicate raw key behavior', async () => {
  const folder = await mkdtemp(join(tmpdir(), 'wptf-config-'));
  try {
    const path = join(folder, 'duplicate.json');
    await writeFile(path, JSON.stringify(base).replace('"tokens":{}', '"tokens":{"accent":null,"accent":"#783b17"}'));
    assert.equal((await readStarterConfig(path)).tokens.accent, '#783b17');
  } finally {
    await rm(folder, { recursive: true });
  }
});

test('defaults and warm overrides produce separate palettes without changing defaults', async () => {
  const standard = await readStarterConfig(fixture('starter.json'));
  const warm = await readStarterConfig(fixture('starter-warm.json'));
  assert.deepEqual(standard.tokens, defaults);
  assert.equal(warm.tokens.surface, '#fff5e7');
  assert.equal(makeThemeJson(standard.tokens).settings.color.palette[0].color, '#ffffff');
  assert.equal(makeThemeJson(warm.tokens).settings.color.palette[0].color, '#fff5e7');
});

const invalid = [
  ['unknown key', { extra: true }, /additional properties/],
  ['unsupported version', { formatVersion: 2 }, /formatVersion/],
  ['unsafe product identifier', { slug: '../starter' }, /slug/],
  ['newline in metadata', { name: 'Starter\n' }, /name/],
  ['unknown template', { templates: ['single'] }, /templates\/0/],
  ['unknown pattern', { patterns: ['../intro'] }, /patterns\/0/],
  ['unknown token', { tokens: { border: '#111111' } }, /tokens/],
  ['invalid color', { tokens: { text: 'red' } }, /tokens\/text/],
  ['insufficient contrast', { tokens: { accent: '#aaaaaa' } }, /4.5:1/],
];

for (const [label, overrides, expected] of invalid) {
  test(`rejects ${label}`, async () => {
    const folder = await mkdtemp(join(tmpdir(), 'wptf-config-'));
    try {
      const path = join(folder, 'fixture.json');
      await writeFile(path, JSON.stringify({ ...base, ...overrides }));
      await assert.rejects(readStarterConfig(path), expected);
    } finally {
      await rm(folder, { recursive: true });
    }
  });
}
