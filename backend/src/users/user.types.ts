/** Thông tin cơ bản của tài khoản, admin xem được trong danh sách */
export interface Account {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  /** Mã vai trò trong bảng roles */
  role: string;
  roleName: string;
  createdAt: Date;
  /** Bị khoá từ lúc nào, null là đang hoạt động */
  lockedAt: Date | null;
}

/** Một dòng trong trang Người dùng của admin */
export interface AccountWithTrips extends Account {
  tripCount: number;
}

/** Thêm thông tin riêng tư, chỉ gửi cho chính người đó */
export interface User extends Account {
  phone: string;
  /** Dạng 2004-05-20, chưa điền thì null */
  birthday: string | null;
  gender: '' | 'male' | 'female' | 'other';
  city: string;
  bio: string;
  /** Sở thích du lịch, ví dụ ['bien', 'am-thuc'] */
  interests: string[];
  pace: '' | 'slow' | 'normal' | 'fast';
  budget: '' | 'low' | 'normal' | 'high';
  diet: string;
}

/** Thêm phần bí mật, chỉ dùng bên trong backend để kiểm tra đăng nhập */
export interface UserWithSecrets extends User {
  passwordHash: string | null;
  tokenVersion: number;
}
