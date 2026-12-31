-- Mỗi việc (xem, thêm, sửa, xoá) là một quyền riêng, không gộp chung như trước.
-- group_name: nhóm để chia hộp Gán quyền cho dễ tìm, quyền admin tự thêm thì nằm ở "Quyền khác"
ALTER TABLE permissions ADD COLUMN group_name VARCHAR(40) NOT NULL DEFAULT 'Quyền khác';

DELETE FROM permissions WHERE builtin;
INSERT INTO permissions (group_name, code, name, note, builtin) VALUES
  ('Tổng quan', 'dashboard', 'Xem tổng quan', 'Xem số liệu và hoạt động mới nhất của web', true),
  ('Địa điểm', 'places_view', 'Xem địa điểm', 'Xem danh sách địa điểm trong trang quản lý', true),
  ('Địa điểm', 'places_add', 'Thêm địa điểm', 'Thêm địa điểm mới', true),
  ('Địa điểm', 'places_edit', 'Sửa địa điểm', 'Sửa thông tin và ảnh của địa điểm', true),
  ('Địa điểm', 'places_delete', 'Xoá địa điểm', 'Xoá hẳn địa điểm khỏi web', true),
  ('Phê duyệt', 'approvals', 'Phê duyệt', 'Xem và duyệt yêu cầu của khách', true),
  ('Người dùng', 'users_view', 'Xem người dùng', 'Xem danh sách và chi tiết tài khoản', true),
  ('Người dùng', 'users_edit', 'Sửa người dùng', 'Sửa tên, email, vai trò, đặt lại mật khẩu', true),
  ('Người dùng', 'users_lock', 'Khoá tài khoản', 'Khoá và mở khoá tài khoản', true),
  ('Vai trò', 'roles_view', 'Xem vai trò', 'Xem các vai trò và quyền được gán', true),
  ('Vai trò', 'roles_edit', 'Sửa vai trò', 'Sửa tên và mô tả của vai trò', true),
  ('Vai trò', 'roles_assign', 'Gán quyền', 'Chọn quyền cho từng vai trò', true),
  ('Quyền', 'permissions_view', 'Xem quyền', 'Xem danh sách quyền', true),
  ('Quyền', 'permissions_add', 'Thêm quyền', 'Thêm quyền mới', true),
  ('Quyền', 'permissions_edit', 'Sửa quyền', 'Sửa tên và mô tả của quyền', true),
  ('Quyền', 'permissions_delete', 'Xoá quyền', 'Xoá quyền đã thêm', true),
  ('Chuyến đi', 'trips', 'Lên lịch trình', 'Tạo chuyến đi của riêng mình', true);

-- Vai trò đang có quyền gộp thì được đủ các quyền tách ra từ nó, quyền khác giữ nguyên
WITH split (old, new) AS (VALUES
  ('places', 'places_view'), ('places', 'places_add'), ('places', 'places_edit'), ('places', 'places_delete'),
  ('users', 'users_view'), ('users', 'users_edit'), ('users', 'users_lock'),
  ('categories', 'roles_view'), ('categories', 'roles_edit'), ('categories', 'roles_assign'),
  ('categories', 'permissions_view'), ('categories', 'permissions_add'),
  ('categories', 'permissions_edit'), ('categories', 'permissions_delete')
)
UPDATE roles SET permissions = ARRAY(
  SELECT p.code::text FROM permissions p
  WHERE p.code = ANY (roles.permissions)
     OR p.code IN (SELECT new FROM split WHERE old = ANY (roles.permissions))
  ORDER BY p.builtin DESC, p.position
);
