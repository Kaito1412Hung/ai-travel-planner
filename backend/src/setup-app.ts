import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AUTH_COOKIE } from './auth/auth.cookie.js';

/** Cấu hình chung cho cả lúc chạy thật (main.ts) và lúc test, để hai bên giống nhau */
export function setupApp(app: INestApplication) {
  app.setGlobalPrefix('api'); // mọi đường dẫn bắt đầu bằng /api
  app.use(cookieParser()); // đọc cookie vào req.cookies
  app.enableShutdownHooks(); // tắt server thì đóng kết nối đàng hoàng

  // Trang tài liệu + bấm thử API: /api/docs
  const config = new DocumentBuilder()
    .setTitle('Hung-Booking API')
    .setDescription('API của web lên lịch trình du lịch bằng AI')
    .addCookieAuth(AUTH_COOKIE)
    .build();
  SwaggerModule.setup('api/docs', app, () => SwaggerModule.createDocument(app, config));
}
