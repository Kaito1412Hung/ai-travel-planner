import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { PERMISSIONS } from '../src/roles/role.types.js';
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
  // Trả lại vai trò Nhân viên như lúc đầu
  afterEach(() => edit('staff', { name: 'Nhân viên', note: '', permissions: ['places'] }));
  afterAll(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, người thường → 403', async () => {
    expect((await list('')).status).toBe(401);
    expect((await list(member)).status).toBe(403);
    expect((await edit('staff', { name: 'Hack' }, member)).status).toBe(403);
  });

  test('có sẵn 3 vai trò, admin đủ mọi quyền', async () => {
    const { roles } = (await list()).body;
    expect(roles.map(({ code, name }: { code: string; name: string }) => [code, name])).toEqual([
      ['admin', 'Quản trị viên'],
      ['staff', 'Nhân viên'],
      ['user', 'Khách hàng'],
    ]);
    expect(roles[0].permissions).toEqual(PERMISSIONS);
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
    const res = await edit('staff', { permissions: ['trips', 'places', 'trips'] });
    expect(res.body.role.permissions).toEqual(['places', 'trips']);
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

  test('quyền không có → 400, vai trò không có → 404', async () => {
    expect((await edit('staff', { permissions: ['xoa-het'] })).status).toBe(400);
    expect((await edit('sep', { name: 'Sếp' })).status).toBe(404);
  });
});
