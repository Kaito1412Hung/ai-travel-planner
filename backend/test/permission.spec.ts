import type { INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { AdminSeeder } from '../src/admin/admin.seeder.js';
import { env } from '../src/config/env.js';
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

  describe('Sửa và khoá tài khoản', () => {
    const setRole = (id: number | string, role: unknown, cookie = '') =>
      request(app.getHttpServer())
        .patch(`/api/admin/users/${id}`)
        .set('Cookie', cookie)
        .send({ name: 'Tên Mới', role });
    const update = (id: number, data: object, cookie = '') =>
      request(app.getHttpServer()).patch(`/api/admin/users/${id}`).set('Cookie', cookie).send(data);
    const setLocked = (id: number, locked: unknown, cookie = '') => update(id, { locked }, cookie);
    const idOf = async (cookie: string): Promise<number> => (await get('/api/auth/me', cookie)).body.user.id;
    /** Một admin và một người thường */
    const setup = async () => {
      const admin = await register('admin@test.local');
      await db.query(`UPDATE users SET role = 'admin'`);
      const member = await register('b@test.local');
      return { admin, member, adminId: await idOf(admin), memberId: await idOf(member) };
    };

    const addUser = (data: object, cookie = '') =>
      request(app.getHttpServer()).post('/api/admin/users').set('Cookie', cookie).send(data);

    test('thêm người dùng → đăng nhập được ngay, không lộ mật khẩu, admin vẫn là mình', async () => {
      const { admin, adminId } = await setup();
      const res = await addUser({ name: ' Lan ', email: ' LAN@test.local ', password }, admin);
      expect(res.status).toBe(201);
      expect(res.body.user).toMatchObject({ name: 'Lan', email: 'lan@test.local', role: 'user', lockedAt: null });
      expect(JSON.stringify(res.body)).not.toMatch(/password|tokenVersion|phone|\$2/i);
      expect(res.headers['set-cookie']).toBeUndefined();
      expect(await idOf(admin)).toBe(adminId);

      const lan = await login('lan@test.local', password);
      expect(lan.status).toBe(200);
      expect((await get('/api/admin/users', cookieOf(lan))).status).toBe(403);
    });

    test('thêm một quản trị viên → vào được trang quản lý', async () => {
      const { admin } = await setup();
      expect((await addUser({ name: 'Lan', email: 'lan@test.local', password, role: 'admin' }, admin)).status).toBe(
        201,
      );
      const lan = cookieOf(await login('lan@test.local', password));
      expect((await get('/api/admin/users', lan)).status).toBe(200);
    });

    test('thêm một nhân viên → đúng vai trò, trang quản lý thì chưa vào được', async () => {
      const { admin } = await setup();
      const res = await addUser({ name: 'Lan', email: 'lan@test.local', password, role: 'staff' }, admin);
      expect(res.status).toBe(201);
      expect(res.body.user).toMatchObject({ role: 'staff', roleName: 'Nhân viên' });
      const lan = cookieOf(await login('lan@test.local', password));
      expect((await get('/api/admin/users', lan)).status).toBe(403);
    });

    test('thêm người dùng sai → báo đúng ô, không tạo gì; người thường → 403, khách → 401', async () => {
      const { admin, member } = await setup();
      const good = { name: 'Lan', email: 'lan@test.local', password };
      const errorsOf = async (data: object) => {
        const res = await addUser(data, admin);
        expect(res.status).toBe(400);
        return res.body.errors;
      };
      expect(Object.keys(await errorsOf({}))).toEqual(['name', 'email', 'password']);
      expect(await errorsOf({ ...good, email: 'B@test.local' })).toEqual({ email: 'Email này đã có người dùng' });
      expect(Object.keys(await errorsOf({ ...good, password: '1234567' }))).toEqual(['password']);
      expect(Object.keys(await errorsOf({ ...good, role: 'boss' }))).toEqual(['role']);
      expect(Object.keys(await errorsOf({ ...good, role: 'a b!' }))).toEqual(['role']);
      expect((await addUser(good, member)).status).toBe(403);
      expect((await addUser(good)).status).toBe(401);
      expect((await get('/api/admin/users', admin)).body.users).toHaveLength(2);
    });

    test('admin cho quyền → người kia vào được ngay, gỡ quyền → bị chặn ngay', async () => {
      const { admin, member, memberId } = await setup();
      const given = await setRole(memberId, 'admin', admin);
      expect(given.status).toBe(200);
      expect(given.body.user).toMatchObject({ id: memberId, name: 'Tên Mới', role: 'admin' });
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
      expect(res.body.errors).toEqual({ role: 'Bạn không tự đổi quyền của mình được' });
      expect((await get('/api/admin/users', admin)).status).toBe(200);
    });

    test('admin sửa tên của mình được, tên quá ngắn thì báo đúng ô', async () => {
      const { admin, adminId } = await setup();
      expect((await setRole(adminId, 'admin', admin)).body.user.name).toBe('Tên Mới');
      const res = await request(app.getHttpServer())
        .patch(`/api/admin/users/${adminId}`)
        .set('Cookie', admin)
        .send({ name: ' a ', role: 'admin' });
      expect(res.status).toBe(400);
      expect(Object.keys(res.body.errors)).toEqual(['name']);
    });

    test('khoá → văng ra ngay, đúng mật khẩu cũng không vào được; mở khoá → đăng nhập lại được', async () => {
      const { admin, member, memberId } = await setup();
      const locked = await setLocked(memberId, true, admin);
      expect(locked.status).toBe(200);
      expect(locked.body.user.lockedAt).toBeTruthy();
      expect((await get('/api/auth/me', member)).status).toBe(401);
      const denied = await login('b@test.local', password);
      expect(denied.status).toBe(403);
      expect(denied.body.message).toBe('Tài khoản của bạn đã bị khoá');
      expect(denied.headers['set-cookie']).toBeUndefined();
      // Sai mật khẩu thì báo như bình thường, không lộ là đang bị khoá
      expect((await login('b@test.local', 'sai')).status).toBe(401);

      expect((await setLocked(memberId, false, admin)).body.user.lockedAt).toBeNull();
      expect((await get('/api/auth/me', member)).status).toBe(401); // vé cũ không sống lại
      expect((await login('b@test.local', password)).status).toBe(200);
    });

    test('đặt lại mật khẩu → văng ra, mật khẩu cũ hết dùng, mật khẩu mới vào được', async () => {
      const { admin, member, memberId } = await setup();
      const res = await update(memberId, { password: 'matkhau-moi-2' }, admin);
      expect(res.status).toBe(200);
      expect(JSON.stringify(res.body)).not.toMatch(/password|tokenVersion|\$2/i);
      expect(res.body.user).toMatchObject({ name: 'Người Thử', email: 'b@test.local', role: 'user', lockedAt: null });
      expect((await get('/api/auth/me', member)).status).toBe(401);
      expect((await login('b@test.local', password)).status).toBe(401);
      expect((await login('b@test.local', 'matkhau-moi-2')).status).toBe(200);
      expect(Object.keys((await update(memberId, { password: 'ngan' }, admin)).body.errors)).toEqual(['password']);
    });

    test('đổi email → đăng nhập bằng email mới, vé đang dùng vẫn còn; email trùng hoặc sai → báo ở ô email', async () => {
      const { admin, member, memberId } = await setup();
      const res = await update(memberId, { email: ' Moi@Test.local ' }, admin);
      expect(res.body.user.email).toBe('moi@test.local');
      expect((await get('/api/auth/me', member)).status).toBe(200);
      expect((await login('moi@test.local', password)).status).toBe(200);

      const same = await update(memberId, { email: 'ADMIN@test.local' }, admin);
      expect(same.status).toBe(400);
      expect(same.body.errors).toEqual({ email: 'Email này đã có người dùng' });
      expect(Object.keys((await update(memberId, { email: 'abc' }, admin)).body.errors)).toEqual(['email']);
    });

    test('sửa tên người đang bị khoá → vẫn bị khoá', async () => {
      const { admin, memberId } = await setup();
      const { lockedAt } = (await setLocked(memberId, true, admin)).body.user;
      expect((await update(memberId, { name: 'Tên Khác' }, admin)).body.user).toMatchObject({
        name: 'Tên Khác',
        lockedAt,
      });
    });

    test('email admin ghi trong .env → không đổi được, sửa ô khác thì được', async () => {
      const { admin, adminId } = await setup();
      const before = env.ADMIN_EMAIL;
      env.ADMIN_EMAIL = 'admin@test.local';
      try {
        expect((await update(adminId, { email: 'khac@test.local' }, admin)).body.errors).toHaveProperty('email');
        const res = await update(adminId, { email: 'admin@test.local', name: 'Sếp' }, admin);
        expect(res.body.user.name).toBe('Sếp');
      } finally {
        env.ADMIN_EMAIL = before;
      }
    });

    test('khoá hai lần → giữ ngày khoá đầu tiên', async () => {
      const { admin, memberId } = await setup();
      const first = await setLocked(memberId, true, admin);
      const second = await setLocked(memberId, true, admin);
      expect(second.body.user.lockedAt).toBe(first.body.user.lockedAt);
    });

    test('admin đổi mật khẩu của chính mình → máy này vẫn đăng nhập, máy khác bị đăng xuất', async () => {
      const { admin, adminId, memberId } = await setup();
      const { email } = (await get('/api/auth/me', admin)).body.user;
      const res = await update(adminId, { password: 'matkhau-moi-2' }, admin);
      expect(res.status).toBe(200);
      expect((await get('/api/admin/users', admin)).status).toBe(401); // vé cũ, như ở máy khác
      const renewed = cookieOf(res);
      expect((await get('/api/admin/users', renewed)).status).toBe(200);
      expect((await login(email, password)).status).toBe(401);
      expect((await login(email, 'matkhau-moi-2')).status).toBe(200);

      // Không đổi mật khẩu, hoặc đổi của người khác thì vé của mình giữ nguyên
      expect(cookieOf(await update(adminId, { name: 'Sếp' }, renewed))).toBe('');
      expect(cookieOf(await update(memberId, { password: 'matkhau-moi-3' }, renewed))).toBe('');
    });

    test('tự khoá mình → 400, người thường → 403, khách → 401, sai dữ liệu → 400, không có → 404', async () => {
      const { admin, member, adminId, memberId } = await setup();
      expect((await setLocked(adminId, true, admin)).body.errors).toHaveProperty('locked');
      expect((await setLocked(adminId, true, member)).status).toBe(403);
      expect((await setLocked(adminId, true)).status).toBe(401);
      expect((await setLocked(memberId, 'true', admin)).status).toBe(400);
      expect((await setLocked(2_000_000_000, true, admin)).status).toBe(404);
      expect((await get('/api/admin/users', admin)).status).toBe(200);
    });

    test('danh sách có số chuyến đi và trạng thái, không có thông tin riêng tư', async () => {
      const { admin, memberId } = await setup();
      await db.query(
        `INSERT INTO trips (user_id, city_id, name, start_date, end_date, people)
         SELECT $1, id, 'Chuyến thử', '2027-01-10', '2027-01-12', 2 FROM cities WHERE slug = 'da-nang'`,
        [memberId],
      );
      const { users } = (await get('/api/admin/users', admin)).body;
      expect(users.map((user: { tripCount: number }) => user.tripCount)).toEqual([1, 0]);
      expect(Object.keys(users[0]).sort()).toEqual(
        ['id', 'name', 'email', 'avatarUrl', 'role', 'roleName', 'createdAt', 'lockedAt', 'tripCount'].sort(),
      );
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
