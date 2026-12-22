# Đi Đâu Đây — AI Travel Planner

Web lên lịch trình du lịch Việt Nam cho cả nhóm bằng AI.

> Đang xây dựng. Hiện có: khung NestJS + Next.js, frontend gọi được backend.

## Công nghệ

| Phần | Dùng gì |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | NestJS 12, TypeScript, zod |

## Chạy trên máy

Cần Node.js 22 trở lên. Mở 2 cửa sổ dòng lệnh:

```bash
npm install --prefix backend
npm run dev --prefix backend     # http://localhost:4001/api/health
```

```bash
npm install --prefix frontend
npm run dev --prefix frontend    # http://localhost:3001
```

## Kiểm tra code

| Lệnh | Backend | Frontend |
| --- | --- | --- |
| `npm run typecheck` | ✓ | ✓ |
| `npm run lint` | ✓ | ✓ |
| `npm run build` | ✓ | ✓ |
| `npm test` | ✓ | |
