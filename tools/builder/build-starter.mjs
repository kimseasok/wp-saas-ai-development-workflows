import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { makeThemeJson } from '../../packages/design-system/tokens.mjs';
import { readStarterConfig } from '../validator/validate-starter.mjs';
import { renderStarterPattern, starterPatterns, starterViews } from '../../themes/starter/composition.mjs';

const source = path => readFile(new URL(path, import.meta.url), 'utf8');

async function build(configPath, output) {
  const config = await readStarterConfig(configPath);
  const wpNamespace = 'WpThemeFactory\\Starter';
  const setupPath = '../../packages/theme-core/setup.php';
  const setup = await source(setupPath).catch(error => {
    throw new Error(`Cannot read Theme Core setup source ${setupPath}: ${error.message}`, { cause: error });
  });
  const namespaceDeclaration = /^namespace WpThemeFactory\\ThemeCore;(?=\r?$)/gm;
  if ([...setup.matchAll(namespaceDeclaration)].length !== 1) {
    throw new Error(`Expected exactly one Theme Core namespace declaration in ${setupPath}`);
  }
  const themeJson = makeThemeJson(config.tokens);
  themeJson.settings.typography = {
    fontFamilies: [{ slug: 'system', name: 'System', fontFamily: 'system-ui, sans-serif' }],
  };
  themeJson.styles.typography = { fontFamily: 'var:preset|font-family|system', lineHeight: '1.6' };
  themeJson.styles.elements.heading = { typography: { lineHeight: '1.2' } };
  themeJson.styles.elements.button = {
    color: { background: 'var:preset|color|accent', text: 'var:preset|color|surface' },
  };
  themeJson.templateParts = [
    { name: 'header', title: 'Header', area: 'header' },
    { name: 'footer', title: 'Footer', area: 'footer' },
  ];
  const alternate = makeThemeJson({ surface: '#fcf2df', text: '#29241b', accent: '#684726' });
  const files = {
    'style.css': `/*
Theme Name: ${config.name}
Description: An internal standalone WordPress block theme.
Version: ${config.version}
Requires at least: 7.2
Requires PHP: 8.5
Text Domain: ${config.slug}
*/\n`,
    'theme.json': JSON.stringify(themeJson, null, 2) + '\n',
    'styles/alternate.json': JSON.stringify({ ...alternate, title: 'Warm' }, null, 2) + '\n',
    'functions.php': `<?php
/**
 * Starter theme setup.
 *
 * @package WpThemeFactory
 */

defined( 'ABSPATH' ) || exit;

require_once __DIR__ . '/inc/setup.php';
\\${wpNamespace}\\register_theme_setup();
`,
    'inc/setup.php': setup.replace(namespaceDeclaration, `namespace ${wpNamespace};`),
    'templates/index.html': (await source('../../packages/template-library/index.html')) + '\n<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->\n',
    'parts/header.html': await source('../../packages/template-library/header.html'),
    ...starterViews,
  };
  for (const pattern of starterPatterns) {
    files[`patterns/${pattern[0]}.php`] = renderStarterPattern(pattern);
  }
  if (config.patterns.includes('intro')) {
    files['patterns/intro.php'] = (await source('../../packages/pattern-library/intro.php'))
      .replaceAll('@theme-slug@', config.slug)
      .replaceAll('@text-domain@', config.slug);
  }

  // Require a fresh directory so stale files can never become build inputs.
  await mkdir(output);
  for (const [name, contents] of Object.entries(files)) {
    const target = join(output, name);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, contents, { flag: 'wx' });
  }
}

try {
  if (process.argv.length !== 4) throw new Error('Usage: node build-starter.mjs CONFIG.json NEW_OUTPUT_DIRECTORY');
  await build(process.argv[2], process.argv[3]);
  console.log('PASSED: built standalone starter files');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
