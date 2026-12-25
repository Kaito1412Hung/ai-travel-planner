import bcrypt from 'bcryptjs';

/** Băm càng nhiều vòng càng khó dò, nhưng đăng nhập càng chậm */
export const BCRYPT_ROUNDS = 10;

/** Băm mật khẩu trước khi lưu, database không bao giờ giữ mật khẩu thật */
export const hashPassword = (password: string) => bcrypt.hash(password, BCRYPT_ROUNDS);
