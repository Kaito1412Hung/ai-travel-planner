/** Bỏ dấu và viết thường: "Đà Nẵng" → "da nang", để gõ không dấu vẫn tìm ra */
export function plain(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");
}
