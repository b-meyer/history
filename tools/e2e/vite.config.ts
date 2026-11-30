import { defineConfig } from 'vite-plus';

export default defineConfig({
  run: {
    tasks: {
      typecheck: {
        command: 'tsc -p tsconfig.json',
      },
      // Reads the preview server or E2E_BASE_URL, which are outside the task's inputs.
      e2e: {
        command: 'playwright test',
        cache: false,
      },
    },
  },
});
