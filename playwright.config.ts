import { defineConfig, devices } from '@playwright/test';

const demoPort = 3211;
const modelPort = 3212;
const fakeApiPort = 3213;

/**
 * Two copies of the production build: one without an API key (demo mode) and
 * one that talks to a local stand-in for the Claude API. Both override
 * ANTHROPIC_* variables, so tests never use a real key from .env.local.
 */
const fakeApi = `http://127.0.0.1:${fakeApiPort}`;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: { locale: 'pl-PL', trace: 'retain-on-failure' },
  projects: [
    {
      name: 'desktop',
      testIgnore: /assistant-model/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: `http://localhost:${demoPort}`,
      },
    },
    {
      name: 'mobile',
      testMatch: /(navigation|consultation)\.spec/,
      use: {
        ...devices['Pixel 7'],
        baseURL: `http://localhost:${demoPort}`,
      },
    },
    {
      name: 'model',
      testMatch: /assistant-model/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: `http://localhost:${modelPort}`,
      },
    },
  ],
  webServer: [
    {
      command: `node tests/fake-claude-api.mjs ${fakeApiPort}`,
      url: `${fakeApi}/requests`,
    },
    {
      command: `node node_modules/next/dist/bin/next start -p ${demoPort}`,
      url: `http://localhost:${demoPort}`,
      env: { ANTHROPIC_API_KEY: '', ANTHROPIC_BASE_URL: fakeApi },
    },
    {
      command: `node node_modules/next/dist/bin/next start -p ${modelPort}`,
      url: `http://localhost:${modelPort}`,
      env: {
        ANTHROPIC_API_KEY: 'test-key',
        ANTHROPIC_BASE_URL: fakeApi,
        ANTHROPIC_MODEL: '',
        ASSISTANT_DAILY_LIMIT: '50',
      },
    },
  ],
});
