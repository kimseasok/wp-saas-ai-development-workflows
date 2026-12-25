import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { makeBaseThemeJson, makeStyleVariation } from '../../packages/design-system/tokens.mjs';
import { readStarterConfig } from '../validator/validate-starter.mjs';
import { validateThemeDocument } from '../validator/wordpress-theme-schema.mjs';
import { alternateStyle } from '../../themes/starter/style-variation.mjs';
import { starterComponents } from '../../themes/starter/composition.mjs';
import { patternCatalog } from '../../packages/pattern-library/catalog.mjs';
import { templateCatalog } from '../../packages/template-library/catalog.mjs';
import { resolveComponents } from './resolve-components.mjs';

const source = path => readFile(new URL(path, import.meta.url), 'utf8');

async function product(configPath, commercial) {
  if (commercial) {
    const { readRelayframeConfig, relayframeIdentity } = await import('../validator/validate-relayframe.mjs');
    const { relayframeDesign } = await import('../../themes/relayframe-saas/design.mjs');
    const { relayframeComponents } = await import('../../themes/relayframe-saas/composition.mjs');
    const config = await readRelayframeConfig(configPath);
    const json = relayframeDesign(config);
    const css = await source('../../themes/relayframe-saas/style.css');
    const spacing = json['theme.json'].settings.spacing.spacingSizes;
    for (const [, slug] of css.matchAll(/--wp--preset--spacing--([\w-]+)/g)) {
      if (!spacing.some(item => item.slug === slug)) throw new Error(`Relayframe style.css: unknown spacing preset ${slug}`);
    }
    return {
      config, json, ...relayframeComponents(config),
      wpNamespace: relayframeIdentity.namespace,
      description: 'An editable block theme for software teams and technology studios.',
      css: `\n${css}`,
      readme: await source('../../themes/relayframe-saas/readme.txt'),
      additionalCore: ['buttons', 'button', 'details', 'list', 'list-item', 'navigation', 'site-tagline', 'query-no-results'],
      customTemplates: ['landing'],
      enqueue: `\nadd_action(
	'enqueue_block_assets',
	static function (): void {
		wp_enqueue_style( 'relayframe-saas-theme', get_stylesheet_uri(), array(), wp_get_theme()->get( 'Version' ) );
	}
);\n`,
    };
  }

  const config = await readStarterConfig(configPath);
  const themeJson = makeBaseThemeJson(config.tokens);
  themeJson.templateParts = [
    { name: 'header', title: 'Header', area: 'header' },
    { name: 'footer', title: 'Footer', area: 'footer' },
  ];
  return {
    config, ...starterComponents(config),
    json: { 'theme.json': themeJson, 'styles/alternate.json': makeStyleVariation(config.tokens, alternateStyle) },
    wpNamespace: 'WpThemeFactory\\Starter',
    description: 'An internal standalone WordPress block theme.',
    css: '', enqueue: '',
  };
}

async function build(configPath, output, commercial) {
  const { config, json, entries, bindings, wpNamespace, description, css, enqueue, readme, additionalCore, customTemplates } =
    await product(configPath, commercial);
  const setupPath = '../../packages/theme-core/setup.php';
  const setup = await source(setupPath).catch(error => {
    throw new Error(`Cannot read Theme Core setup source ${setupPath}: ${error.message}`, { cause: error });
  });
  const namespaceDeclaration = /^namespace WpThemeFactory\\ThemeCore;(?=\r?$)/gm;
  if ([...setup.matchAll(namespaceDeclaration)].length !== 1) {
    throw new Error(`Expected exactly one Theme Core namespace declaration in ${setupPath}`);
  }
  for (const [name, document] of Object.entries(json)) await validateThemeDocument(name, document);
  const components = await resolveComponents({
    catalog: commercial ? [patternCatalog, { entries }] : [patternCatalog, templateCatalog, { entries }],
    bindings,
    slug: config.slug,
    presetSettings: json['theme.json'].settings,
    additionalCore,
    customTemplates,
  });
  const files = {
    'style.css': `/*
Theme Name: ${config.name}
Description: ${description}
Version: ${config.version}
Requires at least: 7.2
Requires PHP: 8.5
Text Domain: ${config.slug}
*/\n${css}`,
    ...Object.fromEntries(Object.entries(json).map(([name, document]) => [name, JSON.stringify(document, null, 2) + '\n'])),
    'functions.php': `<?php
/**
 * Starter theme setup.
 *
 * @package WpThemeFactory
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/inc/setup.php';
\\${wpNamespace}\\register_theme_setup();
${enqueue}`,
    'inc/setup.php': setup.replace(namespaceDeclaration, `namespace ${wpNamespace};`),
    ...components,
  };
  if (readme) files['readme.txt'] = readme;

  // Require a fresh directory so stale files can never become build inputs.
  await mkdir(output);
  for (const [name, contents] of Object.entries(files)) {
    const target = join(output, name);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, contents, { flag: 'wx' });
  }
}

try {
  const commercial = process.argv[2] === '--relayframe';
  if (process.argv.length !== (commercial ? 5 : 4)) {
    throw new Error('Usage: node build-starter.mjs [--relayframe] CONFIG.json NEW_OUTPUT_DIRECTORY');
  }
  await build(process.argv.at(-2), process.argv.at(-1), commercial);
  console.log(`PASSED: built standalone ${commercial ? 'Relayframe' : 'starter'} files`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
