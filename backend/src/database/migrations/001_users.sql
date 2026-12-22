-- Tài khoản người dùng
CREATE TABLE users (
  id            INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE CHECK (email = lower(email)), -- luôn lưu chữ thường
  password_hash VARCHAR(255),                                              -- NULL = chỉ đăng nhập bằng Google
  google_id     VARCHAR(255) UNIQUE,
  avatar_url    TEXT         NOT NULL DEFAULT '',
  role          VARCHAR(20)  NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  token_version INTEGER      NOT NULL DEFAULT 0,                           -- tăng 1 = đăng xuất mọi thiết bị
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);
