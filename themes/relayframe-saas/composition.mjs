import { content, layout, list, title } from '../../packages/template-library/layout.mjs';

const copy = value => `<?php esc_html_e( '${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}', '@text-domain@' ); ?>`;
const heading = (value, level = 2, className = '') => {
  const attributes = className ? { level, className } : { level };
  return `<!-- wp:heading ${JSON.stringify(attributes)} -->
<h${level} class="wp-block-heading${className ? ` ${className}` : ''}">${copy(value)}</h${level}>
<!-- /wp:heading -->`;
};
const paragraph = value => `<!-- wp:paragraph --><p>${copy(value)}</p><!-- /wp:paragraph -->`;
const label = value => `<!-- wp:paragraph {"className":"relayframe-label"} --><p class="relayframe-label">${copy(value)}</p><!-- /wp:paragraph -->`;
const group = (className, body) => `<!-- wp:group {"className":"${className}","layout":{"type":"constrained"}} -->
<div class="wp-block-group ${className}">${body}</div>
<!-- /wp:group -->`;
const columns = (className, ...cells) => `<!-- wp:columns {"className":"${className}"} -->
<div class="wp-block-columns ${className}">${cells.map(cell => `<!-- wp:column -->
<div class="wp-block-column">${cell}</div>
<!-- /wp:column -->`).join('\n')}</div>
<!-- /wp:columns -->`;
const contact = "<?php echo esc_url( home_url( '/contact/' ) ); ?>";
const button = (value, href) => `<!-- wp:buttons --><div class="wp-block-buttons">
<!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="${href}">${copy(value)}</a></div><!-- /wp:button -->
</div><!-- /wp:buttons -->`;
const items = values => `<!-- wp:list --><ul class="wp-block-list">${values.map(value => `<!-- wp:list-item --><li>${copy(value)}</li><!-- /wp:list-item -->`).join('')}</ul><!-- /wp:list -->`;
const cards = (...entries) => columns('relayframe-cards', ...entries.map(([name, description]) =>
  group('relayframe-card', heading(name, 3) + paragraph(description))));

function dashboard(level) {
  return group('relayframe-dashboard',
    label('Illustrative workspace') + heading('Launch overview', level, 'relayframe-example-heading') +
    group('relayframe-metric', label('Current milestone') + heading('Pilot rollout', level + 1, 'relayframe-example-detail') + paragraph('Owners and next steps are visible in one place.')) +
    columns('relayframe-dashboard-row',
      group('relayframe-metric', label('Discovery') + paragraph('Review complete')),
      group('relayframe-metric', label('Deployment') + paragraph('Planning next')),
    ));
}

const heroes = {
  'hero-dashboard': {
    eyebrow: 'RELAYFRAME / PRODUCT OPERATIONS',
    headline: 'Keep complex launches on track.',
    description: 'Give product and operations teams one place to plan a rollout, see what changed, and move work forward.',
    action: 'Plan a walkthrough',
    visual: dashboard,
  },
  'hero-ai': {
    eyebrow: 'RELAYFRAME / AI WORKFLOWS',
    headline: 'Give AI work a clear review path.',
    description: 'Bring source material, draft output, and human review into the same workflow.',
    action: 'Discuss a pilot',
    visual: level => group('relayframe-ai-example', label('Illustrative workflow') +
      heading('From notes to a reviewable draft', level, 'relayframe-example-heading') +
      items(['Input: release notes and an audience brief', 'Draft: a structured overview with source references', 'Review: approve, revise, or hold before publication'])),
  },
  'hero-agency': {
    eyebrow: 'RELAYFRAME / TECHNOLOGY STUDIO',
    headline: 'Build the next version of your business.',
    description: 'Plan, build, and hand over useful software with a team that works alongside yours.',
    action: 'Discuss a project',
    visual: level => group('relayframe-agency-note', label('How an engagement works') +
      heading('Start with the problem', level, 'relayframe-example-heading') + paragraph('Discovery first. A scoped build and an editable handover follow.')),
  },
};

function hero(id, level, href) {
  const spec = heroes[id];
  return group(`relayframe-hero relayframe-${id}`, columns('relayframe-hero-grid',
    group('relayframe-lead', label(spec.eyebrow) + heading(spec.headline, level) +
      paragraph(spec.description) + (href ? button(spec.action, href) : '')),
    spec.visual(level + 1),
  ));
}

