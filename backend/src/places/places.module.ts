import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { AdminPlacesController } from './admin-places.controller.js';
import { PlacePhotosController } from './place-photos.controller.js';
import { PlacePhotosService } from './place-photos.service.js';
import { PlacesController } from './places.controller.js';
import { PlacesService } from './places.service.js';

@Module({
  imports: [AuthModule],
  controllers: [PlacesController, AdminPlacesController, PlacePhotosController],
  providers: [PlacesService, PlacePhotosService],
})
export class PlacesModule {}
