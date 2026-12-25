import assert from 'node:assert/strict';
import test from 'node:test';
import { defaults, resolveTokens, makeBaseThemeJson, makeStyleVariation } from '../../packages/design-system/tokens.mjs';
import { validateThemeDocument } from '../../tools/validator/wordpress-theme-schema.mjs';

test('palette precedence preserves identifiers, distinct values and fresh results', () => {
  const base = resolveTokens({ accent: '#683b17' });
  const full = makeBaseThemeJson(base);
  const variation = makeStyleVariation(base, { title: 'Warm', tokens: { surface: '#fff5e7' } });
  assert.deepEqual(full.settings.color.palette.map(entry => entry.slug), ['surface', 'text', 'accent']);
  assert.deepEqual(variation.settings.color.palette.map(entry => entry.color), ['#fff5e7', defaults.text, '#683b17']);
  assert.equal(full.settings.color.palette[0].color, defaults.surface);
  assert.equal(full.settings.typography.fontFamilies[0].slug, 'system');
  assert.equal(full.styles.elements.button.color.text, 'var:preset|color|surface');
  assert.equal(variation.title, 'Warm');
  assert.equal(variation.settings.typography, undefined);
  assert.equal(variation.styles.elements.button, undefined);
  assert.equal(variation.templateParts, undefined);
  assert.deepEqual(makeBaseThemeJson(base), full);
  full.settings.color.palette[0].color = '#000000';
  assert.equal(makeBaseThemeJson(base).settings.color.palette[0].color, defaults.surface);
});

test('pinned WordPress schema validates both projections and rejects malformed native output', async () => {
  const document = makeBaseThemeJson(defaults);
  await validateThemeDocument('theme.json', document);
  await validateThemeDocument('styles/alternate.json', makeStyleVariation(defaults, { title: 'Warm', tokens: {} }));
  document.settings.color.palette[0].color = 99;
  await assert.rejects(validateThemeDocument('theme.json', document), /theme\.json.*palette\/0\/color/);
});

test('rejects bad layers and incomplete or inaccessible resolved palettes', () => {
  assert.throws(() => resolveTokens(null), /tokens.*object/);
  assert.throws(() => resolveTokens({ border: '#ffffff' }), /tokens\/border.*unknown/);
  assert.throws(() => resolveTokens({ surface: null }), /tokens\/surface.*hex/);
  assert.throws(() => resolveTokens({ accent: '#aaaaaa' }), /tokens\/accent.*4.5/);
  assert.throws(() => makeBaseThemeJson({ surface: '#ffffff' }), /tokens\/text.*required/);
  assert.throws(() => makeStyleVariation(defaults, { title: 'Warm', tokens: { accent: '#aaaaaa' } }), /variation\/tokens\/accent.*4.5/);
  assert.throws(() => makeStyleVariation(defaults, { title: 'Warm', tokens: {}, settings: {} }), /variation\/settings.*unknown/);
});
