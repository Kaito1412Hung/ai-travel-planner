-- Người dùng giữ được mọi vai trò trong danh mục, kể cả vai trò admin tự thêm (trước chỉ có user và admin)
ALTER TABLE users DROP CONSTRAINT users_role_check;
ALTER TABLE users ALTER COLUMN role TYPE VARCHAR(30); -- dài bằng roles.code
-- Vai trò phải có thật, và còn người giữ thì không xoá được
ALTER TABLE users ADD CONSTRAINT users_role_fkey FOREIGN KEY (role) REFERENCES roles (code);
