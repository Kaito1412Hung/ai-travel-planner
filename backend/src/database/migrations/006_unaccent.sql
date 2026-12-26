-- Tiện ích bỏ dấu có sẵn của PostgreSQL: unaccent('Đà Nẵng') = 'Da Nang', để gõ không dấu vẫn tìm ra
CREATE EXTENSION IF NOT EXISTS unaccent;
