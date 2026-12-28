/** Ngày hôm nay ở Việt Nam, dạng 2026-12-25. Cùng dạng này thì so sánh chữ cũng là so sánh ngày */
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
