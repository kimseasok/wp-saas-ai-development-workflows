import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { resolveTokens } from '../../packages/design-system/tokens.mjs';
import { parts, patterns, templates, variations } from '../../themes/relayframe-saas/manifest.mjs';

export const relayframeIdentity = Object.freeze({
  name: 'Relayframe SaaS',
  slug: 'relayframe-saas',
  textDomain: 'relayframe-saas',
  archiveRoot: 'relayframe-saas',
  namespace: 'WpThemeFactory\\RelayframeSaas',
});

const constants = Object.fromEntries(
  Object.entries(relayframeIdentity).filter(([key]) => key !== 'namespace').map(([key, value]) => [key, { const: value }]),
);
const list = keys => ({
  type: 'array', minItems: keys.length, maxItems: keys.length, uniqueItems: true, items: { enum: keys },
});
const palette = ['surface', 'text', 'accent'];
const properties = {
  ...constants,
  formatVersion: { const: 1 },
  version: { type: 'string', maxLength: 32, pattern: '^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)$(?![\\s\\S])' },
  tokens: {
    type: 'object', additionalProperties: false, required: palette,
    properties: Object.fromEntries(palette.map(key => [key, { type: 'string', pattern: '^#[0-9a-fA-F]{6}$', maxLength: 7 }])),
  },
  variations: list(variations),
  templates: list(templates),
  parts: list(parts),
  patterns: list(patterns),
};
const validate = new Ajv2020({ allErrors: true, ownProperties: true }).compile({
  type: 'object', additionalProperties: false, required: Object.keys(properties), properties,
});

export async function readRelayframeConfig(path) {
  const raw = await readFile(path, 'utf8');
  let config;
  try {
    config = JSON.parse(raw);
  } catch {
    throw new Error('Invalid Relayframe JSON. Check the descriptor syntax.');
  }
  if (!validate(config)) {
    throw new Error(validate.errors.map(error => {
      const suffix = error.params.additionalProperty ?? error.params.missingProperty;
      return `${error.instancePath || '/'} ${suffix ?? ''} ${error.message}`;
    }).join('\n'));
  }
  return { ...config, tokens: resolveTokens(config.tokens) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node validate-relayframe.mjs DESCRIPTOR.json');
    await readRelayframeConfig(process.argv[2]);
    console.log('PASSED: Relayframe internal descriptor');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
