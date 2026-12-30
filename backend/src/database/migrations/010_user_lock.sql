-- Khoá tài khoản: có ngày là bị khoá từ lúc đó, NULL là đang hoạt động
ALTER TABLE users ADD COLUMN locked_at TIMESTAMPTZ;
