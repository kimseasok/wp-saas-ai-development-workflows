import { lstat, readFile, realpath, stat } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const destinations = {
  pattern: ['patterns', 'php'],
  template: ['templates', 'html'],
  part: ['parts', 'html'],
};
const identifier = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const core = new Set([
  'group', 'heading', 'paragraph', 'columns', 'column', 'search', 'site-title', 'template-part', 'pattern',
  'post-title', 'post-content', 'post-excerpt', 'query', 'query-title', 'post-template', 'query-pagination',
  'query-pagination-previous', 'query-pagination-numbers', 'query-pagination-next',
]);
const presetFields = {
  backgroundColor: 'color', textColor: 'color', borderColor: 'color',
  fontFamily: 'font-family', fontSize: 'font-size',
};

function checkList(list, name, fail) {
  if (!Array.isArray(list) || list.some(value => typeof value !== 'string') || new Set(list).size !== list.length) {
    fail(`${name} must be a list of unique strings`);
  }
}

async function loadSource(root, entry, fail) {
  if (typeof entry.markup === 'string' && entry.source === undefined) return entry.markup;
  if (!root || typeof entry.source !== 'string' || entry.markup !== undefined ||
      isAbsolute(entry.source) || entry.source.split(/[\\/]/).includes('..')) fail('invalid source path');
  try {
    const base = await realpath(root instanceof URL ? fileURLToPath(root) : root);
    const sourcePath = resolve(base, entry.source);
    let segmentPath = base;
    for (const segment of relative(base, sourcePath).split(sep)) {
      segmentPath = resolve(segmentPath, segment);
      if ((await lstat(segmentPath)).isSymbolicLink()) {
        throw new Error(`symlink is not allowed in catalog source path (segment ${segment})`);
      }
    }
    const path = await realpath(sourcePath);
    const name = relative(base, path);
    if (!name || name === '..' || name.startsWith(`..${sep}`) || isAbsolute(name) ||
        !(await stat(path)).isFile()) throw new Error('source must be a regular file within its component root');
    return await readFile(path, 'utf8');
  } catch (error) {
    fail(`source ${entry.source}: ${error.code ?? error.message}`);
  }
}

function buildPattern(markup, entry, binding, slug, fail) {
  const title = binding.title ?? entry.title;
  const categories = entry.category;
  const values = { 'theme-slug': slug, 'text-domain': slug };
  if (entry.copy) {
    for (const key of ['heading', 'paragraph']) {
      const value = binding.copy?.[key];
      if (typeof value !== 'string' || !value.trim() || value.includes('<?') || value.includes('?>') || /[\r\n\0]/.test(value)) {
        fail(`invalid ${key} copy`);
      }
      values[key] = value.replaceAll('\\', '\\\\').replaceAll("'", "\\'");
    }
    markup = `<?php
/**
 * Title: ${title}
 * Slug: ${slug}/${binding.slug}
 * Categories: ${categories}
 *
 * @package WpThemeFactory
 */
?>
` + markup;
  }
  if (typeof title !== 'string' || !title.trim() || /[\r\n]|\*\/|<\?|\?>/.test(title) ||
      typeof categories !== 'string' || !identifier.test(categories)) fail('invalid pattern title or category');
  markup = markup.replace(/@([a-z][a-z-]*)@/g, (match, key) => {
    if (!Object.hasOwn(values, key)) fail(`unresolved placeholder ${match}`);
    return values[key];
  });
  if (!markup.includes(` * Slug: ${slug}/${binding.slug}\n`) || !markup.includes(` * Title: ${title}\n`) ||
      !markup.includes(` * Categories: ${categories}\n`)) fail('pattern header must match its bound identity and metadata');
  return markup;
}

function checkRendered(markup, entry, slug, fail) {
  const blocks = new Set();
  const parts = new Set();
  const patterns = new Set();
  const presets = new Set();
  for (const [, block, attributes] of markup.matchAll(/<!-- wp:([\w/-]+)(?:\s+(\{[\s\S]*?\}))?\s*\/?-->/g)) {
    blocks.add(block);
    let attrs;
    try {
      attrs = attributes ? JSON.parse(attributes) : {};
    } catch {
      fail(`invalid ${block} block attributes`);
    }
    if (block === 'template-part') {
      if (!identifier.test(attrs.slug ?? '') || attrs.theme !== undefined) fail('invalid bound template part reference');
      parts.add(attrs.slug);
    }
    if (block === 'pattern') {
      const reference = typeof attrs.slug === 'string' ? attrs.slug.split('/') : undefined;
      if (reference?.length !== 2 || reference[0] !== slug || !identifier.test(reference[1])) fail('invalid bound pattern reference');
      patterns.add(reference[1]);
    }
    for (const [field, kind] of Object.entries(presetFields)) {
      if (Object.hasOwn(attrs, field)) presets.add(`${kind}:${attrs[field]}`);
    }
  }
  for (const [, kind, preset] of markup.matchAll(/var:preset\|([\w-]+)\|([\w-]+)/g)) {
    presets.add(`${kind}:${preset}`);
  }
  for (const [, kind, preset] of markup.matchAll(/--wp--preset--([\w-]+?)--([\w-]+)/g)) {
    presets.add(`${kind}:${preset}`);
  }
  for (const [label, found, declared] of [
    ['block', blocks, entry.blocks],
    ['part', parts, entry.parts ?? []],
    ['pattern', patterns, entry.patterns ?? []],
    ['preset', presets, entry.presets ?? []],
  ]) {
    for (const value of found) if (!declared.includes(value)) fail(`undeclared ${label} ${value}`);
    for (const value of declared) if (!found.has(value)) fail(`declared ${label} ${value} absent from markup`);
  }
}