const sections = {
  benefits: group('relayframe-section', label('How it works') + heading('Make progress easier to see') +
    cards(['Plan the next milestone', 'Capture the scope, owner, and expected outcome.'],
      ['Make review part of the work', 'Give reviewers a clear spot to see changes and make decisions.'],
      ['Share the current state', 'Keep the next action visible to everyone involved.'])),
  'integration-grid': group('relayframe-section relayframe-band', label('Implementation options') + heading('Fit into your existing workflow') +
    cards(['Source control', 'Describe how tickets and code changes connect to each release.'],
      ['Team updates', 'Explain which events should trigger handoffs or notifications.'],
      ['Documentation', 'Show where product decisions and instructions will live.'])),
  'project-teasers': group('relayframe-section relayframe-projects', label('Illustrative projects') + heading('Ways we can help') +
    cards(['Modernize a customer portal', 'Map common customer tasks and improve the paths that matter most.'],
      ['Build an operations dashboard', 'Identify decisions a dashboard can support and prototype them with the team.'])),
  'pricing-plans': group('relayframe-section relayframe-pricing', label('Illustrative pricing · USD') + heading('Compare plans') +
    columns('relayframe-cards', ...[
      ['Starter', '$29 per month', ['One workspace', 'Core planning tools'], 'Ask about Starter'],
      ['Team', '$79 per month', ['Shared team workspace', 'Review and handoff tools'], 'Ask about Team'],
      ['Enterprise', 'Custom pricing', ['Multiple workspaces', 'Implementation planning'], 'Ask about Enterprise'],
    ].map(([name, price, features, action]) => group('relayframe-card',
      heading(name, 3) + label(price) + items(features) + button(action, contact))))),
  'faq-disclosures': group('relayframe-section relayframe-faq', label('Common questions') + heading('What to know before you start') +
    [
      ['Can we start with one team?', 'Start with a single workflow and expand when it fits the way your team works.'],
      ['Can we change the layout?', 'Yes. Use the WordPress editor to change the text, move sections, or insert another pattern.'],
      ['Where do plan links go?', 'Your site editor can link plan buttons to your own demo, trial, or contact page.'],
    ].map(([question, answer]) => `<!-- wp:details -->
<details class="wp-block-details"><summary>${copy(question)}</summary>${paragraph(answer)}</details>
<!-- /wp:details -->`).join('\n')),
};

const cta = (anchor = false) => `<!-- wp:group ${anchor ? '{"anchor":"talk-to-us",' : '{'}"className":"relayframe-section relayframe-cta","layout":{"type":"constrained"}} -->
<div class="wp-block-group relayframe-section relayframe-cta"${anchor ? ' id="talk-to-us"' : ''}>
${label('Next step')}${heading('Talk through your project')}
${paragraph('Bring one workflow or project to the conversation. We can help you decide where to start.')}
${anchor ? button('Contact the team', contact) : ''}
</div><!-- /wp:group -->`;

const titles = {
  'hero-dashboard': 'Enterprise dashboard hero',
  'hero-ai': 'AI workflow hero',
  'hero-agency': 'Technology studio hero',
  'home-enterprise': 'Enterprise SaaS homepage',
  'home-ai': 'AI startup homepage',
  'home-agency': 'Technology agency homepage',
  benefits: 'Product benefits',
  'integration-grid': 'Integration examples',
  'project-teasers': 'Project teasers',
  'pricing-plans': 'Pricing plans',
  'faq-disclosures': 'Frequently asked questions',
  'conversion-cta': 'Conversion call to action',
  'not-found': 'Page not found',
};

const marketing = ['group', 'heading', 'paragraph'];
const grid = [...marketing, 'columns', 'column'];
const actions = ['buttons', 'button'];
const catalog = {
  'hero-dashboard': [hero('hero-dashboard', 2), grid],
  'hero-ai': [hero('hero-ai', 2), [...grid, 'list', 'list-item']],
  'hero-agency': [hero('hero-agency', 2), grid],
  benefits: [sections.benefits, grid],
  'integration-grid': [sections['integration-grid'], grid],
  'project-teasers': [sections['project-teasers'], grid],
  'pricing-plans': [sections['pricing-plans'], [...grid, ...actions, 'list', 'list-item']],
  'faq-disclosures': [sections['faq-disclosures'], [...marketing, 'details']],
  'conversion-cta': [cta(), marketing],
  'home-enterprise': [
    hero('hero-dashboard', 1, '#talk-to-us') + sections.benefits + sections['integration-grid'] + sections['pricing-plans'] + cta(true),
    [...grid, ...actions, 'list', 'list-item'],
  ],
  'home-ai': [
    hero('hero-ai', 1, '#talk-to-us') + sections.benefits + sections['faq-disclosures'] + cta(true),
    [...grid, ...actions, 'list', 'list-item', 'details'],
  ],
  'home-agency': [
    hero('hero-agency', 1, '#talk-to-us') + sections.benefits +
      group('relayframe-section', heading('Work with a practical delivery team') +
        paragraph('Start with the outcome, agree on scope, and keep decisions visible throughout the build.')) +
      sections['project-teasers'] + cta(true),
    [...grid, ...actions],
  ],
  'not-found': [
    group('relayframe-section', heading('Page not found', 1) +
      paragraph('The page might have moved. Search the site to find what you need.') +
      '<!-- wp:search {"showLabel":true} /-->'),
    [...marketing, 'search'],
  ],
};

