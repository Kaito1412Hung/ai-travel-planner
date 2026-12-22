import { Injectable, Logger, type OnModuleDestroy } from '@nestjs/common';
import { Pool, type QueryResultRow } from 'pg';
import { env } from '../config/env.js';

/** Kết nối PostgreSQL dùng chung. Service nào cần database thì khai báo DatabaseService trong constructor */
@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private readonly pool = new Pool({ connectionString: env.DATABASE_URL, connectionTimeoutMillis: 5000 });

  constructor() {
    // Kết nối đang rảnh bị đứt (VD tắt Docker): ghi lại, không để cả server sập
    this.pool.on('error', (err) => this.logger.error(`Mất kết nối database: ${err.message}`));
  }

  /** Chạy câu SQL. Giá trị luôn truyền qua params ($1, $2...), không ghép vào chuỗi → chống SQL injection */
  query<T extends QueryResultRow>(sql: string, params: unknown[] = []) {
    return this.pool.query<T>(sql, params);
  }

  /** Database có trả lời không */
  async isConnected() {
    try {
      await this.pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  /** NestJS gọi khi tắt server */
  async onModuleDestroy() {
    await this.pool.end();
  }
}
