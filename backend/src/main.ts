import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { env } from './config/env.js';
import { setupApp } from './setup-app.js';

const app = await NestFactory.create(AppModule);
setupApp(app);
await app.listen(env.PORT);
new Logger('Main').log(`Backend chạy ở http://localhost:${env.PORT}/api/health`);
