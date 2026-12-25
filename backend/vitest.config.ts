import { defineConfig } from 'vitest/config';

/** Test dùng database riêng, không đụng dữ liệu đang dùng */
const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgresql://travel:travel_dev@localhost:5433/travel_planner_test';

export default defineConfig({
  test: {
    globals: true,
    include: ['test/**/*.spec.ts'],
    // ADMIN_* để trống: .env trên máy có khai báo admin thì cũng không lẫn vào dữ liệu test
    env: { NODE_ENV: 'test', DATABASE_URL: TEST_DATABASE_URL, ADMIN_EMAIL: '', ADMIN_PASSWORD: '' },
    testTimeout: 20_000, // băm mật khẩu cố ý chậm, máy đang bận thì 5 giây mặc định không đủ
    globalSetup: ['test/global-setup.ts'],
    fileParallelism: false, // các file test dùng chung 1 database nên chạy lần lượt
  },
});
