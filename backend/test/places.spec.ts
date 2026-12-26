import { Client } from 'pg';
import { env } from '../src/config/env.js';

describe('Bảng cities và places', () => {
  const db = new Client({ connectionString: env.DATABASE_URL });
  const count = async (from: string) => {
    const { rows } = await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM ${from}`);
    return rows[0]!.n;
  };

  /** Thêm một địa điểm đúng, change là phần cố ý làm sai */
  const insert = (change: Record<string, unknown> = {}) => {
    const place = {
      city_id: 1,
      slug: 'cho-thu',
      name: 'Chỗ Thử',
      type: 'bien',
      note: 'Để thử',
      photo: '123',
      photo_by: 'Người Thử',
      lat: 16,
      lng: 108,
      best: 'Sáng',
      stay: '1 tiếng',
      ticket: 'Miễn phí',
      area: 'Trung tâm',
      about: ['Đoạn 1'],
      ...change,
    };
    const keys = Object.keys(place);
    return db.query(
      `INSERT INTO places (${keys.join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`,
      Object.values(place),
    );
  };

  beforeAll(() => db.connect());
  // Mỗi bài nằm trong một giao dịch rồi huỷ, 177 địa điểm có sẵn không bị đụng tới
  beforeEach(() => db.query('BEGIN'));
  afterEach(() => db.query('ROLLBACK'));
  afterAll(() => db.end());

  test('có sẵn 63 điểm đến, 177 địa điểm, đủ 34 tỉnh, nơi nào cũng có địa điểm', async () => {
    expect(await count('cities')).toBe(63);
    expect(await count('places')).toBe(177);
    expect(await count('(SELECT DISTINCT province FROM cities) p')).toBe(34);
    expect(await count('cities c WHERE NOT EXISTS (SELECT 1 FROM places WHERE city_id = c.id)')).toBe(0);
  });

  test('tiếng Việt có dấu và địa chỉ ảnh có dấu nháy còn nguyên', async () => {
    const { rows } = await db.query(
      `SELECT p.name, p.photo, p.license, c.name AS city FROM places p JOIN cities c ON c.id = p.city_id
       WHERE p.slug = 'thanh-nha-ho'`,
    );
    expect(rows).toEqual([
      {
        name: 'Thành nhà Hồ',
        photo: "commons/0/06/Ho_dynasty's_citadel,_Vietnam.jpg",
        license: 'CC BY 2.0',
        city: 'Thanh Hóa',
      },
    ]);
  });

  test('thêm địa điểm đúng → được, tự ghi ngày tạo', async () => {
    const { rows } = await insert();
    expect(rows[0]).toMatchObject({ slug: 'cho-thu', license: '', about: ['Đoạn 1'] });
    expect(rows[0].created_at).toBeInstanceOf(Date);
  });

  test.each([
    ['slug trùng', { slug: 'cau-rong' }, /places_slug_key/],
    ['loại lạ', { type: 'quan-an' }, /places_type_check/],
    ['điểm đến không có', { city_id: 9999 }, /places_city_id_fkey/],
    ['gõ ngược lat, lng', { lat: 108, lng: 16 }, /places_(lat|lng)_check/],
    ['ảnh Commons thiếu giấy phép', { photo: 'commons/a/ab/X.jpg' }, /places_check/],
  ])('%s → bị chặn', async (_name, change, error) => {
    await expect(insert(change)).rejects.toThrow(error);
  });

  test('xoá điểm đến còn địa điểm → bị chặn', async () => {
    await expect(db.query(`DELETE FROM cities WHERE slug = 'da-lat'`)).rejects.toThrow(/places_city_id_fkey/);
  });
});
