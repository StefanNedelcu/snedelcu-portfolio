import { defineConfig } from '@playwright/test';

/** Browser tests against the built site in dist/: run `npm run build` first. */
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: true,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4300',
    // The installed Google Chrome, which GitHub's Ubuntu runners also have: no browser download.
    channel: 'chrome',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node e2e/serve.mjs',
    url: 'http://localhost:4300/',
    reuseExistingServer: true,
  },
});
