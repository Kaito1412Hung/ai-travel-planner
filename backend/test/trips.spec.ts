import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { today } from '../src/common/today.js';
import { DatabaseService } from '../src/database/database.service.js';
import { createApp } from './create-app.js';

/** Hôm nay cộng thêm mấy ngày, dạng 2027-01-10. Không ghi ngày cứng để sang năm test vẫn đúng */
function inDays(days: number) {
  const date = new Date(`${today()}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const TRIP = {
  name: 'Đà Nẵng cùng nhóm bạn',
  city: 'da-nang',
  startDate: inDays(10),
  endDate: inDays(13),
  people: 5,
  note: 'Nhớ đặt phòng gần biển',
};

describe('Chuyến đi của tôi /api/trips', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let lan: string;
  let nam: string;

  const http = () => request(app.getHttpServer());
  const add = (change: object = {}, cookie = lan) =>
    http()
      .post('/api/trips')
      .set('Cookie', cookie)
      .send({ ...TRIP, ...change });
  const list = async (cookie = lan) => (await http().get('/api/trips').set('Cookie', cookie)).body.trips;

  beforeAll(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
    const register = async (email: string) => {
      const res = await http().post('/api/auth/register').send({ name: 'Người Thử', email, password: 'matkhau-thu-1' });
      return (res.headers['set-cookie'] as unknown as string[])[0]!.split(';')[0]!;
    };
    lan = await register('lan@test.local');
    nam = await register('nam@test.local');
  });
  afterEach(() => db.query('DELETE FROM trips'));
  afterAll(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, không có gì được lưu', async () => {
    expect((await http().get('/api/trips')).status).toBe(401);
    expect((await add({}, '')).status).toBe(401);
    expect((await db.query('SELECT 1 FROM trips')).rowCount).toBe(0);
  });

  test('chưa có chuyến nào → danh sách rỗng', async () => {
    expect(await list()).toEqual([]);
  });

  test('tạo → trả về đủ thông tin, có trong danh sách của mình', async () => {
    const res = await add();
    expect(res.status).toBe(201);
    expect(res.body.trip).toEqual({
      ...TRIP,
      id: expect.any(Number),
      cityName: 'Đà Nẵng',
      coverPhoto: expect.any(String),
    });
    expect(await list()).toEqual([res.body.trip]);
  });

  test('ai chỉ thấy chuyến của người đó, tự khai mã người khác cũng không được', async () => {
    const mine = (await add()).body.trip;
    await add({ name: 'Chuyến của Nam', userId: 1, user_id: 1 }, nam);
    expect(await list()).toEqual([mine]);
    expect((await list(nam)).map(({ name }: { name: string }) => name)).toEqual(['Chuyến của Nam']);
  });

  test('xếp theo ngày đi, đi trước đứng trước', async () => {
    await add({ name: 'Sau', startDate: inDays(20), endDate: inDays(21) });
    await add({ name: 'Trước', startDate: inDays(2), endDate: inDays(3) });
    expect((await list()).map(({ name }: { name: string }) => name)).toEqual(['Trước', 'Sau']);
  });

  test('bỏ trống tên và ghi chú → tên tự đặt theo điểm đến', async () => {
    const { body } = await add({ name: '   ', note: undefined });
    expect(body.trip).toMatchObject({ name: 'Chuyến đi Đà Nẵng', note: '' });
  });

  test('dọn khoảng trắng thừa, ghi chú vẫn giữ chỗ xuống dòng', async () => {
    const { body } = await add({ name: '  Đi   biển ', note: ' Mang  áo tắm \r\nKem chống nắng\u0000\n\n\n\nMũ ' });
    expect(body.trip).toMatchObject({ name: 'Đi biển', note: 'Mang áo tắm\nKem chống nắng\n\nMũ' });
  });

  test('đi hôm nay về trong ngày, đi đúng 30 ngày → được', async () => {
    expect((await add({ startDate: inDays(0), endDate: inDays(0) })).status).toBe(201);
    expect((await add({ startDate: inDays(1), endDate: inDays(30) })).status).toBe(201);
  });

  test.each([
    ['city', { city: '' }, 'Vui lòng chọn điểm đến'],
    ['city', { city: 'khong-co' }, 'Không có điểm đến này'],
    ['startDate', { startDate: '' }, 'Vui lòng chọn ngày đi'],
    ['startDate', { startDate: '2027-02-30' }, 'Vui lòng chọn ngày đi'],
    ['endDate', { endDate: undefined }, 'Vui lòng chọn ngày về'],
    ['startDate', { startDate: inDays(-1) }, 'Ngày đi đã qua rồi'],
    ['startDate', { startDate: inDays(800), endDate: inDays(801) }, 'Chỉ lên lịch trước tối đa 2 năm'],
    ['endDate', { endDate: inDays(9) }, 'Ngày về phải sau ngày đi'],
    ['endDate', { endDate: inDays(40) }, 'Một chuyến dài tối đa 30 ngày'],
    ['people', { people: 0 }, 'Phải có ít nhất 1 người'],
    ['people', { people: 51 }, 'Tối đa 50 người'],
    ['people', { people: 2.5 }, 'Số người chưa đúng'],
    ['people', { people: '5' }, 'Số người chưa đúng'],
    ['name', { name: 'a'.repeat(101) }, 'Tối đa 100 ký tự'],
    ['note', { note: 'a'.repeat(501) }, 'Tối đa 500 ký tự'],
  ])('sai ô %s %j → 400, không lưu', async (field, change, message) => {
    const res = await add(change);
    expect(res.status).toBe(400);
    expect(res.body.errors).toEqual({ [field]: message });
    expect(await list()).toEqual([]);
  });

  test('điểm đến hết địa điểm → chuyến vẫn hiện, chỉ không có ảnh', async () => {
    await db.query(
      `INSERT INTO cities (slug, name, province, region) VALUES ('noi-thu', 'Nơi Thử', 'Thử', 'Miền Nam')`,
    );
    const { body } = await add({ city: 'noi-thu' });
    expect(body.trip).toMatchObject({ cityName: 'Nơi Thử', coverPhoto: null });
    await db.query('DELETE FROM trips');
    await db.query(`DELETE FROM cities WHERE slug = 'noi-thu'`);
  });

  test('xoá tài khoản → chuyến đi mất theo', async () => {
    const cookie = (
      await http().post('/api/auth/register').send({ name: 'Thử', email: 'c@test.local', password: 'matkhau-thu-1' })
    ).headers['set-cookie'] as unknown as string[];
    await add({}, cookie[0]!.split(';')[0]);
    await db.query(`DELETE FROM users WHERE email = 'c@test.local'`);
    expect((await db.query('SELECT 1 FROM trips')).rowCount).toBe(0);
  });
});