export async function resolveComponents({ catalog, bindings, slug, presetSettings, additionalCore = [], customTemplates = [] }) {
  const supportedBlocks = new Set([...core, ...additionalCore]);
  const definitions = new Map();
  for (const { root, entries } of catalog) {
    for (const entry of entries) {
      const fail = message => { throw new Error(`Component ${entry.kind}/${entry.id}: ${message}`); };
      if (!Object.hasOwn(destinations, entry.kind) || typeof entry.id !== 'string' || !identifier.test(entry.id)) fail('invalid identifier or kind');
      const key = `${entry.kind}/${entry.id}`;
      if (definitions.has(key)) fail('duplicate identifier');
      checkList(entry.blocks, 'blocks', fail);
      for (const block of entry.blocks) if (!supportedBlocks.has(block)) fail(`unsupported native block ${block}`);
      for (const field of ['parts', 'patterns', 'presets']) checkList(entry[field] ?? [], field, fail);
      if (entry.kind !== 'template' && (entry.parts?.length || entry.patterns?.length)) fail('only templates can require parts or patterns');
      if (entry.parts?.some(value => !identifier.test(value)) || entry.patterns?.some(value => !identifier.test(value))) fail('invalid dependency identifier');
      if (entry.kind === 'pattern' && !identifier.test(entry.category ?? '')) fail('invalid pattern category');
      definitions.set(key, { root, entry, fail });
    }
  }
  const selected = new Map();
  for (const binding of bindings) {
    const definition = definitions.get(`${binding.kind}/${binding.id}`);
    if (!definition) throw new Error(`Component ${binding.kind}/${binding.id}: unknown selection`);
    if (typeof binding.slug !== 'string' || !(identifier.test(binding.slug) || (binding.kind === 'template' && binding.slug === '404'))) definition.fail('invalid destination slug');
    if (binding.kind === 'template' && !['index', 'front-page', 'home', 'page', 'single', 'archive', 'search', '404', ...customTemplates].includes(binding.slug)) {
      definition.fail('unsupported native template destination');
    }
    const [directory, extension] = destinations[binding.kind];
    const path = `${directory}/${binding.slug}.${extension}`;
    if (selected.has(path)) definition.fail(`conflicting output ${path}`);
    selected.set(path, { definition, binding });
  }
  const availablePresets = {
    color: presetSettings.color?.palette,
    'font-family': presetSettings.typography?.fontFamilies,
    'font-size': presetSettings.typography?.fontSizes,
    spacing: presetSettings.spacing?.spacingSizes,
  };
  const files = {};
  for (const [path, { definition, binding }] of selected) {
    const { entry, root, fail } = definition;
    for (const part of entry.parts ?? []) if (!selected.has(`parts/${part}.html`)) fail(`missing part ${part} for ${path}`);
    for (const pattern of entry.patterns ?? []) if (!selected.has(`patterns/${pattern}.php`)) fail(`missing pattern ${pattern} for ${path}`);
    for (const preset of entry.presets ?? []) {
      const [kind, id, remainder] = preset.split(':');
      if (remainder !== undefined || !Object.hasOwn(availablePresets, kind) ||
          !availablePresets[kind]?.some(item => item.slug === id)) fail(`missing preset ${preset} for ${path}`);
    }
    let markup = await loadSource(root, entry, fail);
    if (entry.kind === 'pattern') markup = buildPattern(markup, entry, binding, slug, fail);
    if (!markup.trim() || /@[a-z][a-z-]*@/.test(markup)) fail(`empty source or unresolved placeholder for ${path}`);
    checkRendered(markup, entry, slug, fail);
    files[path] = markup;
  }
  if (!selected.has('templates/index.html')) throw new Error('Component template: missing required index destination');
  return files;
}
