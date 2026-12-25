import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { UsersModule } from '../users/users.module.js';
import { AvatarsController } from './avatars.controller.js';
import { ProfileController } from './profile.controller.js';

@Module({ imports: [AuthModule, UsersModule], controllers: [ProfileController, AvatarsController] })
export class ProfileModule {}
