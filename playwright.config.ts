import { defineConfig, devices } from '@playwright/test';

/* The tests look at the finished build in dist/. "pnpm test" builds it first. */
const PORT = 4321 + 80;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: `http://localhost:${PORT}`, locale: 'en-US', trace: 'retain-on-failure' },
  webServer: { command: `node tests/serve.mjs ${PORT}`, url: `http://localhost:${PORT}`, reuseExistingServer: false },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 700 } } },
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 375, height: 812 } } },
  ],
});
