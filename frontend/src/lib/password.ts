/** 64 ký tự, đã bỏ mấy chữ dễ đọc nhầm như l, o, I, O, 0, 1 */
const CHARS =
  "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789@#%&*+=!";

export const PASSWORD_LEVELS = ["", "Quá ngắn", "Yếu", "Khá", "Mạnh"];

/** Độ mạnh từ 1 tới 4: càng dài và càng nhiều loại ký tự (thường, hoa, số, dấu) thì càng mạnh */
export function passwordLevel(password: string) {
  if (password.length < 8) return 1;
  const kinds = [/\p{Ll}/u, /\p{Lu}/u, /\d/, /[^\p{L}\d]/u].filter((kind) =>
    kind.test(password),
  ).length;
  return Math.min(4, Math.max(2, kinds + (password.length >= 12 ? 1 : 0)));
}

/** Mật khẩu ngẫu nhiên 14 ký tự, luôn đạt mức Mạnh */
export function randomPassword(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(14));
  const password = Array.from(bytes, (byte) => CHARS[byte % 64]).join("");
  return passwordLevel(password) === 4 ? password : randomPassword();
}
