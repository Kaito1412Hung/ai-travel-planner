/** "Cầu Rồng (Đà Nẵng)" → "cau-rong-da-nang" */
export const toSlug = (text: string) =>
  text
    .normalize('NFD') // tách dấu ra khỏi chữ: "ầ" → "a" + 2 dấu
    .replace(/\p{M}/gu, '') // rồi bỏ các dấu
    .toLowerCase()
    .replaceAll('đ', 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
