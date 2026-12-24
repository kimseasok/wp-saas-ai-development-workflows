// Product-owned native blocks. The builder writes these files into the starter ZIP.
const title = '<!-- wp:post-title {"level":1} /-->';
const content = '<!-- wp:post-content {"layout":{"type":"constrained"}} /-->';
const list = `<!-- wp:query {"query":{"inherit":true}} -->
<div class="wp-block-query">
<!-- wp:post-template -->
<!-- wp:post-title {"isLink":true} /-->
<!-- wp:post-excerpt /-->
<!-- /wp:post-template -->
<!-- wp:query-pagination -->
<!-- wp:query-pagination-previous /-->
<!-- wp:query-pagination-numbers /-->
<!-- wp:query-pagination-next /-->
<!-- /wp:query-pagination -->
</div>
<!-- /wp:query -->`;

function layout(body) {
  return `<!-- wp:template-part {"slug":"header","tagName":"header"} /-->
<!-- wp:group {"tagName":"main","layout":{"type":"constrained"}} -->
<main class="wp-block-group">
${body}
</main>
<!-- /wp:group -->
<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
`;
}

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
  ['hero', 'Hero', 'Build your next page', 'Start with a clear message and introduce your site.'],
  ['feature-grid', 'Feature grid', 'What we offer', 'Describe the first feature.', 'Describe the second feature.'],
  ['call-to-action', 'Call to action', 'Ready to start?', 'Tell readers what to do next.'],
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
