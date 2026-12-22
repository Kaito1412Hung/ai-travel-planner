import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

describe('GET /api/health', () => {
  let app: INestApplication;

  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => app.close());
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('server và database sống → 200', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', database: 'connected' });
  });

  test('mất database → 503 kèm thông báo tiếng Việt', async () => {
    vi.spyOn(app.get(DatabaseService), 'isConnected').mockResolvedValue(false);
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body.message).toBe('Không kết nối được database');
  });

  test('đường dẫn không có → 404', async () => {
    const res = await request(app.getHttpServer()).get('/api/khong-co');
    expect(res.status).toBe(404);
  });
});
