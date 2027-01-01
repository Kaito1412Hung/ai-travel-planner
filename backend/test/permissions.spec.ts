import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

describe('Danh mục Quyền /api/admin/permissions', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let admin: string;
  let member: string;

  const URL = '/api/admin/permissions';
  const POSTS = { code: 'posts', name: 'Quản lý bài viết', note: 'Viết bài' };
  const http = () => request(app.getHttpServer());
  const list = (cookie = admin) => http().get(URL).set('Cookie', cookie);
  const add = (body: object, cookie = admin) => http().post(URL).set('Cookie', cookie).send(body);
  const edit = (code: string, body: object, cookie = admin) =>
    http().patch(`${URL}/${code}`).set('Cookie', cookie).send(body);
  const remove = (code: string, cookie = admin) => http().delete(`${URL}/${code}`).set('Cookie', cookie);
  const roles = async () => (await http().get('/api/admin/roles').set('Cookie', admin)).body.roles;
  const assign = (code: string, permissions: string[]) =>
    http().patch(`/api/admin/roles/${code}`).set('Cookie', admin).send({ permissions });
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
  afterEach(() => db.query('DELETE FROM permissions WHERE NOT builtin'));
  afterAll(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, người thường → 403', async () => {
    expect((await list('')).status).toBe(401);
    expect((await list(member)).status).toBe(403);
    expect((await add(POSTS, member)).status).toBe(403);
    expect((await edit('places_view', { name: 'Hack' }, member)).status).toBe(403);
    expect((await remove('places_view', member)).status).toBe(403);
  });

  test('có sẵn 20 quyền, mỗi việc một quyền, cùng nhóm thì nằm liền nhau', async () => {
    const { permissions } = (await list()).body;
    const groups: Record<string, string[]> = {};
    for (const { code, group } of permissions) (groups[group] ??= []).push(code);
    expect(groups).toEqual({
      'Tổng quan': ['dashboard'],
      'Địa điểm': ['places_view', 'places_add', 'places_edit', 'places_delete'],
      'Phê duyệt': ['approvals'],
      'Người dùng': ['users_view', 'users_add', 'users_edit', 'users_lock'],
      'Vai trò': ['roles_view', 'roles_add', 'roles_edit', 'roles_delete', 'roles_assign'],
      Quyền: ['permissions_view', 'permissions_add', 'permissions_edit', 'permissions_delete'],
      'Chuyến đi': ['trips'],
    });
    expect(permissions.map(({ code }: { code: string }) => code)).toEqual(Object.values(groups).flat());
    expect(permissions.every(({ builtin }: { builtin: boolean }) => builtin)).toBe(true);
  });

  test('thêm quyền: nằm cuối bảng, admin tự có, gán được cho nhân viên', async () => {
    const res = await add({ ...POSTS, code: ' Bai-Viet moi ' });
    expect(res.status).toBe(201);
    expect(res.body.permission).toEqual({ ...POSTS, code: 'bai_viet_moi', group: 'Quyền khác', builtin: false });
    expect((await list()).body.permissions.at(-1).code).toBe('bai_viet_moi');
    expect((await roles())[0].permissions).toContain('bai_viet_moi');
    expect((await assign('staff', ['bai_viet_moi', 'places_view'])).body.role.permissions).toEqual([
      'places_view',
      'bai_viet_moi',
    ]);
    await assign('staff', ['places_view']);
  });

  test.each([
    [{ code: '' }, 'code'],
    [{ code: 'bài_viết' }, 'code'],
    [{ code: '1posts' }, 'code'],
    [{ code: 'a'.repeat(31) }, 'code'],
    [{ code: 'PLACES_VIEW' }, 'code'], // trùng mã
    [{ name: ' ' }, 'name'],
    [{ name: 'phê duyệt' }, 'name'], // trùng tên, khác hoa thường
    [{ note: 'a'.repeat(201) }, 'note'],
    [{ group: ' ' }, 'group'],
    [{ group: 'a'.repeat(41) }, 'group'],
  ])('thêm với %o → báo lỗi ô %s', async (change, field) => {
    const res = await add({ ...POSTS, ...change });
    expect(res.status).toBe(400);
    expect(res.body.errors).toHaveProperty(field);
  });

  test('sửa ô nào chỉ đổi ô đó, mã giữ nguyên, trùng tên thì báo lỗi', async () => {
    await add(POSTS);
    const res = await edit('posts', { name: 'Bài viết', code: 'khac' });
    expect(res.body.permission).toEqual({ ...POSTS, name: 'Bài viết', group: 'Quyền khác', builtin: false });
    expect((await edit('posts', { name: 'Phê duyệt' })).body.errors).toHaveProperty('name');
    expect((await edit('khong_co', { name: 'Lạ' })).status).toBe(404);
  });

  test('nhóm: tạo nhóm mới, gõ khác hoa thường vẫn vào nhóm đã có, đổi được', async () => {
    const group = async (res: Promise<request.Response>) => (await res).body.permission.group;
    expect(await group(add({ ...POSTS, group: ' Nhân  viên ' }))).toBe('Nhân viên');
    expect(await group(add({ ...POSTS, code: 'b', name: 'B', group: 'nhân viên' }))).toBe('Nhân viên');
    expect(await group(edit('b', { group: 'ĐỊA ĐIỂM' }))).toBe('Địa điểm');
    expect(await group(edit('b', { name: 'C' }))).toBe('Địa điểm');
  });

  test('xoá quyền thì gỡ khỏi vai trò, quyền khác còn nguyên', async () => {
    await add(POSTS);
    await assign('staff', ['places_view', 'posts']);
    expect((await remove('posts')).status).toBe(200);
    expect((await roles())[1].permissions).toEqual(['places_view']);
    expect((await remove('posts')).status).toBe(404);
  });

  test('quyền có sẵn của web không xoá được', async () => {
    expect((await remove('places_view')).status).toBe(400);
    expect((await list()).body.permissions).toHaveLength(20);
  });
});
