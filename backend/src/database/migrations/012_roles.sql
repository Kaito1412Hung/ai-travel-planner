-- Vai trò và quyền được gán. code trùng với users.role
CREATE TABLE roles (
  code        VARCHAR(20)  PRIMARY KEY,
  name        VARCHAR(60)  NOT NULL,
  note        VARCHAR(200) NOT NULL DEFAULT '',
  permissions TEXT[]       NOT NULL DEFAULT '{}', -- vai trò admin luôn đủ quyền nên không cần ghi
  position    SMALLINT     NOT NULL               -- thứ tự hiện trong bảng
);
CREATE UNIQUE INDEX roles_name_idx ON roles (lower(name));

INSERT INTO roles (code, name, note, permissions, position) VALUES
  ('admin', 'Quản trị viên', 'Quản lý toàn bộ trang web', '{}', 1),
  ('staff', 'Nhân viên', 'Chăm nội dung và duyệt yêu cầu của khách', '{dashboard,places,approvals,trips}', 2),
  ('user', 'Khách hàng', 'Người đăng ký tài khoản để đi chơi', '{trips}', 3);
