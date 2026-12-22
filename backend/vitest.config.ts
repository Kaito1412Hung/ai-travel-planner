import { defineConfig } from 'vitest/config';

/** Test dùng database riêng, không đụng dữ liệu đang dùng */
const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgresql://travel:travel_dev@localhost:5433/travel_planner_test';

export default defineConfig({
  test: {
    globals: true,
    include: ['test/**/*.spec.ts'],
    env: { NODE_ENV: 'test', DATABASE_URL: TEST_DATABASE_URL },
    globalSetup: ['test/global-setup.ts'],
    fileParallelism: false, // các file test dùng chung 1 database nên chạy lần lượt
  },
});
