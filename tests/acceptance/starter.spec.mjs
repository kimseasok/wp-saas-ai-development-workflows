import { expect, test } from '@playwright/test';

test.beforeEach(() => {
  if (!/^http:\/\/127\.0\.0\.1:[0-9]+$/.test(process.env.WPTF_TEST_URL ?? '') ||
      !/^wptf-test-[a-z0-9]{8}$/.test(process.env.WPTF_TEST_RUN_ID ?? '') ||
      !/^[a-f0-9]{48}$/.test(process.env.WPTF_ADMIN_SECRET ?? '')) {
    throw new Error('Run this suite through the disposable site wrapper.');
  }
});

async function logInToFixture(page) {
  await page.goto('/wp-login.php');
  // The stock login page can refocus its username field after loading.
  await page.locator('#loginform').evaluate((form, password) => {
    form.elements.namedItem('log').value = 'wptf-admin';
    form.elements.namedItem('pwd').value = password;
  }, process.env.WPTF_ADMIN_SECRET);
  await page.locator('#wp-submit').click();
  await expect(page).toHaveURL(/\/wp-admin\//);
}

const routes = [
  ['/', 'Starter home', 200],
  ['/wptf-about/', 'Starter about', 200],
  ['/wptf-contact/', 'Starter contact', 200],
  ['/wptf-blog/', 'Starter post one', 200],
  ['/wptf-post-one/', 'Starter post one', 200],
  ['/category/wptf-news/', 'Starter post one', 200],
  ['/?s=sample', 'Starter post one', 200],
  ['/wptf-missing-route/', 'Page not found', 404],
];

for (const [route, text, status] of routes) {
  test(`renders ${route} on desktop and mobile`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(route);
      expect(response.status()).toBe(status);
      await expect(page.getByRole('main')).toContainText(text);
      await expect(page.getByRole('banner')).toBeVisible();
      await expect(page.getByRole('contentinfo')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if (route === '/') {
        const destination = testInfo.outputPath(`home-${width}.png`);
        await page.screenshot({ path: destination });
        await testInfo.attach(`Homepage at ${width}px`, { path: destination, contentType: 'image/png' });
        await page.keyboard.press('Tab');
        const skip = page.getByRole('link', { name: 'Skip to content' });
        await expect(skip).toBeFocused();
        await expect(skip).toBeInViewport();
      }
    }
    expect(errors).toEqual([]);
  });
}

test('opens the native editor and persists a Global Styles change', async ({ page }) => {
  const errors = [];
  const watchScriptErrors = (target, label) => {
    target.on('pageerror', error => errors.push(`${label}: ${error.stack ?? error.message}`));
  };
  watchScriptErrors(page, 'initial editor');
  await logInToFixture(page);
  await page.goto('/wp-admin/site-editor.php?p=%2Fwp_template%2Fstarter%2F%2Fpage&canvas=edit');
  const canvas = page.frameLocator('iframe[name="editor-canvas"]');
  await expect(canvas.locator('main')).toBeVisible({ timeout: 30_000 });
  await expect(canvas.locator('[data-type="core/post-content"]')).toBeVisible();

  const color = '#e4efe8';
  await page.evaluate(async value => {
    const { apiFetch } = window.wp;
    const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
    const url = theme?._links?.['wp:user-global-styles']?.[0]?.href;
    if (!url || new URL(url).origin !== location.origin) throw new Error('No editable local Global Styles record');
    const data = await apiFetch({ url });
    await apiFetch({ url, method: 'POST', data: {
      settings: data.settings,
      styles: { ...data.styles, color: { ...data.styles?.color, background: value } },
    } });
  }, color);
  const reopened = await page.context().newPage();
  watchScriptErrors(reopened, 'reopened editor');
  await reopened.goto(page.url());
  const reopenedCanvas = reopened.frameLocator('iframe[name="editor-canvas"]');
  await expect(reopenedCanvas.locator('main')).toBeVisible({ timeout: 30_000 });
  await expect.poll(() => reopenedCanvas.locator('html').evaluate(html => html.ownerDocument.readyState)).toBe('complete');
  await expect.poll(() => reopened.evaluate(async () => {
    const { apiFetch } = window.wp;
    const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
    const url = theme._links['wp:user-global-styles'][0].href;
    return (await apiFetch({ url })).styles.color.background;
  })).toBe(color);
  const frontend = await page.context().newPage();
  watchScriptErrors(frontend, 'frontend');
  await frontend.goto('/');
  await expect(frontend.locator('body')).toHaveCSS('background-color', 'rgb(228, 239, 232)');
  expect(errors).toEqual([]);
});

