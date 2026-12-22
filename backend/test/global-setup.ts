import { Client } from 'pg';
import type { TestProject } from 'vitest/node';
import { migrate } from '../src/database/migrate.js';

/** Trước khi test: xoá rồi tạo lại database test, sau đó chạy migration */
export default async function setup(project: TestProject) {
  const testUrl = new URL(project.config.env.DATABASE_URL ?? '');
  const dbName = testUrl.pathname.slice(1);
  if (!/^\w+_test$/.test(dbName)) throw new Error(`Database test phải có tên kết thúc bằng _test, đang là "${dbName}"`);

  const adminUrl = new URL(testUrl);
  adminUrl.pathname = '/postgres';
  const admin = new Client({ connectionString: adminUrl.toString() });
  await admin.connect();
  try {
    await admin.query(`DROP DATABASE IF EXISTS ${dbName} WITH (FORCE)`);
    await admin.query(`CREATE DATABASE ${dbName}`);
  } finally {
    await admin.end();
  }
  await migrate(testUrl.toString());
}
