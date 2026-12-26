import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createApp } from './create-app.js';

/** Chỉ đọc 177 địa điểm có sẵn, không thêm bớt gì */
describe('Xem địa điểm /api/cities, /api/places', () => {
  let app: INestApplication;
  beforeAll(async () => {
    app = await createApp();
  });
  afterAll(() => app.close());

  const get = (path: string) => request(app.getHttpServer()).get(`/api/${path}`);
  const search = async (query: object) => {
    const res = await get('places').query(query);
    expect(res.status).toBe(200);
    return res.body.places as { slug: string; city: string; type: string; cityName: string }[];
  };
  const slugs = async (query: object) => (await search(query)).map(({ slug }) => slug);

  test('điểm đến: đủ 63 nơi, số địa điểm cộng lại bằng 177, có ảnh đại diện', async () => {
    const { body } = await get('cities');
    expect(body.cities).toHaveLength(63);
    expect(body.cities[0]).toEqual({
      slug: 'da-lat',
      name: 'Đà Lạt',
      province: 'Lâm Đồng',
      region: 'Miền Trung',
      placeCount: 8,
      coverName: 'Hồ Tuyền Lâm',
      coverPhoto: '1556161650-55f8bf3b5609',
    });
    const total = body.cities.reduce((sum: number, city: { placeCount: number }) => sum + city.placeCount, 0);
    expect(total).toBe(177);
  });

  test('không lọc gì, hoặc để trống các ô → ra hết', async () => {
    expect(await search({})).toHaveLength(177);
    expect(await search({ city: '', type: '', q: '   ' })).toHaveLength(177);
  });

  test('danh sách chỉ trả phần cần cho thẻ, không kèm bài giới thiệu', async () => {
    const [first] = await search({ q: 'cầu rồng' });
    expect(first).toMatchObject({
      slug: 'cau-rong',
      city: 'da-nang',
      cityName: 'Đà Nẵng',
      type: 'pho-cho',
      license: '',
    });
    expect(first).not.toHaveProperty('about');
  });

  test('lọc theo điểm đến và loại cùng lúc', async () => {
    const places = await search({ city: 'da-nang', type: 'bien' });
    expect(places.length).toBeGreaterThan(0);
    expect(places.every(({ city, type }) => city === 'da-nang' && type === 'bien')).toBe(true);
  });

  test('gõ không dấu, có dấu, chữ hoa, dấu tách rời đều ra như nhau', async () => {
    const expected = await slugs({ q: 'đà nẵng' });
    expect(expected).toContain('cau-rong');
    for (const q of ['da nang', 'ĐÀ NẴNG', '  Đà   Nẵng ', 'đà nẵng'.normalize('NFD')]) {
      expect(await slugs({ q })).toEqual(expected);
    }
  });

  test('gõ tên tỉnh → ra các nơi trong tỉnh, "An Giang" không lẫn Hà Giang', async () => {
    const cities = new Set((await search({ q: 'An Giang' })).map(({ cityName }) => cityName));
    expect([...cities].sort()).toEqual(['Châu Đốc', 'Hà Tiên', 'Nam Du', 'Phú Quốc']);
  });

  test('không có chỗ khớp cả cụm thì tìm từng từ', async () => {
    expect(await slugs({ q: 'cầu đà nẵng' })).toContain('cau-rong');
  });

  test('không thấy gì → danh sách rỗng', async () => {
    expect(await search({ q: 'zzzz' })).toEqual([]);
    expect(await search({ city: 'khong-co' })).toEqual([]);
  });

  test('ký tự đặc biệt của SQL chỉ là chữ thường, không làm hỏng câu lệnh', async () => {
    for (const q of ["'; DROP TABLE places; --", '%', '_', '\\', '\u0000']) await search({ q });
    expect(await search({ q: '%' })).toEqual([]);
    expect(await search({})).toHaveLength(177);
  });

  test('bộ lọc sai → 400 kèm lỗi từng ô', async () => {
    const res = await get('places').query({ type: 'quan-an', q: 'a'.repeat(101) });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors).sort()).toEqual(['q', 'type']);
    expect((await get('places?q=a&q=b')).status).toBe(400);
  });

  test('chi tiết: đủ thông tin, không có thì 404', async () => {
    const { body } = await get('places/ganh-da-dia');
    expect(body.place).toMatchObject({
      name: 'Gành Đá Đĩa',
      cityName: 'Phú Yên',
      license: 'CC BY-SA 2.0',
      lat: 13.354,
      ticket: 'Xem giá tại cổng',
    });
    expect(body.place.about).toHaveLength(2);
    expect((await get('places/khong-co')).status).toBe(404);
    expect((await get('places/Khong%20Dung')).status).toBe(400);
  });
});
