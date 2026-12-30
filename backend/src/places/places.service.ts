import { Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import type { City, Place, PlaceSummary } from './place.types.js';
import { PlacePhotosService, UPLOAD } from './place-photos.service.js';
import type { PlaceDto, PlaceFilter } from './places.schema.js';
import { toSlug } from './slug.js';

const SUMMARY_COLUMNS = `p.slug, p.name, c.slug AS city, c.name AS "cityName", p.type, p.note,
  p.photo, p.photo_by AS "photoBy", p.license, p.lat, p.lng`;
const PLACE_COLUMNS = `${SUMMARY_COLUMNS}, p.best, p.stay, p.ticket, p.area, p.about, p.address,
  coalesce(left(p.opens::text, 5), '') AS opens, coalesce(left(p.closes::text, 5), '') AS closes`;

/** Database báo trùng tên trong cùng điểm đến (007_places_unique_name.sql) */
const isSameName = (err: unknown) => (err as { constraint?: string }).constraint === 'places_city_name_idx';

/** Mọi câu SQL về bảng cities và places nằm ở đây */
@Injectable()
export class PlacesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly photos: PlacePhotosService,
  ) {}

  /** Các điểm đến đang có địa điểm. Nơi chưa có địa điểm nào thì không hiện cho khách */
  async findCities() {
    const { rows } = await this.db.query<City>(
      `SELECT c.slug, c.name, c.province, c.region, cover.total AS "placeCount",
              cover.name AS "coverName", cover.photo AS "coverPhoto"
       FROM cities c
       JOIN LATERAL (
         SELECT name, photo, count(*) OVER ()::int AS total FROM places WHERE city_id = c.id ORDER BY id LIMIT 1
       ) cover ON true
       ORDER BY c.id`,
    );
    return rows;
  }

  /**
   * Tìm trong tên, điểm đến, tỉnh, loại và mô tả, có dấu hay không dấu đều được.
   * Có chỗ khớp nguyên cụm vừa gõ thì chỉ lấy những chỗ đó ("An Giang" không ra Hà Giang),
   * không có thì tìm theo từng từ rời ("cầu đà nẵng" vẫn ra Cầu Rồng).
   */
  async search({ city, type, q }: PlaceFilter) {
    const { rows } = await this.db.query<PlaceSummary>(
      `WITH typed AS (
         SELECT lower(unaccent($3)) AS phrase
       ), found AS (
         -- Mỗi phần bắt đầu bằng dấu cách, giữa hai phần có dấu / để không ghép nhầm
         SELECT p.id, lower(unaccent(concat_ws(' / ', '', p.name, c.name, c.province,
           CASE p.type WHEN 'bien' THEN 'Biển' WHEN 'nui-rung' THEN 'Núi rừng'
                       WHEN 'di-tich' THEN 'Di tích' WHEN 'pho-cho' THEN 'Phố và chợ' END,
           p.note))) AS text
         FROM places p JOIN cities c ON c.id = p.city_id
         WHERE ($1 = '' OR c.slug = $1) AND ($2 = '' OR p.type = $2)
       ), exact AS (
         SELECT id FROM found, typed WHERE strpos(text, ' ' || phrase) > 0
       ), by_word AS (
         SELECT id FROM found, typed
         WHERE NOT EXISTS (SELECT 1 FROM unnest(string_to_array(phrase, ' ')) word WHERE strpos(text, word) = 0)
       )
       SELECT ${SUMMARY_COLUMNS} FROM places p JOIN cities c ON c.id = p.city_id
       WHERE p.id IN (SELECT id FROM exact)
          OR (NOT EXISTS (SELECT 1 FROM exact) AND p.id IN (SELECT id FROM by_word))
       ORDER BY p.id`,
      [city, type, q],
    );
    return rows;
  }

  async findBySlug(slug: string) {
    const { rows } = await this.db.query<Place>(
      `SELECT ${PLACE_COLUMNS} FROM places p JOIN cities c ON c.id = p.city_id WHERE p.slug = $1`,
      [slug],
    );
    return rows[0] ?? null;
  }

  /** Mọi điểm đến cho form của admin, kể cả nơi chưa có địa điểm */
  async findAllCities() {
    const { rows } = await this.db.query<Pick<City, 'slug' | 'name'>>('SELECT slug, name FROM cities ORDER BY id');
    return rows;
  }

  /** Địa chỉ đặt theo tên. Bị trùng thì thêm điểm đến, vẫn trùng thì thêm số: cho-dem, cho-dem-da-lat, cho-dem-da-lat-2 */
  async create(data: PlaceDto) {
    const values = await this.toValues(data);
    const base = toSlug(data.name) || 'dia-diem';
    const longer = toSlug(`${base.slice(0, 50)} ${data.city}`);
    for (let number = 0; ; number++) {
      const slug = number === 0 ? base : number === 1 ? longer : `${longer}-${number}`;
      const { rowCount } = await this.save(
        `INSERT INTO places (slug, city_id, name, type, note, photo, photo_by, license, lat, lng, best, stay, ticket, area, about,
           address, opens, closes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
         ON CONFLICT (slug) DO NOTHING`,
        [slug, ...values],
      );
      if (rowCount) return this.findBySlug(slug);
    }
  }

  /** Sửa mọi thứ trừ địa chỉ. Không có địa điểm này thì trả null */
  async update(slug: string, data: PlaceDto) {
    await this.save(
      `UPDATE places SET city_id = $2, name = $3, type = $4, note = $5, photo = $6, photo_by = $7, license = $8,
         lat = $9, lng = $10, best = $11, stay = $12, ticket = $13, area = $14, about = $15,
         address = $16, opens = $17, closes = $18, updated_at = now()
       WHERE slug = $1`,
      [slug, ...(await this.toValues(data))],
    );
    return this.findBySlug(slug);
  }

  /** Xoá hẳn. Trả false nếu không có địa điểm này */
  async remove(slug: string) {
    const { rowCount } = await this.db.query('DELETE FROM places WHERE slug = $1', [slug]);
    return rowCount === 1;
  }

  /** Các giá trị theo đúng thứ tự cột trong hai câu lệnh trên */
  private async toValues({ city, ...place }: PlaceDto) {
    const { rows } = await this.db.query<{ id: number }>('SELECT id FROM cities WHERE slug = $1', [city]);
    if (!rows[0]) throw fieldError('city', 'Không có điểm đến này');
    const { name, type, note, photo, photoBy, license, lat, lng, best, stay, ticket, area, about, address } = place;
    if (photo.startsWith(UPLOAD) && !(await this.photos.exists(photo)))
      throw fieldError('photo', 'Ảnh này không còn, hãy chọn lại');
    // Giờ để trống thì lưu null
    const hours = [place.opens || null, place.closes || null];
    return [
      rows[0].id,
      name,
      type,
      note,
      photo,
      photoBy,
      license,
      lat,
      lng,
      best,
      stay,
      ticket,
      area,
      about,
      address,
      ...hours,
    ];
  }

  private async save(sql: string, values: unknown[]) {
    try {
      return await this.db.query(sql, values);
    } catch (err) {
      if (isSameName(err)) throw fieldError('name', 'Điểm đến này đã có địa điểm trùng tên');
      throw err;
    }
  }
}