test('publishes a native starter pattern and reopens its edited heading', async ({ page }) => {
  await logInToFixture(page);
  await page.goto('/wp-admin/post-new.php?post_type=page');
  await expect.poll(() => page.evaluate(() => {
    const { blocks, data } = window.wp ?? {};
    return Boolean(data?.select('core/block-editor')?.getSettings() &&
      blocks?.getBlockType('core/group') && blocks.getBlockType('core/heading') &&
      blocks.getBlockType('core/paragraph'));
  })).toBe(true);
  const heading = 'Remediation pattern heading';
  const content = await page.evaluate(async value => {
    const { apiFetch, blocks, data } = window.wp;
    const patterns = await apiFetch({ path: '/wp/v2/block-patterns/patterns' });
    const pattern = patterns.find(candidate => candidate.name === 'starter/hero');
    if (!pattern) throw new Error('Starter hero is absent from the native pattern registry');
    const parsed = blocks.parse(pattern.content);
    const [hero] = parsed;
    const heading = hero?.innerBlocks.find(block => block.name === 'core/heading');
    if (!heading || !hero.isValid || !heading.isValid) throw new Error('The pattern is not editable native markup');
    const editor = data.dispatch('core/block-editor');
    editor.insertBlocks(parsed);
    editor.updateBlockAttributes(heading.clientId, { content: value });
    return blocks.serialize(data.select('core/block-editor').getBlocks());
  }, heading);
  expect(content).toContain(heading);
  const inFrame = page.frameLocator('iframe[name="editor-canvas"]').locator('[data-type="core/heading"]').filter({ hasText: heading });
  await expect(inFrame).toBeVisible();

  const postId = await page.evaluate(async () => {
    const { dispatch, select } = window.wp.data;
    const editor = dispatch('core/editor');
    editor.editPost({ title: 'Starter pattern fixture', slug: 'starter-pattern-fixture', status: 'publish' });
    await editor.savePost();
    const saved = select('core/editor');
    if (!saved.didPostSaveRequestSucceed() || saved.getCurrentPost().status !== 'publish') {
      throw new Error('Native pattern publish did not complete');
    }
    return saved.getCurrentPostId();
  });

  await page.goto(`/wp-admin/post.php?post=${postId}&action=edit`);
  await expect(inFrame).toBeVisible();
  const response = await page.goto('/starter-pattern-fixture/');
  expect(response.status()).toBe(200);
  await expect(page.getByRole('main').getByRole('heading', { name: heading, exact: true })).toBeVisible();
});

