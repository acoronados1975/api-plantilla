import { Module } from '@nestjs/common';
import { PermisosService } from './permisos.service';
import { PermisosController } from './permisos.controller';
import Permisos from './entities/permiso.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Permisos])],
  controllers: [PermisosController],
  providers: [PermisosService],
  exports: [PermisosService]
})
export class PermisosModule {}
