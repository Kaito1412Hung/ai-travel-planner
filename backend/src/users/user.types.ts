/** Thông tin người dùng được phép gửi ra ngoài (không có mật khẩu đã băm) */
export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

/** Thêm phần bí mật, chỉ dùng bên trong backend để kiểm tra đăng nhập */
export interface UserWithSecrets extends User {
  passwordHash: string | null;
  tokenVersion: number;
}
