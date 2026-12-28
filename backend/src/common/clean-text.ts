/**
 * Dọn chữ một dòng: bỏ khoảng trắng thừa và ký tự điều khiển (\p{Cc}, database không nhận).
 * NFC: có máy gõ "ầ" thành 3 ký tự rời, gộp lại thì mới so được
 */
export const cleanText = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[\s\p{Cc}]+/gu, ' ')
    .trim();

/** Như trên nhưng giữ lại chỗ xuống dòng, dành cho ô ghi chú */
export const cleanLines = (text: string) =>
  text
    .split(/\r\n|\r|\n/)
    .map(cleanText)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
