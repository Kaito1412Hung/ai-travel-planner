import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import type { City, Place, PlaceSummary } from './place.types.js';
import type { PlaceFilter } from './places.schema.js';

const SUMMARY_COLUMNS = `p.slug, p.name, c.slug AS city, c.name AS "cityName", p.type, p.note,
  p.photo, p.photo_by AS "photoBy", p.license, p.lat, p.lng`;
const PLACE_COLUMNS = `${SUMMARY_COLUMNS}, p.best, p.stay, p.ticket, p.area, p.about`;

/** Mọi câu SQL về bảng cities và places nằm ở đây */
@Injectable()
export class PlacesService {
  constructor(private readonly db: DatabaseService) {}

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
}
