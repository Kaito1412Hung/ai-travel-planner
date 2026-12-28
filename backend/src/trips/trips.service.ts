import { Injectable } from '@nestjs/common';
import { fieldError } from '../common/field-error.js';
import { DatabaseService } from '../database/database.service.js';
import type { Trip } from './trip.types.js';
import type { TripDto } from './trips.schema.js';

/** Ảnh đại diện là địa điểm đầu tiên của điểm đến, giống trang Khám phá. LEFT JOIN: không còn địa điểm thì chuyến vẫn hiện */
const SELECT_TRIP = `
  SELECT t.id, t.name, c.slug AS city, c.name AS "cityName", cover.photo AS "coverPhoto",
         to_char(t.start_date, 'YYYY-MM-DD') AS "startDate", to_char(t.end_date, 'YYYY-MM-DD') AS "endDate",
         t.people, t.note
  FROM trips t
  JOIN cities c ON c.id = t.city_id
  LEFT JOIN LATERAL (SELECT photo FROM places WHERE city_id = c.id ORDER BY id LIMIT 1) cover ON true`;

/** Mọi câu SQL về bảng trips nằm ở đây. Câu nào cũng phải kèm user_id để không đụng tới chuyến của người khác */
@Injectable()
export class TripsService {
  constructor(private readonly db: DatabaseService) {}

  /** Các chuyến của một người, đi trước đứng trước */
  async findByUser(userId: number) {
    const { rows } = await this.db.query<Trip>(`${SELECT_TRIP} WHERE t.user_id = $1 ORDER BY t.start_date, t.id`, [
      userId,
    ]);
    return rows;
  }

  async create(userId: number, { name, city, startDate, endDate, people, note }: TripDto) {
    const { rows } = await this.db.query<{ id: number }>(
      `INSERT INTO trips (user_id, city_id, name, start_date, end_date, people, note)
       SELECT $1, id, COALESCE(NULLIF($3, ''), 'Chuyến đi ' || name), $4::date, $5::date, $6, $7
       FROM cities WHERE slug = $2
       RETURNING id`,
      [userId, city, name, startDate, endDate, people, note],
    );
    if (!rows[0]) throw fieldError('city', 'Không có điểm đến này');
    const trips = await this.db.query<Trip>(`${SELECT_TRIP} WHERE t.id = $1 AND t.user_id = $2`, [rows[0].id, userId]);
    return trips.rows[0]!;
  }
}
