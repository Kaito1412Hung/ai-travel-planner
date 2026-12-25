-- Thông tin cá nhân, người dùng tự điền ở trang Hồ sơ nên được để trống
ALTER TABLE users
  ADD COLUMN phone    VARCHAR(20) NOT NULL DEFAULT '',
  ADD COLUMN birthday DATE;
