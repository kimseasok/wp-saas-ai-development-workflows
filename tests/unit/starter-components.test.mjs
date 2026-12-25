import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { patternCatalog } from '../../packages/pattern-library/catalog.mjs';
import { resolveComponents } from '../../tools/builder/resolve-components.mjs';

const identity = { slug: 'starter', presetSettings: { color: { palette: [{ slug: 'accent' }] } } };
const header = { id: 'site-header', kind: 'part', blocks: ['site-title'], markup: '<!-- wp:site-title /-->' };
const body = {
  id: 'fallback', kind: 'template', blocks: ['template-part'],
  parts: ['header'], markup: '<!-- wp:template-part {"slug":"header","tagName":"header"} /-->',
};
const bindings = [{ kind: 'part', id: 'site-header', slug: 'header' }, { kind: 'template', id: 'fallback', slug: 'index' }];

function assemble(entries, selected = bindings) {
  return resolveComponents({ catalog: [{ entries }], bindings: selected, ...identity });
}

test('scoped IDs resolve deterministically and permit another declared composition', async () => {
  assert.deepEqual(Object.keys(await assemble([header, body])), ['parts/header.html', 'templates/index.html']);
  assert.deepEqual(await assemble([header, body]), await assemble([header, body]));
  const expanded = await assemble([header, body], [...bindings, { kind: 'template', id: 'fallback', slug: 'page' }]);
  assert.equal(expanded['templates/index.html'], expanded['templates/page.html']);
});

test('the shared section binds distinct copy and native pattern identities', async () => {
  const aliases = [
    { kind: 'pattern', id: 'section-copy', slug: 'first', title: 'First section', copy: { heading: "Reader's start", paragraph: 'First paragraph.' } },
    { kind: 'pattern', id: 'section-copy', slug: 'second', title: 'Second section', copy: { heading: 'Second heading', paragraph: 'Second paragraph.' } },
  ];
  const build = selected => resolveComponents({
    catalog: [{ entries: [header, body] }, patternCatalog],
    bindings: [...bindings, ...selected],
    ...identity,
  });
  const emitted = await build(aliases);
  assert.deepEqual(Object.keys(emitted).slice(2), ['patterns/first.php', 'patterns/second.php']);
  assert.match(emitted['patterns/first.php'], /Slug: starter\/first/);
  assert.ok(emitted['patterns/first.php'].includes("Reader\\'s start"));
  assert.match(emitted['patterns/second.php'], /Slug: starter\/second/);
  assert.match(emitted['patterns/second.php'], /Second heading/);
  await assert.rejects(build([{ ...aliases[0], title: 'Bad\nTitle' }]), /section-copy.*invalid pattern title/);
});

test('selection rejects invalid metadata, dependency mismatches and conflicting identities', async () => {
  await assert.rejects(assemble([header, header, body]), /site-header.*duplicate/);
  await assert.rejects(assemble([header, { ...body, id: 'Not Valid' }]), /Not Valid.*identifier/);
  await assert.rejects(assemble([header, { ...body, blocks: undefined }]), /fallback.*blocks/);
  await assert.rejects(assemble([header], bindings), /fallback.*unknown/);
  await assert.rejects(assemble([header, body], bindings.slice(1)), /fallback.*missing part header/);
  await assert.rejects(assemble([header, { ...body, parts: [] }]), /fallback.*part.*header/);
  await assert.rejects(assemble([{ ...header, patterns: ['intro'] }, body]), /site-header.*only templates/);
  await assert.rejects(assemble([header, { ...body, markup: '<!-- wp:pattern {"slug":"starter/nope"} /-->', blocks: ['pattern'], parts: [], patterns: ['nope'] }]), /fallback.*missing pattern nope/);
  await assert.rejects(assemble([header, { ...body, blocks: ['example'] }]), /fallback.*example/);
  await assert.rejects(assemble([header, { ...body, presets: ['color:unknown'] }]), /fallback.*color:unknown/);
  await assert.rejects(assemble([header, body], [...bindings, bindings[0]]), /site-header.*conflict/);
  await assert.rejects(assemble([header, body], [{ ...bindings[0], slug: '../header' }]), /site-header.*destination/);
});

test('catalog file sources cannot escape their declared roots', async () => {
  const root = await mkdtemp(join(tmpdir(), 'wptf-components-'));
  const outside = await mkdtemp(join(tmpdir(), 'wptf-outside-'));
  try {
    await writeFile(join(outside, 'header.html'), header.markup);
    await symlink(join(outside, 'header.html'), join(root, 'escaped.html'));
    for (const source of [join('..', 'header.html'), 'escaped.html', 'missing.html']) {
      await assert.rejects(resolveComponents({
        catalog: [{ root, entries: [{ id: header.id, kind: header.kind, blocks: header.blocks, source }] }],
        bindings: bindings.slice(0, 1),
        ...identity,
      }), /site-header.*source/);
    }
  } finally {
    await rm(root, { recursive: true, force: true });
    await rm(outside, { recursive: true, force: true });
  }
});

test('a real nested catalog source resolves and a symlinked parent does not', async () => {
  const root = await mkdtemp(join(tmpdir(), 'wptf-components-'));
  try {
    await mkdir(join(root, 'real'));
    await writeFile(join(root, 'real', 'index.html'), '<!-- wp:paragraph --><p>Fixture</p><!-- /wp:paragraph -->');
    await symlink('real', join(root, 'alias'), 'dir');
    const assembleIndex = source => resolveComponents({
      catalog: [{ root, entries: [{ id: 'index', kind: 'template', blocks: ['paragraph'], source }] }],
      bindings: [{ kind: 'template', id: 'index', slug: 'index' }],
      ...identity,
    });
    assert.match((await assembleIndex('real/index.html'))['templates/index.html'], /Fixture/);
    await assert.rejects(assembleIndex('alias/index.html'), /Component template\/index: source alias\/index\.html:.*symlink/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
