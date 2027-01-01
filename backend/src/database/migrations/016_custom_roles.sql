-- Admin thêm được vai trò mới. builtin: 3 vai trò có sẵn, code dựa vào nên không xoá được
ALTER TABLE roles ADD COLUMN builtin BOOLEAN NOT NULL DEFAULT false;
UPDATE roles SET builtin = true;
ALTER TABLE roles ALTER COLUMN code TYPE VARCHAR(30); -- dài bằng mã quyền
