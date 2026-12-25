import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

export const schemaUrl = 'https://schemas.wp.org/wp/7.2/theme.json';
export const schemaDigest = 'c0627ed0048aca1fa9dcc802212acbf5103474d80ec825cf0336d76f8b473358';
export const schemaPath = new URL('../../.cache/wordpress-7.2-theme-schema.json', import.meta.url);

export function matchesSchemaDigest(bytes) {
  return createHash('sha256').update(bytes).digest('hex') === schemaDigest;
}

let validator;
async function loadValidator() {
  const bytes = await readFile(schemaPath).catch(() => {
    throw new Error('WordPress 7.2 schema is unavailable. Run make setup.');
  });
  if (!matchesSchemaDigest(bytes)) throw new Error('WordPress 7.2 schema checksum mismatch. Run make setup.');
  const { default: Ajv } = await import('ajv');
  return new Ajv({ strict: false, validateSchema: false, allErrors: true }).compile(JSON.parse(bytes));
}

export async function validateThemeDocument(name, document) {
  validator ??= loadValidator();
  const validate = await validator;
  if (!validate(document)) {
    const errors = validate.errors.map(error => `${error.instancePath || '/'} ${error.message}`);
    throw new Error(`${name} does not match the WordPress 7.2 schema: ${errors.join('; ')}`);
  }
}
