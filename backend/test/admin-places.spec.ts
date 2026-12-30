import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { DatabaseService } from '../src/database/database.service.js';
import { placeSchema } from '../src/places/places.schema.js';
import { toSlug } from '../src/places/slug.js';
import { createApp } from './create-app.js';

const PLACE = {
  name: 'Chỗ Thử Nghiệm',
  city: 'da-nang',
  type: 'bien',
  note: 'Chỗ này chỉ để test',
  photo: '1556161650-55f8bf3b5609',
  photoBy: 'Người Thử',
  license: '',
  lat: 16.0612,
  lng: 108.2272,
  best: 'Buổi tối',
  stay: '1 tiếng',
  ticket: 'Miễn phí',
  area: 'Bờ sông Hàn',
  about: ['Đoạn một.', 'Đoạn hai.'],
  opens: '07:00',
  closes: '17:30',
  address: '1 Đường Thử, Hải Châu',
};
const COMMONS_PHOTO = 'commons/a/ab/Ảnh thử (1).jpg';

describe('Admin thêm, sửa, xoá địa điểm /api/admin/places', () => {
  let app: INestApplication;
  let db: DatabaseService;
  let admin: string;
  let member: string;
  let lastId: number;

  const http = () => request(app.getHttpServer());
  const add = (change: object = {}, cookie = admin) =>
    http()
      .post('/api/admin/places')
      .set('Cookie', cookie)
      .send({ ...PLACE, ...change });
  const edit = (slug: string, change: object = {}, cookie = admin) =>
    http()
      .put(`/api/admin/places/${slug}`)
      .set('Cookie', cookie)
      .send({ ...PLACE, ...change });
  const remove = (slug: string, cookie = admin) => http().delete(`/api/admin/places/${slug}`).set('Cookie', cookie);
  const count = async () =>
    (await db.query<{ total: number }>('SELECT count(*)::int AS total FROM places')).rows[0]!.total;

  beforeAll(async () => {
    app = await createApp();
    db = app.get(DatabaseService);
    lastId = (await db.query<{ id: number }>('SELECT max(id) AS id FROM places')).rows[0]!.id;
    const register = async (email: string) => {
      const res = await http().post('/api/auth/register').send({ name: 'Người Thử', email, password: 'matkhau-thu-1' });
      return (res.headers['set-cookie'] as unknown as string[])[0]!.split(';')[0]!;
    };
    admin = await register('admin@test.local');
    await db.query(`UPDATE users SET role = 'admin'`);
    member = await register('b@test.local');
  });
  // Chỉ xoá những chỗ bài test vừa thêm, 177 chỗ có sẵn giữ nguyên
  afterEach(() => db.query('DELETE FROM places WHERE id > $1', [lastId]));
  afterAll(async () => {
    await db.query('DELETE FROM users');
    await app.close();
  });

  test('chưa đăng nhập → 401, người thường → 403, không có gì được lưu', async () => {
    for (const [cookie, status] of [
      ['', 401],
      [member, 403],
    ] as const) {
      expect((await add({}, cookie)).status).toBe(status);
      expect((await edit('cau-rong', {}, cookie)).status).toBe(status);
      expect((await remove('cau-rong', cookie)).status).toBe(status);
      expect((await http().get('/api/admin/cities').set('Cookie', cookie)).status).toBe(status);
    }
    expect(await count()).toBe(177);
    expect((await http().get('/api/places/cau-rong')).body.place.name).toBe('Cầu Rồng');
  });

  test('thêm → khách xem và tìm thấy ngay', async () => {
    const res = await add();
    expect(res.status).toBe(201);
    expect(res.body.place).toEqual({ ...PLACE, slug: 'cho-thu-nghiem', cityName: 'Đà Nẵng' });
    expect((await http().get('/api/places/cho-thu-nghiem')).body.place).toEqual(res.body.place);
    expect((await http().get('/api/places').query({ q: 'cho thu nghiem' })).body.places).toHaveLength(1);
  });

  test('sửa → đổi đủ mọi ô, địa chỉ giữ nguyên', async () => {
    await add();
    const change = {
      ...PLACE,
      name: 'Tên Mới',
      city: 'da-lat',
      type: 'nui-rung',
      note: 'Câu mới',
      photo: COMMONS_PHOTO,
      photoBy: 'Người khác',
      license: 'CC BY 4.0',
      lat: 11.9,
      lng: 108.4,
      best: 'Sáng',
      stay: '2 tiếng',
      ticket: '50.000đ',
      area: 'Ngoại ô',
      about: ['Bài mới.'],
      opens: '00:00',
      closes: '24:00',
      address: 'Số 2 Đường Mới',
    };
    const res = await edit('cho-thu-nghiem', change);
    expect(res.status).toBe(200);
    expect(res.body.place).toEqual({ ...change, slug: 'cho-thu-nghiem', cityName: 'Đà Lạt' });
    const { rows } = await db.query<{ changed: boolean }>(
      `SELECT updated_at > created_at AS changed FROM places WHERE slug = 'cho-thu-nghiem'`,
    );
    expect(rows[0]!.changed).toBe(true);
  });

  test('sửa chỗ không có → 404', async () => {
    expect((await edit('khong-co')).status).toBe(404);
    expect(await count()).toBe(177);
  });

  test('xoá → khách không còn thấy, các chỗ khác giữ nguyên', async () => {
    await add();
    expect((await remove('cho-thu-nghiem')).status).toBe(200);
    expect((await http().get('/api/places/cho-thu-nghiem')).status).toBe(404);
    expect((await http().get('/api/places').query({ q: 'cho thu nghiem' })).body.places).toEqual([]);
    expect(await count()).toBe(177);
  });

  test('xoá hai lần, hoặc địa chỉ sai → báo lỗi, không xoá nhầm chỗ nào', async () => {
    await add();
    const results = await Promise.all([remove('cho-thu-nghiem'), remove('cho-thu-nghiem')]);
    expect(results.map(({ status }) => status).sort((a, b) => a - b)).toEqual([200, 404]);
    expect((await remove('%25')).status).toBe(400);
    expect(await count()).toBe(177);
  });

  test('xoá xong thêm lại đúng tên đó được', async () => {
    await add();
    await remove('cho-thu-nghiem');
    expect((await add()).body.place.slug).toBe('cho-thu-nghiem');
  });

  test('xoá chỗ cuối cùng của một điểm đến → khách không thấy nơi đó nữa, form của admin vẫn chọn được', async () => {
    await db.query(
      `INSERT INTO cities (slug, name, province, region) VALUES ('noi-moi', 'Nơi Mới', 'Huế', 'Miền Trung')`,
    );
    const has = (cities: { slug: string }[]) => cities.some(({ slug }) => slug === 'noi-moi');
    try {
      await add({ city: 'noi-moi' });
      expect(has((await http().get('/api/cities')).body.cities)).toBe(true);
      await remove('cho-thu-nghiem');
      expect(has((await http().get('/api/cities')).body.cities)).toBe(false);
      expect(has((await http().get('/api/admin/cities').set('Cookie', admin)).body.cities)).toBe(true);
    } finally {
      await db.query(`DELETE FROM places WHERE city_id = (SELECT id FROM cities WHERE slug = 'noi-moi')`);
      await db.query(`DELETE FROM cities WHERE slug = 'noi-moi'`);
    }
  });

  test('trùng tên trong cùng điểm đến → báo ở ô tên, khác điểm đến thì được và địa chỉ có thêm tên nơi đó', async () => {
    await add();
    const same = await add({ name: 'CHỖ thử  nghiệm' });
    expect(same.status).toBe(400);
    expect(same.body.errors).toEqual({ name: 'Điểm đến này đã có địa điểm trùng tên' });

    expect((await add({ city: 'da-lat' })).body.place.slug).toBe('cho-thu-nghiem-da-lat');
    // Khác dấu là tên khác, nhưng bỏ dấu thì giống nhau
    expect((await add({ city: 'da-lat', name: 'Chó Thử Nghiệm' })).body.place.slug).toBe('cho-thu-nghiem-da-lat-2');
    expect((await edit('cho-thu-nghiem', { city: 'da-lat' })).body.errors).toHaveProperty('name');
  });

  test('bấm Thêm nhiều lần liền → chỉ có một chỗ', async () => {
    const results = await Promise.all(Array.from({ length: 5 }, () => add()));
    expect(results.map(({ status }) => status).sort((a, b) => a - b)).toEqual([201, 400, 400, 400, 400]);
    expect(await count()).toBe(178);
  });

  test('để trống hết → báo lỗi từng ô', async () => {
    const res = await http()
      .post('/api/admin/places')
      .set('Cookie', admin)
      .send({ name: '   ', about: ['', ' '] });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors).sort()).toEqual(
      Object.keys(PLACE)
        .filter((key) => !['license', 'opens', 'closes', 'address'].includes(key))
        .sort(),
    );
  });

  test.each([
    ['name', 'a'.repeat(101)],
    ['city', 'khong-co'],
    ['type', 'quan-an'],
    ['photo', 'https://example.com/anh.jpg'],
    ['photo', '../../anh.jpg'],
    ['photo', 'upload/abc'],
    ['photo', 'UPLOAD/1'],
    ['photo', 'upload/999999999'], // đúng dạng nhưng không có ảnh này
    ['lat', 48.85],
    ['lat', '16.06'],
    ['lng', 2.35],
    ['about', ['a'.repeat(1001)]],
    ['about', 'không phải danh sách'],
    ['opens', '7h sáng'],
    ['opens', '24:00'],
    ['closes', '25:00'],
    ['closes', '07:00'], // trùng giờ mở
    ['closes', ''],
    ['opens', ''],
    ['address', 'a'.repeat(201)],
  ])('ô %s sai → báo đúng ô đó', async (field, value) => {
    const res = await add({ [field]: value });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.errors)).toEqual([field]);
  });

  test('ảnh Commons thiếu giấy phép → báo lỗi, ảnh Unsplash thì không lưu giấy phép', async () => {
    expect((await add({ photo: COMMONS_PHOTO })).body.errors).toHaveProperty('license');
    expect((await add({ license: 'CC BY 4.0' })).body.place.license).toBe('');
  });

  test('giờ mở cửa và địa chỉ không bắt buộc, sửa thành để trống cũng được', async () => {
    const empty = { opens: '', closes: '', address: '' };
    const { opens: _, closes: __, address: ___, ...required } = PLACE;
    const res = await http().post('/api/admin/places').set('Cookie', admin).send(required);
    expect(res.status).toBe(201);
    expect(res.body.place).toMatchObject(empty);
    expect((await edit('cho-thu-nghiem')).body.place).toMatchObject({ opens: '07:00', closes: '17:30' });
    expect((await edit('cho-thu-nghiem', empty)).body.place).toMatchObject(empty);
  });

  test('chợ đêm đóng cửa sau nửa đêm: giờ đóng nhỏ hơn giờ mở vẫn được', async () => {
    const { body } = await add({ opens: '18:00', closes: '01:00' });
    expect(body.place).toMatchObject({ opens: '18:00', closes: '01:00' });
  });

  test('dọn khoảng trắng, đoạn trống và ký tự database không nhận', async () => {
    const { body } = await add({ name: '  Chỗ \u0000 Thử  ', about: [' Một. ', '', 'Hai.\n'] });
    expect(body.place).toMatchObject({ name: 'Chỗ Thử', about: ['Một.', 'Hai.'] });
  });

  test('ký tự SQL trong nội dung chỉ là chữ thường', async () => {
    const name = `'); DROP TABLE places; --`;
    expect((await add({ name })).body.place).toMatchObject({ name, slug: 'drop-table-places' });
    expect(await count()).toBe(178);
  });

  test('177 chỗ có sẵn đều hợp lệ: mở form rồi bấm lưu thì không đổi gì', async () => {
    const { body } = await http().get('/api/places');
    for (const { slug } of body.places as { slug: string }[]) {
      const { slug: _, cityName, ...place } = (await http().get(`/api/places/${slug}`)).body.place;
      expect(cityName).toBeTruthy();
      expect(placeSchema.parse(place)).toEqual(place);
    }
  });

  describe('ảnh tải từ máy', () => {
    const jpeg = (last: number) => Buffer.from([0xff, 0xd8, 0xff, last]);
    const upload = (image: Buffer, cookie = admin) =>
      http().post('/api/admin/place-photos').set('Cookie', cookie).attach('image', image, 'anh.jpg');
    const view = (photo: string) => http().get(`/api/place-photos/${photo.split('/')[1]}`);
    afterEach(() => db.query('DELETE FROM place_photos'));

    test('tải lên → dùng được cho địa điểm, khách xem được đúng ảnh đó', async () => {
      const res = await upload(jpeg(1));
      expect(res.status).toBe(201);
      const { photo } = res.body as { photo: string };
      expect(photo).toMatch(/^upload\/\d+$/);
      expect((await add({ photo, license: 'CC BY 4.0' })).body.place).toMatchObject({ photo, license: '' });

      const image = await view(photo);
      expect(image.headers).toMatchObject({ 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff' });
      expect(image.body).toEqual(jpeg(1));
    });

    test('chưa đăng nhập, người thường, file không phải ảnh, file quá nặng → không lưu gì', async () => {
      expect((await upload(jpeg(1), '')).status).toBe(401);
      expect((await upload(jpeg(1), member)).status).toBe(403);
      expect((await upload(Buffer.from('<script>'))).status).toBe(400);
      expect((await http().post('/api/admin/place-photos').set('Cookie', admin)).status).toBe(400);
      expect((await upload(Buffer.concat([jpeg(1), Buffer.alloc(4 * 1024 * 1024)]))).status).toBe(413);
      expect((await db.query('SELECT 1 FROM place_photos')).rowCount).toBe(0);
      expect((await http().get('/api/place-photos/1')).status).toBe(404);
      expect((await http().get('/api/place-photos/abc')).status).toBe(400);
    });

    test('lấy ảnh từ link: chỉ admin, link sai hoặc trỏ vào trong máy thì báo lỗi', async () => {
      const fromLink = (link: string, cookie = admin) =>
        http().post('/api/admin/place-photos/from-link').set('Cookie', cookie).send({ link });
      expect((await fromLink('https://example.com/a.jpg', '')).status).toBe(401);
      expect((await fromLink('https://example.com/a.jpg', member)).status).toBe(403);
      for (const link of ['không phải link', 'file:///etc/passwd', 'http://127.0.0.1:4001/api/health'])
        expect((await fromLink(link)).status).toBe(400);
    });

    test('ảnh cũ không địa điểm nào dùng thì tự dọn, ảnh đang dùng và ảnh mới thì giữ', async () => {
      const [used, unused] = [(await upload(jpeg(1))).body.photo, (await upload(jpeg(2))).body.photo];
      await add({ photo: used });
      await db.query(`UPDATE place_photos SET created_at = now() - interval '2 days'`);
      const fresh = (await upload(jpeg(3))).body.photo;
      await upload(jpeg(4));
      expect((await view(used)).status).toBe(200);
      expect((await view(unused)).status).toBe(404);
      expect((await view(fresh)).status).toBe(200);
    });
  });

  test('danh sách điểm đến cho form có cả nơi chưa có địa điểm', async () => {
    await db.query(
      `INSERT INTO cities (slug, name, province, region) VALUES ('noi-moi', 'Nơi Mới', 'Huế', 'Miền Trung')`,
    );
    try {
      const { body } = await http().get('/api/admin/cities').set('Cookie', admin);
      expect(body.cities).toHaveLength(64);
      expect((await http().get('/api/cities')).body.cities).toHaveLength(63);
    } finally {
      await db.query(`DELETE FROM cities WHERE slug = 'noi-moi'`);
    }
  });

  test('đổi tên thành địa chỉ không dấu', () => {
    expect(toSlug('Đỉnh Bàn Cờ (Sơn Trà)')).toBe('dinh-ban-co-son-tra');
    expect(toSlug('!!!')).toBe('');
  });
});