test('applies and persists the native Warm style variation', async ({ page }) => {
  await logInToFixture(page);
  await page.goto('/wp-admin/site-editor.php?p=%2Fstyles');
  await page.getByRole('button', { name: 'Browse styles', exact: true }).waitFor();
  await page.evaluate(async () => {
    const { apiFetch } = window.wp;
    const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
    const url = theme._links['wp:user-global-styles'][0].href;
    await apiFetch({ url, method: 'POST', data: { settings: {}, styles: {} } });
    const fresh = await apiFetch({ url });
    if (Object.keys(fresh.settings ?? {}).length || Object.keys(fresh.styles ?? {}).length) {
      throw new Error('Expected fresh Global Styles before selecting the variation');
    }
  });
  await page.reload();
  await page.getByRole('button', { name: 'Browse styles', exact: true }).click();
  await page.getByRole('button', { name: 'Warm', exact: true }).click();
  await page.getByRole('button', { name: /Review 1 change/ }).click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect.poll(() => page.evaluate(async () => {
    const { apiFetch } = window.wp;
    const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
    const url = theme._links['wp:user-global-styles'][0].href;
    const data = await apiFetch({ url });
    const palette = data.settings?.color?.palette;
    const presets = Array.isArray(palette) ? palette : Object.values(palette ?? {}).flat();
    return presets.find(entry => entry.slug === 'surface')?.color;
  })).toBe('#fcf2df');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Saved', exact: true })).toBeVisible();
  await page.goto('/wp-admin/site-editor.php?p=%2Fwp_template%2Fstarter%2F%2Fpage&canvas=edit');
  const canvas = page.frameLocator('iframe[name="editor-canvas"]');
  const frontend = await page.context().newPage();
  await frontend.goto('/');
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await frontend.setViewportSize({ width, height: 900 });
    for (const surface of [canvas, frontend]) {
      const body = surface.locator('body');
      await expect(body).toHaveCSS('background-color', 'rgb(252, 242, 223)');
      await expect(body).toHaveCSS('--wp--style--global--content-size', '42rem');
      await expect(body).toHaveCSS('font-family', 'system-ui, sans-serif');
      await expect.poll(() => surface.locator('main').evaluate(main => {
        const { width: renderedWidth } = main.getBoundingClientRect();
        return renderedWidth > 0 && renderedWidth <= main.ownerDocument.documentElement.clientWidth;
      })).toBe(true);
    }
  }
});

