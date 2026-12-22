# Đi Đâu Đây (AI Travel Planner) — sổ tay cho Claude

Web lên lịch trình du lịch Việt Nam cho nhóm bạn bằng AI. Project thứ 2 cho CV thực tập fullstack của chủ project (project đầu: Hưng Café, `D:\CoffeeWeb`).
Chủ project đang **học web cơ bản**, lần đầu dùng NestJS và Docker → giải thích từng bước, dễ hiểu, so sánh với Express của Hưng Café khi hợp.

## Quy tắc làm việc (bắt buộc)

- **Luôn trả lời bằng tiếng Việt**, kể cả phần tóm tắt cuối và nút bấm.
- **Làm từ từ, từng bước nhỏ. Xong bước nào test xong thì commit và push bước đó**, rồi dừng cho chủ project xem.
- Chức năng mới: giải thích + ví dụ → chờ duyệt → làm → test cả chức năng cũ → tài liệu. "Chỉ hỏi thôi" = không đụng file. Giao diện mới → vẽ bản xem trước.
- Test trước khi commit: `npm run typecheck`, `lint`, `build` ở cả 2 bên, `npm test` ở backend. Push xong xem CI (khi đã có).
- Test xong thì xoá dữ liệu test mình tạo ra. Xoá dữ liệu của chủ project → liệt kê trước, chờ xác nhận.
- **Không đọc / sửa file `.env`**, không bao giờ commit `.env`, không ghi mật khẩu hay mã khoá trong chat. Chủ project tự điền `.env` theo `.env.example`.
- Xong mỗi bước → bổ sung `HUONG-DAN-TEST.md` (không đưa lên git), cuối mỗi phần có khối **📂 Code liên quan** (file mới ghi "(mới)").

## Công nghệ và cổng

| Phần | Dùng gì | Cổng |
| --- | --- | --- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS 4 | 3001 |
| Backend | NestJS 12 (chạy trên Express), zod, Vitest | 4001 |
| Database | PostgreSQL trong Docker, SQL thuần bằng `pg` (bước 2) | 5433 |

Cổng chọn khác Hưng Café (3000 / 4000 / 5432) để chạy cùng lúc được. Trình duyệt chỉ gọi `/api/*` của frontend, Next.js chuyển tiếp sang backend (`next.config.ts`).

Dev server trong `.claude/launch.json`: `travel-backend`, `travel-frontend` → Claude chạy bằng `preview_start`.

## Lưu ý kỹ thuật

- Backend là **ES module**: import file trong project phải có đuôi `.js` (VD `./health.module.js`) dù file thật là `.ts`.
- Thêm thư viện backend: dùng `npx npm@11 install <tên>` (npm 10 trên máy bị lỗi `edgesOut`). `npm ci` / `npm install` theo file khoá thì npm 10 chạy bình thường.
- `setup-app.ts` là cấu hình chung cho `main.ts` và test → thêm pipe, cookie, tiền tố... ở đó.

## Quy ước code

- Chữ trên giao diện và thông báo lỗi: tiếng Việt có dấu. Tên biến / hàm: tiếng Anh.
- Mỗi chức năng một thư mục module: `<tên>.module.ts`, `.controller.ts`, `.service.ts`.

## Lộ trình

1. Khung NestJS + Docker + tài khoản + đưa lên mạng (đang làm: xong bước 1/8)
2. Địa điểm, tìm kiếm, yêu thích, đánh giá · 3. Lịch trình làm tay, bản đồ, kéo thả · 4. AI tạo và sửa lịch trình (so giá các bên AI cho chủ project chọn trước) · 5. Chat AI, thời tiết · 6. Nhóm, realtime, bình chọn, thông báo · 7. Chia tiền · 8. Admin, thống kê · 9. Hoàn thiện, quên mật khẩu, PDF, CI đẩy image lên Docker Hub

Phần 1: ① khung project ✅ ② PostgreSQL bằng Docker + bảng users ③ đăng ký, đăng nhập, phân quyền ④ Google, hồ sơ ⑤ giao diện ⑥ test + CI ⑦ Dockerfile, bật cả web bằng 1 lệnh ⑧ đưa lên mạng

AI chỉ được chọn địa điểm trong bảng của mình, backend kiểm tra lại trước khi lưu (chống bịa).
