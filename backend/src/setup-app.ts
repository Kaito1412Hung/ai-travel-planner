import type { INestApplication } from '@nestjs/common';

/** Cấu hình chung cho cả lúc chạy thật (main.ts) và lúc test, để hai bên giống nhau */
export function setupApp(app: INestApplication) {
  app.setGlobalPrefix('api'); // mọi đường dẫn bắt đầu bằng /api
  app.enableShutdownHooks(); // tắt server thì đóng kết nối đàng hoàng
}
