import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { UsersService } from '../users/users.service.js';

export interface Totals {
  places: number;
  /** Số điểm đến đang có địa điểm, khách nhìn thấy */
  cities: number;
  users: number;
  trips: number;
  /** Trong 7 ngày gần đây */
  newUsers: number;
  newTrips: number;
}

export interface LatestTrip {
  id: number;
  userName: string;
  cityName: string;
  startDate: string;
  endDate: string;
  people: number;
}

/** Số liệu cho trang Dashboard của admin, lấy từ nhiều bảng nên để riêng ở đây */
@Injectable()
export class DashboardService {
  constructor(
    private readonly db: DatabaseService,
    private readonly users: UsersService,
  ) {}

  async read() {
    const [totals, latestUsers, latestTrips] = await Promise.all([
      this.countAll(),
      this.users.findLatest(5),
      this.findLatestTrips(5),
    ]);
    return { totals, latestUsers, latestTrips };
  }

  private async countAll() {
    const { rows } = await this.db.query<Totals>(
      `SELECT (SELECT count(*)::int FROM places) AS places,
              (SELECT count(DISTINCT city_id)::int FROM places) AS cities,
              (SELECT count(*)::int FROM users) AS users,
              (SELECT count(*)::int FROM trips) AS trips,
              (SELECT count(*)::int FROM users WHERE created_at > now() - interval '7 days') AS "newUsers",
              (SELECT count(*)::int FROM trips WHERE created_at > now() - interval '7 days') AS "newTrips"`,
    );
    return rows[0]!;
  }

  /** Không lấy tên chuyến và ghi chú: đó là chữ riêng của người dùng, admin không cần xem */
  private async findLatestTrips(limit: number) {
    const { rows } = await this.db.query<LatestTrip>(
      `SELECT t.id, u.name AS "userName", c.name AS "cityName", t.people,
              to_char(t.start_date, 'YYYY-MM-DD') AS "startDate", to_char(t.end_date, 'YYYY-MM-DD') AS "endDate"
       FROM trips t JOIN users u ON u.id = t.user_id JOIN cities c ON c.id = t.city_id
       ORDER BY t.id DESC LIMIT $1`,
      [limit],
    );
    return rows;
  }
}
