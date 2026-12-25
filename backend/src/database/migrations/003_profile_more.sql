-- Hồ sơ đầy đủ hơn. Chuỗi rỗng = chưa điền
ALTER TABLE users
  ADD COLUMN gender    VARCHAR(10)  NOT NULL DEFAULT '' CHECK (gender IN ('', 'male', 'female', 'other')),
  ADD COLUMN city      VARCHAR(60)  NOT NULL DEFAULT '',
  ADD COLUMN bio       VARCHAR(300) NOT NULL DEFAULT '',
  -- Sở thích du lịch, sau này AI dựa vào đây để lên lịch trình
  ADD COLUMN interests TEXT[]       NOT NULL DEFAULT '{}',
  ADD COLUMN pace      VARCHAR(10)  NOT NULL DEFAULT '' CHECK (pace IN ('', 'slow', 'normal', 'fast')),
  ADD COLUMN budget    VARCHAR(10)  NOT NULL DEFAULT '' CHECK (budget IN ('', 'low', 'normal', 'high')),
  ADD COLUMN diet      VARCHAR(200) NOT NULL DEFAULT '';

-- Ảnh đại diện để bảng riêng: đọc tài khoản (việc làm liên tục) không phải kéo theo cả tấm ảnh
CREATE TABLE user_avatars (
  user_id INTEGER PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
  image   BYTEA   NOT NULL
);