const listing = list.replace('<!-- /wp:query-pagination -->', `<!-- /wp:query-pagination -->
<!-- wp:query-no-results --><!-- wp:paragraph --><p>No posts matched. Try another search or visit the homepage.</p><!-- /wp:paragraph --><!-- /wp:query-no-results -->`);
const listingBlocks = ['query', 'post-template', 'post-title', 'post-excerpt', 'query-pagination',
  'query-pagination-previous', 'query-pagination-numbers', 'query-pagination-next', 'query-no-results', 'paragraph'];
const journal = '<!-- wp:heading {"level":1} --><h1 class="wp-block-heading">Journal</h1><!-- /wp:heading -->';
const views = {
  index: [journal + listing, ['heading', ...listingBlocks]],
  home: [journal + listing, ['heading', ...listingBlocks]],
  page: [title + content, ['post-title', 'post-content']],
  single: [title + content, ['post-title', 'post-content']],
  archive: ['<!-- wp:query-title {"type":"archive","level":1} /-->' + listing, ['query-title', ...listingBlocks]],
  search: ['<!-- wp:query-title {"type":"search","level":1} /--><!-- wp:search {"showLabel":true} /-->' + listing, ['query-title', 'search', ...listingBlocks]],
  '404': ['<!-- wp:pattern {"slug":"relayframe-saas/not-found"} /-->', ['pattern'], ['not-found']],
  landing: ['<!-- wp:post-content {"align":"wide","layout":{"type":"constrained","contentSize":"68rem","wideSize":"72rem"}} /-->', ['post-content']],
};

const header = `<!-- wp:group {"className":"relayframe-header","layout":{"type":"flex","justifyContent":"space-between","flexWrap":"wrap"}} -->
<div class="wp-block-group relayframe-header">
<!-- wp:site-title {"level":0} /-->
<!-- wp:navigation {"overlayMenu":"mobile","layout":{"type":"flex","justifyContent":"right"}} /-->
</div><!-- /wp:group -->
`;
const footer = `<!-- wp:group {"className":"relayframe-footer","layout":{"type":"flex","justifyContent":"space-between","flexWrap":"wrap"}} -->
<div class="wp-block-group relayframe-footer">
<!-- wp:site-title {"level":0} /-->
<!-- wp:site-tagline /-->
<!-- wp:navigation {"overlayMenu":"never"} /-->
</div><!-- /wp:group -->
`;

export function relayframeComponents(config) {
  const entries = Object.entries(catalog).map(([id, [body, blocks]]) => {
    const category = id.startsWith('home-') ? 'pages' : 'text';
    return {
      kind: 'pattern', id, title: titles[id], category, blocks,
      markup: `<?php
/**
 * Title: ${titles[id]}
 * Slug: @theme-slug@/${id}
 * Categories: ${category}
${id === 'not-found' ? ' * Inserter: no\n' : ''} *
 * @package WpThemeFactory
 */
?>
${body}
`,
    };
  });
  for (const [id, [body, blocks, patterns]] of Object.entries(views)) {
    const shell = layout(body);
    const markup = id === 'landing'
      ? shell.replace('{"tagName":"main","layout":{"type":"constrained"}}',
        '{"tagName":"main","className":"relayframe-landing","layout":{"type":"default"}}')
        .replace('<main class="wp-block-group">', '<main class="wp-block-group relayframe-landing">')
      : shell;
    if (id === 'landing' && !markup.includes('<main class="wp-block-group relayframe-landing">')) {
      throw new Error('Relayframe Landing could not bind the shared main layout.');
    }
    entries.push({
      kind: 'template', id: id === '404' ? 'not-found-view' : id,
      markup, blocks: [...new Set(['template-part', 'group', ...blocks])], parts: ['header', 'footer'], patterns,
    });
  }
  entries.push({ kind: 'part', id: 'header', blocks: ['group', 'site-title', 'navigation'], markup: header });
  entries.push({ kind: 'part', id: 'footer', blocks: ['group', 'site-title', 'site-tagline', 'navigation'], markup: footer });
  const bindings = [
    ...config.templates.map(slug => ({ kind: 'template', id: slug === '404' ? 'not-found-view' : slug, slug })),
    ...config.parts.map(slug => ({ kind: 'part', id: slug, slug })),
    ...config.patterns.map(slug => ({ kind: 'pattern', id: slug, slug })),
  ];
  return { entries, bindings };
}
