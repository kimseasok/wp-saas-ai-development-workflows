import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { matchesSchemaDigest, schemaPath, schemaUrl } from './wordpress-theme-schema.mjs';

try {
  const existing = await readFile(schemaPath).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (!existing || !matchesSchemaDigest(existing)) {
    const response = await fetch(schemaUrl, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`Schema source returned HTTP ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!matchesSchemaDigest(bytes)) throw new Error('WordPress 7.2 schema checksum mismatch');
    const cache = fileURLToPath(new URL('.', schemaPath));
    await mkdir(cache, { recursive: true });
    const temporary = await mkdtemp(join(cache, 'theme-schema-'));
    try {
      const input = join(temporary, 'theme.json');
      await writeFile(input, bytes);
      await rename(input, schemaPath);
    } finally {
      await rm(temporary, { recursive: true, force: true });
    }
  }
  console.log('PASSED: provisioned checksum-verified WordPress 7.2 schema');
} catch (error) {
  console.error(`FAILED: ${error.message}`);
  process.exitCode = 1;
}
