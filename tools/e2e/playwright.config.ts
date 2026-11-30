import { defineConfig, devices } from '@playwright/test';

// E2E_BASE_URL points the run at a deployed site. Without it, the run serves the last
// `vp run build` with the site's `vp preview`, on a fixed port (vite-plus picks one per project otherwise).
const PREVIEW = 'http://localhost:4173';
const baseURL = process.env['E2E_BASE_URL'] ?? PREVIEW;

export default defineConfig({
  testDir: 'src',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  // Software GL is CPU-bound: more workers than this starve each other and time out.
  workers: 4,
  timeout: 60_000,
  reporter: [['list']],
  use: {
    baseURL,
    viewport: { width: 1600, height: 900 },
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1600, height: 900 },
        // The full Chromium build, not the headless shell, with a software GL so deck.gl draws.
        channel: 'chromium',
        launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
      },
    },
  ],
  ...(process.env['E2E_BASE_URL'] === undefined
    ? {
        webServer: {
          command: 'vp preview --port 4173 --strictPort',
          cwd: '../../apps/site',
          url: PREVIEW,
          reuseExistingServer: true,
        },
      }
    : {}),
});
