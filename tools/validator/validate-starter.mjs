import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { resolveTokens } from '../../packages/design-system/tokens.mjs';

const schema = JSON.parse(await readFile(new URL('./starter-v1.schema.json', import.meta.url), 'utf8'));
const validate = new Ajv2020({ allErrors: true, ownProperties: true }).compile(schema);

export async function readStarterConfig(path) {
  const raw = await readFile(path, 'utf8');
  let config;
  try {
    config = JSON.parse(raw);
  } catch {
    throw new Error('Invalid starter JSON. Check the configuration syntax.');
  }
  if (!validate(config)) {
    const errors = validate.errors.map(error => `${error.instancePath || '/'} ${error.message}`);
    throw new Error(errors.join('\n'));
  }
  return { ...config, tokens: resolveTokens(config.tokens) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node validate-starter.mjs CONFIG.json');
    await readStarterConfig(process.argv[2]);
    console.log('PASSED: starter configuration v1');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
