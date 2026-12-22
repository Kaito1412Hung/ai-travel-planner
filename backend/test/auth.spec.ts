import type { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import { AUTH_COOKIE } from '../src/auth/auth.cookie.js';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

const account = { name: 'Người Thử', email: 'thu@test.local', password: 'matkhau-thu-1' };

describe('Tài khoản /api/auth', () => {
  let app: INestApplication;
  let db: DatabaseService;

  beforeAll(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
  });
  afterEach(() => db.query('DELETE FROM users'));
  afterAll(() => app.close());

  const post = (path: string, body?: object) => request(app.getHttpServer()).post(`/api/auth/${path}`).send(body);
  const me = (cookie?: string) => {
    const req = request(app.getHttpServer()).get('/api/auth/me');
    return cookie ? req.set('Cookie', cookie) : req;
  };
  /** Dòng Set-Cookie đầy đủ mà server trả về */
  const setCookie = (res: request.Response) =>
    (res.headers['set-cookie'] as unknown as string[] | undefined)?.[0] ?? '';
  /** Chỉ phần "tên=giá trị" để gửi lại như trình duyệt */
  const cookieOf = (res: request.Response) => setCookie(res).split(';')[0]!;

  describe('Đăng ký', () => {
    test('đúng → 201, đăng nhập luôn, không lộ mật khẩu', async () => {
      const res = await post('register', account);
      expect(res.status).toBe(201);
      expect(res.body.user).toMatchObject({ name: account.name, email: account.email, role: 'user' });
      expect(JSON.stringify(res.body)).not.toMatch(/password|token|\$2/i);
      expect((await me(cookieOf(res))).body.user.email).toBe(account.email);
    });

    test('mật khẩu trong database đã được băm', async () => {
      await post('register', account);
      const { rows } = await db.query<{ password_hash: string }>('SELECT password_hash FROM users');
      expect(rows[0]!.password_hash).toMatch(/^\$2[aby]\$10\$/);
    });

    test('cookie: httpOnly, SameSite=Lax, sống 7 ngày', async () => {
      const cookie = setCookie(await post('register', account));
      expect(cookie).toMatch(/HttpOnly/);
      expect(cookie).toMatch(/SameSite=Lax/);
      expect(cookie).toMatch(/Max-Age=604800/);
    });

    test('tự gửi role admin → vẫn chỉ là user', async () => {
      const res = await post('register', { ...account, role: 'admin' });
      expect(res.body.user.role).toBe('user');
    });

    test('email trùng, kể cả khác chữ hoa và khoảng trắng → 409', async () => {
      await post('register', account);
      const res = await post('register', { ...account, email: '  THU@Test.Local ' });
      expect(res.status).toBe(409);
      expect(res.body.errors.email).toBe('Email đã được đăng ký');
    });

    test('2 người đăng ký cùng email cùng lúc → chỉ 1 người được', async () => {
      const results = await Promise.all([post('register', account), post('register', account)]);
      expect(results.map((res) => res.status).sort((a, b) => a - b)).toEqual([201, 409]);
    });

    test('bỏ trống hết → 400, báo lỗi từng ô', async () => {
      const res = await post('register');
      expect(res.status).toBe(400);
      expect(res.body.errors).toEqual({
        name: 'Vui lòng nhập tên',
        email: 'Vui lòng nhập email',
        password: 'Vui lòng nhập mật khẩu',
      });
    });

    test.each([
      ['tên 1 chữ', { name: 'A' }, 'name'],
      ['email sai dạng', { email: 'khong-phai-email' }, 'email'],
      ['mật khẩu ngắn', { password: '1234567' }, 'password'],
      ['mật khẩu dài quá 72 byte', { password: 'ắ'.repeat(30) }, 'password'],
    ])('%s → 400', async (_name, change, field) => {
      const res = await post('register', { ...account, ...change });
      expect(res.status).toBe(400);
      expect(Object.keys(res.body.errors)).toEqual([field]);
    });
  });

  describe('Đăng nhập', () => {
    beforeEach(() => post('register', account));

    test('đúng → 200 và vào được /me', async () => {
      const res = await post('login', { email: 'THU@test.local', password: account.password });
      expect(res.status).toBe(200);
      expect((await me(cookieOf(res))).status).toBe(200);
    });

    test('sai mật khẩu và email không có → cùng 401, cùng câu báo lỗi', async () => {
      const wrongPassword = await post('login', { email: account.email, password: 'sai-mat-khau' });
      const wrongEmail = await post('login', { email: 'khongco@test.local', password: account.password });
      expect(wrongPassword.status).toBe(401);
      expect(wrongEmail.status).toBe(401);
      expect(wrongEmail.body).toEqual(wrongPassword.body);
      expect(setCookie(wrongPassword)).toBe('');
    });

    test('tài khoản chỉ dùng Google (không có mật khẩu) → 401', async () => {
      await db.query('UPDATE users SET password_hash = NULL');
      expect((await post('login', { email: account.email, password: 'mat-khau-gia' })).status).toBe(401);
    });
  });

  describe('Vé đăng nhập', () => {
    test('không có vé → 401', async () => {
      const res = await me();
      expect(res.status).toBe(401);
      expect(res.body.message).toBe('Bạn cần đăng nhập');
    });

    test('vé bịa hoặc ký bằng khoá khác → 401', async () => {
      const { body } = await post('register', account);
      const forged = await new JwtService({ secret: 'khoa-cua-ke-xau' }).signAsync({ sub: body.user.id, v: 0 });
      expect((await me(`${AUTH_COOKIE}=abc.def.ghi`)).status).toBe(401);
      expect((await me(`${AUTH_COOKIE}=${forged}`)).status).toBe(401);
    });

    test('token_version tăng → vé cũ hết dùng được', async () => {
      const cookie = cookieOf(await post('register', account));
      await db.query('UPDATE users SET token_version = token_version + 1');
      expect((await me(cookie)).status).toBe(401);
    });

    test('tài khoản bị xoá → vé cũ hết dùng được', async () => {
      const cookie = cookieOf(await post('register', account));
      await db.query('DELETE FROM users');
      expect((await me(cookie)).status).toBe(401);
    });

    test('đăng xuất → cookie bị xoá', async () => {
      const res = await post('logout');
      expect(res.status).toBe(200);
      expect(setCookie(res)).toMatch(new RegExp(`^${AUTH_COOKIE}=;.*Expires=Thu, 01 Jan 1970`));
    });
  });

  test('trang tài liệu có đủ 4 API tài khoản', async () => {
    const res = await request(app.getHttpServer()).get('/api/docs-json');
    const paths = Object.keys(res.body.paths);
    expect(paths).toEqual(
      expect.arrayContaining(['/api/auth/register', '/api/auth/login', '/api/auth/logout', '/api/auth/me']),
    );
  });
});
