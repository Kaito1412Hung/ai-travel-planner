import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';

/** exports: cho module khác (AuthModule) dùng UsersService */
@Module({ providers: [UsersService], exports: [UsersService] })
export class UsersModule {}
