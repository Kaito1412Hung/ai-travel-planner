import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { today } from '../src/common/today.js';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

describe('Dashboard của admin /api/admin/dashboard', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let admin: string;
  let member: string;

  const http = () => request(app.getHttpServer());
  const read = (cookie = admin) => http().get('/api/admin/dashboard').set('Cookie', cookie);
  const register = async (name: string, email: string) => {
    const res = await http().post('/api/auth/register').send({ name, email, password: 'matkhau-thu-1' });
    return (res.headers['set-cookie'] as unknown as string[])[0]!.split(';')[0]!;
  };
  const addTrip = (city: string, cookie = member) =>
    http()
      .post('/api/trips')
      .set('Cookie', cookie)
      .send({ name: 'Tên riêng tư', city, startDate: today(), endDate: today(), people: 3, note: 'Ghi chú riêng tư' });

  beforeEach(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
    admin = await register('Sếp', 'sep@test.local');
    await db.query(`UPDATE users SET role = 'admin'`);
    member = await register('Lan', 'lan@test.local');
  });
  afterEach(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, người thường → 403', async () => {
    expect((await read('')).status).toBe(401);
    expect((await read(member)).status).toBe(403);
  });

  test('đếm đúng, chưa có chuyến nào thì danh sách rỗng', async () => {
    const { status, body } = await read();
    expect(status).toBe(200);
    expect(body.totals).toEqual({
      places: 177,
      cities: 63,
      users: 2,
      trips: 0,
    });
    expect(body.latestUsers.map(({ name }: { name: string }) => name)).toEqual(['Lan', 'Sếp']);
    expect(body.latestTrips).toEqual([]);
  });

  test('5 chuyến mới nhất, không lộ tên chuyến, ghi chú, mật khẩu', async () => {
    for (const city of ['hue', 'da-nang', 'da-lat', 'ha-noi', 'hoi-an', 'sa-pa']) await addTrip(city);
    const { body } = await read();
    expect(body.latestTrips).toHaveLength(5);
    expect(body.latestTrips[0]).toEqual({
      id: expect.any(Number),
      userName: 'Lan',
      cityName: 'Sa Pa',
      coverPhoto: expect.any(String),
      startDate: today(),
      endDate: today(),
      people: 3,
    });
    expect(JSON.stringify(body)).not.toMatch(/riêng tư|password|tokenVersion|\$2/i);
  });

  describe('Chuyến đi của một người /api/admin/users/:id/trips', () => {
    const readTrips = (id: number | string, cookie = admin) =>
      http().get(`/api/admin/users/${id}/trips`).set('Cookie', cookie);
    const idOf = async (email: string) =>
      (await db.query<{ id: number }>('SELECT id FROM users WHERE email = $1', [email])).rows[0]!.id;

    test('chưa đăng nhập → 401, người thường → 403, kể cả xem của chính mình', async () => {
      const id = await idOf('lan@test.local');
      expect((await readTrips(id, '')).status).toBe(401);
      expect((await readTrips(id, member)).status).toBe(403);
    });

    test('chỉ của người đó, 5 chuyến mới nhất, không lộ tên chuyến và ghi chú', async () => {
      for (const city of ['hue', 'da-nang', 'da-lat', 'ha-noi', 'hoi-an', 'sa-pa']) await addTrip(city);
      await addTrip('hue', admin);
      const { status, body } = await readTrips(await idOf('lan@test.local'));
      expect(status).toBe(200);
      const cities = body.trips.map(({ cityName }: { cityName: string }) => cityName);
      expect(cities).toEqual(['Sa Pa', 'Hội An', 'Hà Nội', 'Đà Lạt', 'Đà Nẵng']);
      expect(JSON.stringify(body)).not.toMatch(/riêng tư/i);
    });

    test('chưa có chuyến → rỗng, không có người này → 404, id sai → 400', async () => {
      expect((await readTrips(await idOf('lan@test.local'))).body.trips).toEqual([]);
      expect((await readTrips(999_999)).status).toBe(404);
      expect((await readTrips('abc')).status).toBe(400);
    });
  });
});