test('discovers and inserts the shared Introduction from the native inserter', async ({ page }) => {
  await logInToFixture(page);
  await page.goto('/wp-admin/post-new.php?post_type=page');
  const guide = page.getByRole('dialog', { name: 'Welcome to the editor' });
  const inserter = page.getByRole('button', { name: 'Block Inserter', exact: true });
  await expect(guide.or(inserter)).toBeVisible();
  if (await guide.isVisible()) await guide.getByRole('button', { name: 'Close' }).click();
  await inserter.click();
  await page.getByRole('tab', { name: 'Patterns', exact: true }).click();
  const patterns = page.getByRole('tabpanel', { name: 'Patterns' });
  const search = patterns.getByRole('searchbox', { name: 'Search', exact: true });
  const intro = patterns.getByRole('option', { name: 'Introduction', exact: true });
  if (process.env.WPTF_EXPECT_INTRO === '0') {
    await search.fill('Hero');
    const hero = patterns.getByRole('option', { name: 'Hero', exact: true });
    await expect(hero).toBeVisible();
    await search.fill('Introduction');
    await expect(hero).toHaveCount(0);
    await expect(intro).toHaveCount(0);
    return;
  }
  await search.fill('Introduction');
  await intro.click();
  const canvas = page.frameLocator('iframe[name="editor-canvas"]');
  const editorHeadings = canvas.locator('[data-type="core/heading"]');
  const introHeading = editorHeadings.filter({ hasText: /^Introduction$/ });
  await expect(introHeading).toBeVisible();
  const editedIntro = 'Introduction for the fixture';
  await introHeading.fill(editedIntro);
  const postId = await page.evaluate(async () => {
    const { apiFetch, blocks, data } = window.wp;
    const [theme] = await apiFetch({ path: '/wp/v2/themes?status=active' });
    const url = theme._links['wp:user-global-styles'][0].href;
    await apiFetch({ url, method: 'POST', data: { settings: {}, styles: {} } });
    const registered = await apiFetch({ path: '/wp/v2/block-patterns/patterns' });
    for (const slug of ['call-to-action', 'hero']) {
      const pattern = registered.find(entry => entry.name === `starter/${slug}`);
      if (!pattern) throw new Error(`Missing registration: ${slug}`);
      const [section] = blocks.parse(pattern.content);
      if (!section?.isValid || !section.innerBlocks.every(block => block.isValid)) {
        throw new Error(`Invalid native markup: ${slug}`);
      }
      data.dispatch('core/block-editor').insertBlocks([section]);
    }
    const editor = data.dispatch('core/editor');
    editor.editPost({ title: 'Shared library fixture', slug: 'shared-library-fixture', status: 'publish' });
    await editor.savePost();
    const saved = data.select('core/editor');
    if (!saved.didPostSaveRequestSucceed()) throw new Error('Pattern save failed');
    return saved.getCurrentPostId();
  });
  const headings = [editedIntro, 'Ready to start?', 'Build your next page'];
  await page.goto(`/wp-admin/post.php?post=${postId}&action=edit`);
  for (const name of headings) await expect(editorHeadings.filter({ hasText: name })).toBeVisible();
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/shared-library-fixture/');
    const body = page.locator('body');
    await expect(body).toHaveCSS('font-family', 'system-ui, sans-serif');
    if (process.env.WPTF_EXPECT_SURFACE) {
      await expect(body).toHaveCSS('background-color', process.env.WPTF_EXPECT_SURFACE);
    }
    for (const name of headings) {
      const heading = page.getByRole('main').getByRole('heading', { name, exact: true });
      await expect(heading).toBeVisible();
      await expect(heading).toHaveJSProperty('tagName', 'H2');
      const colors = await heading.evaluate(element => {
        let background = element;
        while (getComputedStyle(background).backgroundColor === 'rgba(0, 0, 0, 0)' && background.parentElement) {
          background = background.parentElement;
        }
        return [getComputedStyle(element).color, getComputedStyle(background).backgroundColor];
      });
      const levels = colors.map(color => {
        expect(color).toMatch(/^rgb\(\d+, \d+, \d+\)$/);
        const [red, green, blue] = color.match(/\d+/g).map(value => {
          const channel = Number(value) / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      });
      expect((Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05)).toBeGreaterThanOrEqual(4.5);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('saves and reopens template and template part changes in Site Editor', async ({ page }) => {
  await logInToFixture(page);
  for (const [kind, slug, marker] of [
    ['wp_template', 'page', 'Saved starter page template'],
    ['wp_template_part', 'header', 'Saved starter header part'],
  ]) {
    const id = `starter//${slug}`;
    const editorUrl = `/wp-admin/site-editor.php?p=${encodeURIComponent(`/${kind}/${id}`)}&canvas=edit`;
    await page.goto(editorUrl);
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    await expect(canvas.locator('body')).toBeVisible();
    await expect.poll(() => page.evaluate(() => Boolean(window.wp?.blocks?.getBlockType('core/paragraph')))).toBe(true);
    await page.evaluate(async ({ kind, id, marker }) => {
      const { blocks, data } = window.wp;
      const record = await data.resolveSelect('core').getEntityRecord('postType', kind, id);
      if (!record) throw new Error(`Missing editor entity ${id}`);
      const original = record.content.raw;
      const addition = blocks.serialize([blocks.createBlock('core/paragraph', { content: marker })]);
      const content = kind === 'wp_template' ? original.replace('</main>', `${addition}\n</main>`) : `${original}\n${addition}`;
      if (!content.includes(marker)) throw new Error(`Could not add fixture to ${id}`);
      const core = data.dispatch('core');
      core.editEntityRecord('postType', kind, id, { content });
      await core.saveEditedEntityRecord('postType', kind, id, { throwOnError: true });
    }, { kind, id, marker });
    await page.goto(editorUrl);
    await expect(canvas.getByText(marker, { exact: true })).toBeVisible();
  }
  await page.goto('/wptf-about/');
  await expect(page.getByRole('main').getByText('Saved starter page template', { exact: true })).toBeVisible();
  await expect(page.getByRole('banner').getByText('Saved starter header part', { exact: true })).toBeVisible();
});
