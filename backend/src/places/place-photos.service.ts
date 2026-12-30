import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';

/** Đứng đầu mã của ảnh tải từ máy: "upload/12" */
export const UPLOAD = 'upload/';

/** Ảnh địa điểm admin tải từ máy lên, lưu trong bảng place_photos */
@Injectable()
export class PlacePhotosService {
  constructor(private readonly db: DatabaseService) {}

  /** Lưu ảnh, trả về mã để ghi vào ô photo của địa điểm */
  async add(image: Buffer) {
    await this.removeUnused();
    const { rows } = await this.db.query<{ id: number }>('INSERT INTO place_photos (image) VALUES ($1) RETURNING id', [
      image,
    ]);
    return `${UPLOAD}${rows[0]!.id}`;
  }

  async find(id: number) {
    const { rows } = await this.db.query<{ image: Buffer }>('SELECT image FROM place_photos WHERE id = $1', [id]);
    return rows[0]?.image ?? null;
  }

  async exists(photo: string) {
    const { rowCount } = await this.db.query('SELECT 1 FROM place_photos WHERE id = $1', [photo.slice(UPLOAD.length)]);
    return rowCount === 1;
  }

  /** Dọn ảnh không địa điểm nào dùng. Chừa một ngày cho form đang điền dở chưa bấm lưu */
  private removeUnused() {
    return this.db.query(
      `DELETE FROM place_photos ph
       WHERE created_at < now() - interval '1 day'
         AND NOT EXISTS (SELECT 1 FROM places WHERE photo = $1 || ph.id)`,
      [UPLOAD],
    );
  }
}
