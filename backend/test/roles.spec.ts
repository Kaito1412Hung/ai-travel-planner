import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

describe('Danh mục Vai trò /api/admin/roles', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let admin: string;
  let member: string;

  const http = () => request(app.getHttpServer());
  const list = (cookie = admin) => http().get('/api/admin/roles').set('Cookie', cookie);
  const edit = (code: string, body: object, cookie = admin) =>
    http().patch(`/api/admin/roles/${code}`).set('Cookie', cookie).send(body);
  const add = (body: object, cookie = admin) => http().post('/api/admin/roles').set('Cookie', cookie).send(body);
  const remove = (code: string, cookie = admin) => http().delete(`/api/admin/roles/${code}`).set('Cookie', cookie);
  const WRITER = { code: 'writer', name: 'Cộng tác viên', note: 'Viết bài' };
  const register = async (email: string) => {
    const res = await http().post('/api/auth/register').send({ name: 'Thử', email, password: 'matkhau-thu-1' });
    return (res.headers['set-cookie'] as unknown as string[])[0]!.split(';')[0]!;
  };

  beforeAll(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
    admin = await register('sep@test.local');
    await db.query(`UPDATE users SET role = 'admin'`);
    member = await register('lan@test.local');
  });
  afterEach(() => db.query('DELETE FROM roles WHERE NOT builtin'));
  // Trả lại vai trò Nhân viên như lúc đầu
  afterEach(() => edit('staff', { name: 'Nhân viên', note: '', permissions: ['places_view'] }));
  afterAll(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, người thường → 403', async () => {
    expect((await list('')).status).toBe(401);
    expect((await list(member)).status).toBe(403);
    expect((await edit('staff', { name: 'Hack' }, member)).status).toBe(403);
    expect((await add(WRITER, member)).status).toBe(403);
    expect((await remove('staff', member)).status).toBe(403);
  });

  test('có sẵn 3 vai trò, admin đủ mọi quyền', async () => {
    const { roles } = (await list()).body;
    expect(roles.map(({ code, name }: { code: string; name: string }) => [code, name])).toEqual([
      ['admin', 'Quản trị viên'],
      ['staff', 'Nhân viên'],
      ['user', 'Khách hàng'],
    ]);
    expect(roles[0].permissions).toHaveLength(20);
    expect(roles[2].permissions).toEqual(['trips']);
  });

  test('sửa ô nào chỉ đổi ô đó', async () => {
    const res = await edit('staff', { name: ' Cộng tác viên ' });
    expect(res.status).toBe(200);
    expect(res.body.role).toMatchObject({ code: 'staff', name: 'Cộng tác viên' });
    const before = res.body.role.permissions;
    expect((await edit('staff', { note: 'Mới' })).body.role).toMatchObject({ note: 'Mới', permissions: before });
  });

  test('gán quyền: bỏ trùng, xếp đúng thứ tự, bỏ hết cũng được', async () => {
    const res = await edit('staff', { permissions: ['trips', 'places_delete', 'places_view', 'trips'] });
    expect(res.body.role.permissions).toEqual(['places_view', 'places_delete', 'trips']);
    expect((await edit('staff', { permissions: [] })).body.role.permissions).toEqual([]);
  });

  test.each([
    ['staff', { name: '' }, 'name'],
    ['staff', { name: 'khách hàng' }, 'name'], // trùng tên, khác hoa thường
    ['staff', { note: 'a'.repeat(201) }, 'note'],
    ['admin', { permissions: ['places'] }, 'permissions'],
  ])('%s %o → báo lỗi ô %s', async (code, body, field) => {
    const res = await edit(code, body);
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
  });

  test('thêm vai trò: nằm cuối bảng, chưa có quyền, gán quyền được', async () => {
    const res = await add({ ...WRITER, code: ' Cong-Tac vien ' });
    expect(res.status).toBe(201);
    expect(res.body.role).toEqual({ ...WRITER, code: 'cong_tac_vien', permissions: [], userCount: 0, builtin: false });
    expect((await list()).body.roles.at(-1).code).toBe('cong_tac_vien');
    const assigned = await edit('cong_tac_vien', { permissions: ['places_view'] });
    expect(assigned.body.role.permissions).toEqual(['places_view']);
  });

  test.each([
    [{ code: '' }, 'code'],
    [{ code: 'cộng_tác' }, 'code'],
    [{ code: 'a'.repeat(31) }, 'code'],
    [{ code: 'ADMIN' }, 'code'], // trùng mã
    [{ name: ' ' }, 'name'],
    [{ name: 'nhân viên' }, 'name'], // trùng tên, khác hoa thường
    [{ note: 'a'.repeat(201) }, 'note'],
  ])('thêm với %o → báo lỗi ô %s', async (change, field) => {
    const res = await add({ ...WRITER, ...change });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
  });

  test('thêm vai trò kèm quyền: xếp đúng thứ tự, quyền không có thì báo lỗi', async () => {
    const res = await add({ ...WRITER, permissions: ['trips', 'places_view', 'trips'] });
    expect(res.body.role.permissions).toEqual(['places_view', 'trips']);
    const wrong = await add({ ...WRITER, code: 'khac', name: 'Khác', permissions: ['la_hoac'] });
    expect(wrong.status).toBe(400);
    expect(wrong.body.errors).toHaveProperty('permissions');
    expect((await list()).body.roles).toHaveLength(4);
  });

  test('xoá được vai trò tự thêm, vai trò có sẵn thì không', async () => {
    await add(WRITER);
    expect((await remove('writer')).status).toBe(200);
    expect((await remove('writer')).status).toBe(404);
    for (const code of ['admin', 'staff', 'user']) expect((await remove(code)).status).toBe(400);
    expect((await list()).body.roles).toHaveLength(3);
  });

  test('gán vai trò tự thêm cho người dùng: đếm đúng, còn người giữ thì không xoá được', async () => {
    await add(WRITER);
    const { id } = (await http().get('/api/auth/me').set('Cookie', member)).body.user;
    const give = (role: string) => http().patch(`/api/admin/users/${id}`).set('Cookie', admin).send({ role });
    const given = await give('writer');
    expect(given.status).toBe(200);
    expect(given.body.user).toMatchObject({ role: 'writer', roleName: 'Cộng tác viên' });
    expect((await list()).body.roles.at(-1)).toMatchObject({ code: 'writer', userCount: 1 });
    expect((await list(member)).status).toBe(403); // chưa phải admin thì chưa vào được trang quản lý

    const kept = await remove('writer');
    expect(kept.status).toBe(400);
    expect(kept.body.message).toContain('đang có người giữ');
    expect((await give('user')).status).toBe(200);
    expect((await remove('writer')).status).toBe(200);
  });

  test('quyền không có → 400, vai trò không có → 404', async () => {
    expect((await edit('staff', { permissions: ['xoa-het'] })).status).toBe(400);
    expect((await edit('sep', { name: 'Sếp' })).status).toBe(404);
  });
});
