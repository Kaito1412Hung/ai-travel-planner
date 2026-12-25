import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { AdminSeeder } from '../src/admin/admin.seeder.js';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

const password = 'matkhau-thu-1';

describe('Phân quyền, đăng xuất mọi thiết bị, chặn dò mật khẩu', () => {
  let app: INestApplication;
  let db: DatabaseService;

  // Mỗi bài dựng lại backend để số lần sai đếm từ 0
  beforeEach(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
  });
  afterEach(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  const cookieOf = (res: request.Response) =>
    ((res.headers['set-cookie'] as unknown as string[] | undefined)?.[0] ?? '').split(';')[0]!;
  const register = async (email: string) =>
    cookieOf(
      await request(app.getHttpServer()).post('/api/auth/register').send({ name: 'Người Thử', email, password }),
    );
  const login = (email: string, pass: string, ip = '203.0.113.1') =>
    request(app.getHttpServer()).post('/api/auth/login').set('X-Forwarded-For', ip).send({ email, password: pass });
  const get = (path: string, cookie = '') => request(app.getHttpServer()).get(path).set('Cookie', cookie);

  describe('API chỉ cho admin', () => {
    test('chưa đăng nhập → 401, người thường → 403, admin → 200', async () => {
      const cookie = await register('a@test.local');
      expect((await get('/api/admin/users')).status).toBe(401);

      const denied = await get('/api/admin/users', cookie);
      expect(denied.status).toBe(403);
      expect(denied.body.message).toBe('Bạn không có quyền làm việc này');

      await db.query(`UPDATE users SET role = 'admin'`);
      const allowed = await get('/api/admin/users', cookie); // vé cũ, quyền mới có hiệu lực ngay
      expect(allowed.status).toBe(200);
      expect(allowed.body.users).toHaveLength(1);
      expect(JSON.stringify(allowed.body)).not.toMatch(/password|tokenVersion|\$2/i);
    });

    test('bị gỡ quyền admin → bị chặn ngay', async () => {
      const cookie = await register('a@test.local');
      await db.query(`UPDATE users SET role = 'admin'`);
      await db.query(`UPDATE users SET role = 'user'`);
      expect((await get('/api/admin/users', cookie)).status).toBe(403);
    });
  });

  describe('Cho và gỡ quyền admin', () => {
    const setRole = (id: number | string, role: unknown, cookie = '') =>
      request(app.getHttpServer()).patch(`/api/admin/users/${id}/role`).set('Cookie', cookie).send({ role });
    const idOf = async (cookie: string): Promise<number> => (await get('/api/auth/me', cookie)).body.user.id;
    /** Một admin và một người thường */
    const setup = async () => {
      const admin = await register('admin@test.local');
      await db.query(`UPDATE users SET role = 'admin'`);
      const member = await register('b@test.local');
      return { admin, member, adminId: await idOf(admin), memberId: await idOf(member) };
    };

    test('admin cho quyền → người kia vào được ngay, gỡ quyền → bị chặn ngay', async () => {
      const { admin, member, memberId } = await setup();
      const given = await setRole(memberId, 'admin', admin);
      expect(given.status).toBe(200);
      expect(given.body.user).toMatchObject({ id: memberId, role: 'admin' });
      expect(JSON.stringify(given.body)).not.toMatch(/password|tokenVersion|\$2/i);
      expect((await get('/api/admin/users', member)).status).toBe(200);

      expect((await setRole(memberId, 'user', admin)).status).toBe(200);
      expect((await get('/api/admin/users', member)).status).toBe(403);
    });

    test('người thường tự cho mình quyền admin → 403, khách → 401', async () => {
      const { member, memberId } = await setup();
      expect((await setRole(memberId, 'admin', member)).status).toBe(403);
      expect((await setRole(memberId, 'admin')).status).toBe(401);
      expect((await get('/api/auth/me', member)).body.user.role).toBe('user');
    });

    test('admin tự gỡ quyền của mình → 400, vẫn là admin', async () => {
      const { admin, adminId } = await setup();
      const res = await setRole(adminId, 'user', admin);
      expect(res.status).toBe(400);
      expect(res.body.message).toBe('Bạn không tự đổi quyền của mình được');
      expect((await get('/api/admin/users', admin)).status).toBe(200);
    });

    test('vai trò lạ, mã sai → 400, tài khoản không có → 404', async () => {
      const { admin, memberId } = await setup();
      expect((await setRole(memberId, 'sep', admin)).status).toBe(400);
      expect((await setRole('abc', 'admin', admin)).status).toBe(400);
      expect((await setRole('99999999999', 'admin', admin)).status).toBe(400);
      expect((await setRole(2_000_000_000, 'admin', admin)).status).toBe(404);
    });
  });

  describe('Tạo admin từ .env', () => {
    const roles = async () => (await db.query('SELECT email, role FROM users ORDER BY id')).rows;

    test('chưa có → tạo, đăng nhập vào được trang quản lý; bật lại backend → không tạo thêm', async () => {
      await app.get(AdminSeeder).createAdmin('sep@test.local', password);
      await app.get(AdminSeeder).createAdmin('sep@test.local', 'mat-khau-khac');
      expect(await roles()).toEqual([{ email: 'sep@test.local', role: 'admin' }]);

      const cookie = cookieOf(await login('sep@test.local', password));
      expect((await get('/api/admin/users', cookie)).status).toBe(200);
    });

    test('người lạ đăng ký trước bằng email đó → không được lên admin', async () => {
      await register('sep@test.local');
      await app.get(AdminSeeder).createAdmin('sep@test.local', 'mat-khau-khac');
      expect(await roles()).toEqual([{ email: 'sep@test.local', role: 'user' }]);
    });
  });

  describe('Đăng xuất mọi thiết bị', () => {
    test('mọi vé của mình hết dùng được, người khác không bị ảnh hưởng', async () => {
      const phone = await register('a@test.local');
      const laptop = cookieOf(await login('a@test.local', password));
      const other = await register('b@test.local');

      const res = await request(app.getHttpServer()).post('/api/auth/logout-all').set('Cookie', phone);
      expect(res.status).toBe(200);
      expect((await get('/api/auth/me', phone)).status).toBe(401);
      expect((await get('/api/auth/me', laptop)).status).toBe(401);
      expect((await get('/api/auth/me', other)).status).toBe(200);

      const again = cookieOf(await login('a@test.local', password));
      expect((await get('/api/auth/me', again)).status).toBe(200);
    });

    test('chưa đăng nhập → 401', async () => {
      expect((await request(app.getHttpServer()).post('/api/auth/logout-all')).status).toBe(401);
    });
  });

  describe('Chặn dò mật khẩu', () => {
    const wrongTimes = async (times: number, email: string, ip?: string) => {
      for (let i = 0; i < times; i++) expect((await login(email, 'sai', ip)).status).toBe(401);
    };

    test('sai 5 lần → lần 6 bị chặn, kể cả nhập đúng', async () => {
      await register('a@test.local');
      await wrongTimes(5, 'a@test.local');
      const res = await login('a@test.local', password);
      expect(res.status).toBe(429);
      expect(res.body.message).toBe('Bạn thử sai quá nhiều lần, vui lòng đợi 15 phút rồi thử lại');
    });

    test('khách tự khai IP khác nhau mỗi lần → vẫn bị chặn sau 5 lần', async () => {
      const statuses: number[] = [];
      for (let i = 0; i < 6; i++) statuses.push((await login('a@test.local', 'sai', `9.9.9.${i}`)).status);
      expect(statuses).toEqual([401, 401, 401, 401, 401, 429]);
    });

    test('máy khác vẫn đăng nhập được khi người lạ nhập sai 5 lần', async () => {
      // Giả lập nhiều máy: chỉ trong bài này mới tin IP tự khai
      (app as NestExpressApplication).set('trust proxy', true);
      await register('a@test.local');
      await wrongTimes(5, 'a@test.local', '203.0.113.9');
      expect((await login('a@test.local', password, '203.0.113.1')).status).toBe(200);
    });

    test('đăng nhập đúng → đếm lại từ đầu', async () => {
      await register('a@test.local');
      await wrongTimes(4, 'a@test.local');
      expect((await login('a@test.local', password)).status).toBe(200);
      await wrongTimes(4, 'a@test.local');
      expect((await login('a@test.local', password)).status).toBe(200);
    });

    test('gửi 12 yêu cầu cùng lúc → chỉ 5 cái được thử', async () => {
      const results = await Promise.all(Array.from({ length: 12 }, () => login('a@test.local', 'sai')));
      expect(results.filter((res) => res.status === 401)).toHaveLength(5);
      expect(results.filter((res) => res.status === 429)).toHaveLength(7);
    });
  });
});
