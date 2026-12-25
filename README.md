# Hung-Booking — AI Travel Planner

Web lên lịch trình du lịch Việt Nam cho cả nhóm bằng AI.

> Đang xây dựng. Hiện có: khung NestJS + Next.js, PostgreSQL chạy bằng Docker, trang chủ, trang khám phá địa điểm (dữ liệu mẫu), đăng ký, đăng nhập, phân quyền admin (có trang quản lý tài khoản), chặn dò mật khẩu.

## Công nghệ

| Phần | Dùng gì |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | NestJS 12, TypeScript, zod, JWT trong cookie httpOnly, Swagger |
| Database | PostgreSQL 18 chạy bằng Docker, SQL thuần (`pg`) |

## Chạy trên máy

Cần Node.js 22 trở lên và Docker.

```bash
docker compose up -d             # bật PostgreSQL ở cổng 5433
npm install --prefix backend
npm run db:migrate --prefix backend   # tạo bảng (chạy lại nhiều lần vẫn an toàn)
npm run dev --prefix backend     # http://localhost:4001/api/docs
```

Mở thêm một cửa sổ dòng lệnh khác:

```bash
npm install --prefix frontend
npm run dev --prefix frontend    # http://localhost:3001
```

Tạo admin đầu tiên: chép `backend/.env.example` thành `backend/.env`, điền `ADMIN_EMAIL` và `ADMIN_PASSWORD`, backend khởi động sẽ tự tạo. Muốn nâng một tài khoản đã đăng ký lên admin:

```bash
npm run make-admin --prefix backend -- email@cua-ban.com
```

## Kiểm tra code

| Lệnh | Backend | Frontend |
| --- | --- | --- |
| `npm run typecheck` | ✓ | ✓ |
| `npm run lint` | ✓ | ✓ |
| `npm run build` | ✓ | ✓ |
| `npm test` | ✓ | |
