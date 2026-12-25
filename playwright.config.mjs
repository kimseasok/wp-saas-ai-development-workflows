import { defineConfig } from '@playwright/test';

const runId = /^wptf-test-[a-z0-9]{8}$/.test(process.env.WPTF_TEST_RUN_ID ?? '')
  ? process.env.WPTF_TEST_RUN_ID : 'unconfigured';
const evidence = `artifacts/phase-01-remediation/playwright-${runId}`;

export default defineConfig({
  testDir: 'tests/acceptance',
  testIgnore: process.env.WPTF_TEST_PRODUCT === 'relayframe' ? '**/starter.spec.mjs' : '**/relayframe.spec.mjs',
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  outputDir: `${evidence}/output`,
  reporter: [['list'], ['junit', { outputFile: `${evidence}/results.xml` }]],
  use: {
    baseURL: process.env.WPTF_TEST_URL,
    screenshot: 'only-on-failure',
    ...(process.env.WPTF_BROWSER_CHANNEL ? { channel: process.env.WPTF_BROWSER_CHANNEL } : {}),
  },
});
