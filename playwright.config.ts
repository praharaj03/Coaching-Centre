import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 45_000,
  use: { baseURL: 'http://127.0.0.1:3100', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run dev -- --hostname 127.0.0.1 --port 3100',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      AUTH_SECRET: 'browser-test-only-signing-secret-at-least-32-characters',
      ADMIN_EMAIL: 'admin@example.test', ADMIN_PASSWORD: 'browser-admin-password-123',
      TEACHER_EMAIL: 'teacher@example.test', TEACHER_PASSWORD: 'browser-teacher-password-123',
      MONGODB_URI: '', MONGO_URI: '', SMTP_HOST: '',
      APP_ORIGIN: '',
      NEXT_DIST_DIR: '.next-test',
    },
  },
});
