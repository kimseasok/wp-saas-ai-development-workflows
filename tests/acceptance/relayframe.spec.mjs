import { expect, firefox, test, webkit } from '@playwright/test';
import { writeFile } from 'node:fs/promises';

test.beforeEach(() => {
  if (process.env.WPTF_TEST_PRODUCT !== 'relayframe' ||
    !/^http:\/\/127\.0\.0\.1:[0-9]+$/.test(process.env.WPTF_TEST_URL ?? '') ||
    !/^wptf-test-[a-z0-9]{8}$/.test(process.env.WPTF_TEST_RUN_ID ?? '')) {
    throw new Error('Relayframe tests require the isolated stock ZIP verifier');
  }
});

async function login(page) {
  await page.goto('/wp-login.php');
  await page.locator('#loginform').evaluate((form, password) => {
    form.elements.namedItem('log').value = 'wptf-admin';
    form.elements.namedItem('pwd').value = password;
  }, process.env.WPTF_ADMIN_SECRET);
  await page.locator('#wp-submit').click();
  await expect(page).toHaveURL(/\/wp-admin\//);
}

async function checkColorPairs(page) {
  const ratios = await page.evaluate(() => {
    const light = color => {
      const [red, green, blue] = color.match(/[\d.]+/g).slice(0, 3).map(value => {
        const channel = Number(value) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    const contrast = (one, two) => {
      const values = [light(one), light(two)].sort((a, b) => b - a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    };
    const body = getComputedStyle(document.body);
    const button = getComputedStyle(document.querySelector('main .relayframe-lead .wp-block-button__link'));
    return { text: contrast(body.color, body.backgroundColor), button: contrast(button.color, button.backgroundColor) };
  });
  expect(ratios.text).toBeGreaterThanOrEqual(4.5);
  expect(ratios.button).toBeGreaterThanOrEqual(4.5);
}

const fixtures = [
  ['enterprise', '/', 'Keep complex launches on track.', 200],
  ['ai', '/ai/', 'Give AI work a clear review path.', 200],
  ['agency', '/agency/', 'Build the next version of your business.', 200],
  ['features', '/features/', 'Features', 200],
  ['pricing', '/pricing/', 'Pricing', 200],
  ['about', '/about/', 'About', 200],
  ['contact', '/contact/', 'Contact', 200],
  ['faq', '/faq/', 'FAQ', 200],
  ['journal', '/blog/', 'Journal', 200],
  ['post', '/launch-notes/', 'Launch notes for your pilot', 200],
  ['archive', '/category/updates/', 'Category: Updates', 200],
  ['search', '/?s=pilot', 'Search results', 200],
  ['missing', '/route-does-not-exist/', 'Page not found', 404],
];

for (const width of [390, 768, 1440]) {
  test(`routes, reading order and screenshots at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [name, path, heading, status] of fixtures) {
      const response = await page.goto(path);
      expect(response.status(), path).toBe(status);
      const main = page.getByRole('main');
      await expect(main.getByRole('heading', { level: 1, name: heading, exact: name !== 'search' })).toBeVisible();
      await expect(main.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width);
      if (['journal', 'archive', 'search'].includes(name)) {
        await expect(main).toContainText('Launch notes for your pilot');
      }
      if (['enterprise', 'ai', 'agency'].includes(name)) {
        await checkColorPairs(page);
        // Replacement keeps the stored pattern markup from the initial artifact.
        if (process.env.WPTF_TEST_UPGRADE !== '1') {
          const levels = await main.getByRole('heading').evaluateAll(headings =>
            headings.map(item => Number(item.tagName.slice(1))));
          expect(levels.slice(0, name === 'enterprise' ? 3 : 2), path)
            .toEqual(name === 'enterprise' ? [1, 2, 3] : [1, 2]);
          expect(levels.every((level, index) => index === 0 || level <= levels[index - 1] + 1), path).toBe(true);
          await expect(main.locator('.relayframe-lead').getByRole('link')).toHaveAttribute('href', '#talk-to-us');
          await expect(main.locator('#talk-to-us').getByRole('link', { name: 'Contact the team' }))
            .toHaveAttribute('href', /\/contact\/$/);
        }
      }
      if (process.env.WPTF_TEST_UPGRADE !== '1') {
        await expect(page.locator('.wp-block-button__link:not([href])')).toHaveCount(0);
      }
      if (!['archive', 'search', 'missing'].includes(name)) {
        await page.screenshot({ path: info.outputPath(`${name}-${width}.png`), fullPage: true });
      }
    }
    const secondArchivePage = await page.goto('/category/updates/page/2/');
    expect(secondArchivePage.status()).toBe(200);
    await expect(page.getByRole('main')).toContainText('Earlier archive entry');
    expect(errors).toEqual([]);
    await page.goto('/?s=unmatched-relayframe-fixture');
    await expect(page.getByRole('main')).toContainText('No posts matched');
  });
}

test('operates native mobile navigation and FAQ with the keyboard', async ({ page }, info) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto('/faq/');
  const opener = page.getByRole('banner').getByRole('button', { name: 'Open menu' });
  await opener.focus();
  await page.keyboard.press('Enter');
  const close = page.getByRole('button', { name: 'Close menu' });
  await expect(close).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(close).toBeHidden();
  await expect(opener).toBeFocused();
  const question = page.locator('summary').filter({ hasText: 'Can we start with one team?' });
  await question.focus();
  await expect(question).toBeFocused();
  await expect(question).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(question.locator('..')).toHaveAttribute('open', '');
  await expect(page.getByText('Start with a single workflow', { exact: false })).toBeVisible();
  await info.attach('relayframe-faq-accessibility-tree', {
    body: await page.getByRole('main').ariaSnapshot(),
    contentType: 'text/plain',
  });
  await page.keyboard.press('Enter');
  await expect(question.locator('..')).not.toHaveAttribute('open', '');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('measures the prototype budget on the approved mobile fixture routes', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 900 });
  const client = await page.context().newCDPSession(page);
  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: true });
  await client.send('Network.emulateNetworkConditions', {
    offline: false, latency: 60, downloadThroughput: 500_000, uploadThroughput: 125_000,
  });
  await client.send('Emulation.setCPUThrottlingRate', { rate: 2 });
  await page.addInitScript(() => {
    window.relayframeMetrics = { lcp: 0, cls: 0 };
    new PerformanceObserver(list => {
      for (const item of list.getEntries()) window.relayframeMetrics.lcp = item.startTime;
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(list => {
      for (const item of list.getEntries()) {
        if (!item.hadRecentInput) window.relayframeMetrics.cls += item.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
  const results = {};
  for (const route of ['/', '/ai/', '/agency/', '/pricing/', '/blog/']) {
    const samples = [];
    for (let repeat = 0; repeat < 3; repeat += 1) {
      await page.goto(route);
      await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
      await expect.poll(() => page.evaluate(() => window.relayframeMetrics.lcp)).toBeGreaterThan(0);
      const measured = await page.evaluate(() => {
        const resources = performance.getEntriesByType('resource');
        const theme = resources.filter(entry => new URL(entry.name).pathname.includes('/themes/relayframe-saas/'));
        return {
          ...window.relayframeMetrics,
          bytes: theme.reduce((total, entry) => total + entry.decodedBodySize, 0),
          scripts: theme.filter(entry => entry.initiatorType === 'script').map(entry => entry.name),
          remote: resources.filter(entry => new URL(entry.name).origin !== location.origin).map(entry => entry.name),
        };
      });
      expect(measured.bytes, route).toBeGreaterThan(0);
      expect(measured.bytes, route).toBeLessThanOrEqual(300 * 1024);
      expect(measured.scripts, route).toEqual([]);
      expect(measured.remote, route).toEqual([]);
      samples.push(measured);
    }
    expect(samples.map(sample => sample.lcp).sort((a, b) => a - b)[1], route).toBeLessThanOrEqual(2500);
    expect(samples.map(sample => sample.cls).sort((a, b) => a - b)[1], route).toBeLessThanOrEqual(0.1);
    results[route] = samples;
  }
  const evidence = info.outputPath('mobile-performance.json');
  await writeFile(evidence, JSON.stringify({
    viewport: [390, 900], latencyMs: 60, downloadBytesPerSecond: 500000,
    uploadBytesPerSecond: 125000, cpuRate: 2, results,
  }, null, 2) + '\n');
  await info.attach('relayframe-mobile-budget', { path: evidence, contentType: 'application/json' });
});

test('validates the catalog and inserts, edits, and reopens all three homepage recipes', async ({ page }) => {
  await login(page);
  for (const [title, initial, slug] of [
    ['Enterprise SaaS homepage', 'Keep complex launches on track.', 'enterprise'],
    ['AI startup homepage', 'Give AI work a clear review path.', 'ai'],
    ['Technology agency homepage', 'Build the next version of your business.', 'agency'],
  ]) {
    await page.goto('/wp-admin/post-new.php?post_type=page');
    const guide = page.getByRole('dialog', { name: 'Welcome to the editor' });
    const inserter = page.getByRole('button', { name: 'Block Inserter', exact: true });
    await expect(guide.or(inserter)).toBeVisible();
    if (await guide.isVisible()) await guide.getByRole('button', { name: 'Close' }).click();
    await inserter.click();
    await page.getByRole('tab', { name: 'Patterns', exact: true }).click();
    const patterns = page.getByRole('tabpanel', { name: 'Patterns' });
    await patterns.getByRole('searchbox').fill(title);
    await patterns.getByRole('option', { name: title, exact: true }).click();
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    const headings = canvas.locator('[data-type="core/heading"]');
    const changed = `Edited ${title}`;
    await headings.filter({ hasText: initial }).fill(changed);
    if (slug === 'enterprise') {
      const invalid = await page.evaluate(async () => {
        const { apiFetch, blocks } = window.wp;
        const all = await apiFetch({ path: '/wp/v2/block-patterns/patterns' });
        const valid = entries => entries.every(block => block.isValid && valid(block.innerBlocks));
        return all.filter(pattern => pattern.name.startsWith('relayframe-saas/'))
          .map(pattern => [pattern.name, valid(blocks.parse(pattern.content))])
          .filter(([, accepted]) => !accepted)
          .map(([name]) => name);
      });
      expect(invalid).toEqual([]);
    }
    const id = await page.evaluate(async ({ title, slug }) => {
      const editor = window.wp.data.dispatch('core/editor');
      editor.editPost({ title, slug: `saved-${slug}`, status: 'publish', template: 'landing' });
      await editor.savePost();
      const store = window.wp.data.select('core/editor');
      if (!store.didPostSaveRequestSucceed()) throw new Error('Native page save failed');
      return store.getCurrentPostId();
    }, { title, slug });
    await page.goto(`/wp-admin/post.php?post=${id}&action=edit`);
    await expect(headings.filter({ hasText: changed })).toBeVisible();
    await page.goto(`/saved-${slug}/`);
    await expect(page.getByRole('main').getByRole('heading', { level: 1, name: changed })).toBeVisible();
  }
});

test('all public patterns stay editable after saving a native draft', async ({ page }) => {
  await login(page);
  await page.goto('/wp-admin/post-new.php?post_type=page');
  await expect(page.frameLocator('iframe[name="editor-canvas"]').locator('body')).toBeVisible();
  const saved = await page.evaluate(async () => {
    const { apiFetch, blocks, data } = window.wp;
    const all = await apiFetch({ path: '/wp/v2/block-patterns/patterns' });
    const publicPatterns = all.filter(pattern => pattern.name.startsWith('relayframe-saas/') && !pattern.name.endsWith('/not-found'));
    const entries = publicPatterns.flatMap(pattern => blocks.parse(pattern.content));
    data.dispatch('core/block-editor').insertBlocks(entries);
    const editor = data.dispatch('core/editor');
    editor.editPost({ title: 'Relayframe catalog inspection', status: 'draft' });
    await editor.savePost();
    const store = data.select('core/editor');
    if (!store.didPostSaveRequestSucceed()) throw new Error('Catalog draft failed to save');
    return { id: store.getCurrentPostId(), patterns: publicPatterns.length, blocks: entries.length };
  });
  expect(saved.patterns).toBe(13);
  await page.goto(`/wp-admin/post.php?post=${saved.id}&action=edit`);
  await expect(page.frameLocator('iframe[name="editor-canvas"]').locator('[data-type="core/heading"]').first()).toBeVisible();
  const blocks = await page.evaluate(() => {
    const entries = window.wp.data.select('core/block-editor').getBlocks();
    const valid = items => items.every(item => item.isValid && valid(item.innerBlocks));
    return { count: entries.length, valid: valid(entries) };
  });
  expect(blocks).toEqual({ count: saved.blocks, valid: true });
});

test('native Global Styles variations save and render the expected palette', async ({ page }, info) => {
  await login(page);
  for (const [variation, rgb] of [
    ['Modern Dark', 'rgb(13, 20, 36)'],
    ['Alternative Brand', 'rgb(251, 247, 239)'],
  ]) {
    await page.goto('/wp-admin/site-editor.php?p=%2Fstyles');
    await page.getByRole('button', { name: 'Browse styles', exact: true }).waitFor();
    await page.evaluate(async () => {
      const { apiFetch } = window.wp;
      const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
      await apiFetch({ url: theme._links['wp:user-global-styles'][0].href, method: 'POST', data: { settings: {}, styles: {} } });
    });
    await page.reload();
    await page.getByRole('button', { name: 'Browse styles', exact: true }).click();
    await page.getByRole('button', { name: variation, exact: true }).click();
    await page.getByRole('button', { name: /Review 1 change/ }).click();
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Saved', exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Saved', exact: true })).toBeVisible();
    await page.goto('/wp-admin/site-editor.php?p=%2Fwp_template%2Frelayframe-saas%2F%2Flanding&canvas=edit');
    await expect(page.frameLocator('iframe[name="editor-canvas"]').locator('body')).toHaveCSS('background-color', rgb);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(variation === 'Modern Dark' ? '/ai/' : '/agency/');
    await expect(page.locator('body')).toHaveCSS('background-color', rgb);
    await expect(page.locator('body')).toHaveCSS('font-family', 'system-ui, sans-serif');
    await checkColorPairs(page);
    await page.screenshot({ path: info.outputPath(`${variation.replaceAll(' ', '-').toLowerCase()}-1440.png`), fullPage: true });
  }
});

test('Site Editor saves and reopens native header and footer parts', async ({ page }) => {
  await login(page);
  for (const slug of ['header', 'footer']) {
    const id = `relayframe-saas//${slug}`;
    const url = `/wp-admin/site-editor.php?p=${encodeURIComponent(`/wp_template_part/${id}`)}&canvas=edit`;
    const marker = `Relayframe editable ${slug}`;
    await page.goto(url);
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    await expect(canvas.locator('body')).toBeVisible();
    await page.evaluate(async ({ id, marker }) => {
      const { data } = window.wp;
      const core = data.dispatch('core');
      const record = await data.resolveSelect('core').getEntityRecord('postType', 'wp_template_part', id);
      const addition = `<!-- wp:paragraph --><p>${marker}</p><!-- /wp:paragraph -->`;
      core.editEntityRecord('postType', 'wp_template_part', id, { content: record.content.raw + '\n' + addition });
      await core.saveEditedEntityRecord('postType', 'wp_template_part', id, { throwOnError: true });
    }, { id, marker });
    await page.goto(url);
    await expect(canvas.getByText(marker)).toBeVisible();
  }
  await page.goto('/');
  await expect(page.getByRole('banner')).toContainText('Relayframe editable header');
  await expect(page.getByRole('contentinfo')).toContainText('Relayframe editable footer');
});

test('replacement artifact preserves saved upgrade content in the native editor and frontend', async ({ page }) => {
  const response = await page.goto('/retained/');
  if (process.env.WPTF_TEST_UPGRADE !== '1') {
    expect(response.status()).toBe(404);
    return;
  }
  expect(response.status()).toBe(200);
  await expect(page.getByText('Preserved preset-bearing copy')).toHaveClass(/has-accent-color/);
  await expect(page.getByRole('main')).toContainText('Saved Relayframe page marker');
  await expect(page.getByRole('banner')).toContainText('Saved Relayframe header marker');
  await expect(page.getByRole('contentinfo')).toContainText('Saved Relayframe footer marker');
  await expect(page.getByRole('banner').getByRole('link', { name: 'Saved features link' })).toHaveAttribute('href', /\/features\/$/);
  await login(page);
  await page.goto('/wp-admin/site-editor.php?p=%2Fwp_template%2Frelayframe-saas%2F%2Fpage&canvas=edit');
  await expect(page.frameLocator('iframe[name="editor-canvas"]').getByText('Saved Relayframe page marker')).toBeVisible();
});

if (process.env.WPTF_RELAYFRAME_CROSS_BROWSER === '1') {
  for (const [name, engine] of [['Firefox', firefox], ['WebKit', webkit]]) {
    test(`${name} representative responsive and native keyboard smoke`, async ({ baseURL }, info) => {
      const browser = await engine.launch({
        ...(name === 'WebKit' && process.env.WPTF_WEBKIT_EXECUTABLE ? { executablePath: process.env.WPTF_WEBKIT_EXECUTABLE } : {}),
      });
      try {
        const page = await browser.newPage({ baseURL });
        for (const width of [390, 768, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          for (const route of ['/', '/ai/', '/agency/', '/pricing/']) {
            const response = await page.goto(route);
            expect(response.status()).toBe(200);
            await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveCount(1);
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
          }
        }
        await page.setViewportSize({ width: 390, height: 900 });
        await page.goto('/faq/');
        const menu = page.getByRole('banner').getByRole('button', { name: 'Open menu' });
        await menu.focus();
        await page.keyboard.press('Enter');
        await expect(page.getByRole('button', { name: 'Close menu' })).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.getByRole('button', { name: 'Close menu' })).toBeHidden();
        await page.screenshot({ path: info.outputPath(`${name.toLowerCase()}-faq-390.png`) });
      } finally {
        await browser.close();
      }
    });
  }
}
