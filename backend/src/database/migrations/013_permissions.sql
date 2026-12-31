-- Danh sách quyền, admin thêm và sửa được trên web. roles.permissions ghi các mã ở đây
CREATE TABLE permissions (
  code     VARCHAR(30)  PRIMARY KEY,
  name     VARCHAR(60)  NOT NULL,
  note     VARCHAR(200) NOT NULL DEFAULT '',
  icon     VARCHAR(30)  NOT NULL DEFAULT 'key',
  builtin  BOOLEAN      NOT NULL DEFAULT false, -- quyền gắn với chức năng có sẵn của web, không xoá được
  position INTEGER      GENERATED ALWAYS AS IDENTITY -- thứ tự hiện trong bảng, thêm sau thì nằm dưới
);
CREATE UNIQUE INDEX permissions_name_idx ON permissions (lower(name));

INSERT INTO permissions (code, name, note, icon, builtin) VALUES
  ('dashboard', 'Xem tổng quan', 'Xem số liệu và hoạt động mới nhất của web', 'dashboard', true),
  ('places', 'Quản lý địa điểm', 'Thêm, sửa, xoá địa điểm', 'place', true),
  ('approvals', 'Phê duyệt', 'Xem và duyệt yêu cầu của khách', 'approve', true),
  ('categories', 'Quản lý danh mục', 'Sửa vai trò, thêm quyền và gán quyền', 'category', true),
  ('users', 'Quản lý người dùng', 'Xem, sửa, khoá tài khoản', 'people', true),
  ('trips', 'Lên lịch trình', 'Tạo chuyến đi của riêng mình', 'trip', true);
