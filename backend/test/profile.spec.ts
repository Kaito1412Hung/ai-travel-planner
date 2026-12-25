import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

const account = { name: 'Người Thử', email: 'thu@test.local', password: 'matkhau-thu-1' };
/** Mục Thông tin cá nhân khi chưa điền gì ngoài tên */
const blank = { name: 'Tên Mới', gender: '', birthday: '', city: '', bio: '', phone: '' };
const NEW_PASSWORD = 'matkhau-moi-2';

describe('Hồ sơ /api/profile', () => {
  let app: INestApplication;
  let db: DatabaseService;

  // Mỗi bài một app mới: số lần nhập sai mật khẩu đếm lại từ đầu
  beforeEach(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
  });
  afterEach(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  const http = () => request(app.getHttpServer());
  const cookieOf = (res: request.Response) =>
    ((res.headers['set-cookie'] as unknown as string[] | undefined)?.[0] ?? '').split(';')[0]!;
  const register = async (data = account) => cookieOf(await http().post('/api/auth/register').send(data));
  const login = (password: string) => http().post('/api/auth/login').send({ email: account.email, password });
  const me = (cookie: string) => http().get('/api/auth/me').set('Cookie', cookie);
  const update = (cookie: string, body: object) => http().put('/api/profile').set('Cookie', cookie).send(body);
  const changePassword = (cookie: string, currentPassword: string, newPassword: string) =>
    http().post('/api/profile/password').set('Cookie', cookie).send({ currentPassword, newPassword });

  test('chưa đăng nhập → 401', async () => {
    expect((await http().put('/api/profile').send({})).status).toBe(401);
    expect((await http().post('/api/profile/password').send({})).status).toBe(401);
  });

  test('sửa đúng → lưu lại, số điện thoại gọn về một dạng, ngày sinh không lệch ngày', async () => {
    const cookie = await register();
    const res = await update(cookie, {
      name: '  Tên Mới ',
      gender: 'female',
      birthday: '2004-05-20',
      city: 'Đà Nẵng',
      bio: ' Thích biển ',
      phone: '+84 912.345.678',
    });
    expect(res.status).toBe(200);
    const { body } = await me(cookie);
    expect(body.user).toMatchObject({
      name: 'Tên Mới',
      gender: 'female',
      birthday: '2004-05-20',
      city: 'Đà Nẵng',
      bio: 'Thích biển',
      phone: '0912345678',
    });
    expect(JSON.stringify([res.body, body])).not.toMatch(/password|token|\$2/i);
  });

  test('để trống mọi ô trừ tên → được', async () => {
    const res = await update(await register(), blank);
    expect(res.status).toBe(200);
    expect(res.body.user).toMatchObject({ phone: '', birthday: null });
  });

  test('sai từng ô → 400, báo đúng ô, không lưu gì', async () => {
    const cookie = await register();
    const res = await update(cookie, {
      name: 'A',
      gender: 'x',
      birthday: '2004-02-31',
      city: 'a'.repeat(61),
      bio: 'a'.repeat(301),
      phone: '123',
    });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors).sort()).toEqual(['bio', 'birthday', 'city', 'gender', 'name', 'phone']);
    expect(res.body.errors.birthday).toBe('Ngày sinh chưa đúng');
    const future = await update(cookie, { ...blank, birthday: '2999-01-01' });
    expect(future.body.errors).toHaveProperty('birthday');
    expect((await me(cookie)).body.user.name).toBe(account.name);
  });

  test('gửi kèm id, email, role → bị bỏ qua, không đụng tới người khác', async () => {
    const other = await register({ ...account, email: 'khac@test.local' });
    const otherId = (await me(other)).body.user.id;
    const cookie = await register();
    const body = { ...blank, id: otherId, email: 'x@test.local', role: 'admin' };
    expect((await update(cookie, body)).body.user).toMatchObject({ email: account.email, role: 'user' });
    expect((await me(other)).body.user.name).toBe(account.name);
  });

  test('admin xem danh sách tài khoản không thấy thông tin riêng tư', async () => {
    const cookie = await register();
    await update(cookie, { ...blank, phone: '0912345678', birthday: '2004-05-20' });
    await db.query("UPDATE users SET role = 'admin'");
    const res = await http().get('/api/admin/users').set('Cookie', cookie);
    expect(res.status).toBe(200);
    expect(JSON.stringify(res.body)).not.toMatch(/phone|birthday|gender|city|bio|interests|diet/);
  });

  test('sở thích du lịch: lưu đúng, bỏ mục trùng, gửi mục lạ → 400', async () => {
    const cookie = await register();
    const save = (body: object) => http().put('/api/profile/preferences').set('Cookie', cookie).send(body);
    const ok = await save({ interests: ['bien', 'am-thuc', 'bien'], pace: 'slow', budget: 'low', diet: ' Ăn chay ' });
    expect(ok.status).toBe(200);
    const saved = { interests: ['bien', 'am-thuc'], pace: 'slow', budget: 'low', diet: 'Ăn chay' };
    expect((await me(cookie)).body.user).toMatchObject({ ...saved, name: account.name });
    expect((await save({ ...saved, interests: ['la-lung'] })).status).toBe(400);
    expect((await save({ ...saved, pace: 'x' })).body.errors).toHaveProperty('pace');
    expect((await me(cookie)).body.user).toMatchObject(saved);
  });

  test('ảnh đại diện: tải lên, ai cũng xem được, đổi ảnh thì địa chỉ đổi, gỡ thì mất', async () => {
    const cookie = await register();
    const jpeg = (last: number) => Buffer.from([0xff, 0xd8, 0xff, 0xe0, last]);
    const upload = (image: Buffer) =>
      http()
        .put('/api/profile/avatar')
        .set('Cookie', cookie)
        .send({ image: image.toString('base64') });
    const first = (await upload(jpeg(1))).body.user.avatarUrl;
    const shown = await http().get(first);
    expect(shown.headers['content-type']).toBe('image/jpeg');
    expect(shown.headers['x-content-type-options']).toBe('nosniff');
    expect(shown.body).toEqual(jpeg(1));

    const second = (await upload(jpeg(2))).body.user.avatarUrl;
    expect(second).not.toBe(first);
    expect((await http().get(second)).body).toEqual(jpeg(2));

    const removed = await http().delete('/api/profile/avatar').set('Cookie', cookie);
    expect(removed.body.user.avatarUrl).toBe('');
    expect((await http().get(second)).status).toBe(404);
  });

  test('ảnh đại diện: chưa đăng nhập → 401, không phải JPEG hoặc quá lớn → 400', async () => {
    const send = (cookie: string, image: string) =>
      http().put('/api/profile/avatar').set('Cookie', cookie).send({ image });
    expect((await send('', '/9j/')).status).toBe(401);
    const cookie = await register();
    const html = Buffer.from('<script>alert(1)</script>').toString('base64');
    for (const image of [html, 'không phải base64', '', '/9j/'.repeat(23_000)]) {
      expect((await send(cookie, image)).status).toBe(400);
    }
    expect((await me(cookie)).body.user.avatarUrl).toBe('');
  });

  test('đổi mật khẩu: máy này dùng tiếp, máy khác bị đăng xuất, chỉ mật khẩu mới vào được', async () => {
    const here = await register();
    const elsewhere = cookieOf(await login(account.password));
    const res = await changePassword(here, account.password, NEW_PASSWORD);
    expect(res.status).toBe(200);
    expect((await me(cookieOf(res))).status).toBe(200);
    expect((await me(here)).status).toBe(401);
    expect((await me(elsewhere)).status).toBe(401);
    expect((await login(account.password)).status).toBe(401);
    expect((await login(NEW_PASSWORD)).status).toBe(200);
  });

  test('mật khẩu mới quá ngắn hoặc giống cũ → 400 ở ô mật khẩu mới', async () => {
    const cookie = await register();
    for (const password of ['ngan', account.password]) {
      const res = await changePassword(cookie, account.password, password);
      expect(res.status).toBe(400);
      expect(res.body.errors).toHaveProperty('newPassword');
    }
  });

  test('sai mật khẩu hiện tại → 400, sai quá 5 lần → 429', async () => {
    const cookie = await register();
    for (let i = 0; i < 5; i++) {
      const res = await changePassword(cookie, 'sai-mat-khau', NEW_PASSWORD);
      expect(res.status).toBe(400);
      expect(res.body.errors).toHaveProperty('currentPassword');
    }
    expect((await changePassword(cookie, account.password, NEW_PASSWORD)).status).toBe(429);
  });
});
