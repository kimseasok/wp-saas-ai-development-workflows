import { layout, title, content, list } from '../../packages/template-library/layout.mjs';

export const starterViews = {
  'templates/front-page.html': layout(`${title}\n${content}`),
  'templates/home.html': layout(`<!-- wp:query-title {"type":"archive","showPrefix":false} /-->\n${list}`),
  'templates/page.html': layout(`${title}\n${content}`),
  'templates/single.html': layout(`${title}\n${content}`),
  'templates/archive.html': layout(`<!-- wp:query-title {"type":"archive","showPrefix":false} /-->\n${list}`),
  'templates/search.html': layout(`<!-- wp:query-title {"type":"search"} /-->\n${list}`),
  'templates/404.html': layout('<!-- wp:pattern {"slug":"starter/not-found"} /-->'),
  'parts/footer.html': '<!-- wp:site-title {"level":0,"textAlign":"center"} /-->\n',
};

export const starterPatterns = [
  ['feature-grid', 'Feature grid', 'What we offer', 'Describe the first feature.', 'Describe the second feature.'],
  ['not-found', 'Page not found', 'Page not found', 'Try searching for the page you were looking for.'],
];

export function renderStarterPattern([slug, name, heading, first, second]) {
  const paragraph = copy => `<!-- wp:paragraph -->\n<p><?php esc_html_e( '${copy}', 'starter' ); ?></p>\n<!-- /wp:paragraph -->`;
  const body = second
    ? `<!-- wp:columns -->\n<div class="wp-block-columns">\n${[first, second].map(copy => `<!-- wp:column -->\n<div class="wp-block-column">\n${paragraph(copy)}\n</div>\n<!-- /wp:column -->`).join('\n')}\n</div>\n<!-- /wp:columns -->`
    : paragraph(first);
  const notFound = slug === 'not-found';
  const level = notFound ? 1 : 2;
  return `<?php
/**
 * Title: ${name}
 * Slug: starter/${slug}
 * Categories: text
${notFound ? ' * Inserter: no\n' : ''} *
 * @package WpThemeFactory
 */
?>
<!-- wp:group {"layout":{"type":"constrained"}} -->
<div class="wp-block-group">
<!-- wp:heading ${level === 1 ? '{"level":1} ' : ''}-->
<h${level} class="wp-block-heading"><?php esc_html_e( '${heading}', 'starter' ); ?></h${level}>
<!-- /wp:heading -->
${body}
${notFound ? '<!-- wp:search {"showLabel":true} /-->\n' : ''}</div>
<!-- /wp:group -->
`;
}

const shell = ['template-part', 'group'];
const singular = [...shell, 'post-title', 'post-content'];
const listing = [...shell, 'query-title', 'query', 'post-template', 'post-title', 'post-excerpt',
  'query-pagination', 'query-pagination-previous', 'query-pagination-numbers', 'query-pagination-next'];

const routes = [
  ['front-page', 'front-page', singular],
  ['home', 'home', listing],
  ['page', 'page', singular],
  ['single', 'single', singular],
  ['archive', 'archive', listing],
  ['search', 'search', listing],
  ['not-found-view', '404', [...shell, 'pattern'], ['not-found']],
];

export function starterComponents(config) {
  const entries = routes.map(([id, slug, blocks, patterns]) => ({
    kind: 'template', id, blocks, patterns, parts: ['header', 'footer'], markup: starterViews[`templates/${slug}.html`],
  }));
  entries.push({ kind: 'part', id: 'site-footer', blocks: ['site-title'], markup: starterViews['parts/footer.html'] });
  for (const pattern of starterPatterns) {
    const [id, title] = pattern;
    const blocks = ['group', 'heading', 'paragraph'];
    if (id === 'feature-grid') blocks.push('columns', 'column');
    if (id === 'not-found') blocks.push('search');
    entries.push({ kind: 'pattern', id, title, category: 'text', blocks, markup: renderStarterPattern(pattern) });
  }
  const bindings = [
    { kind: 'template', id: 'fallback', slug: 'index' },
    { kind: 'part', id: 'site-header', slug: 'header' },
    ...routes.map(([id, slug]) => ({ kind: 'template', id, slug })),
    { kind: 'part', id: 'site-footer', slug: 'footer' },
    {
      kind: 'pattern', id: 'section-copy', slug: 'hero', title: 'Hero',
      copy: { heading: 'Build your next page', paragraph: 'Start with a clear message and introduce your site.' },
    },
    { kind: 'pattern', id: 'feature-grid', slug: 'feature-grid' },
    {
      kind: 'pattern', id: 'section-copy', slug: 'call-to-action', title: 'Call to action',
      copy: { heading: 'Ready to start?', paragraph: 'Tell readers what to do next.' },
    },
    { kind: 'pattern', id: 'not-found', slug: 'not-found' },
  ];
  if (config.patterns.includes('intro')) bindings.push({ kind: 'pattern', id: 'intro', slug: 'intro' });
  return { entries, bindings };
}
