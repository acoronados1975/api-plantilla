import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import Roles from './entities/role.entity';
import Rel_rol_permiso from 'src/permisos/entities/rel_rol_permiso.entity';
import Permisos from 'src/permisos/entities/permiso.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Roles, Rel_rol_permiso, Permisos])],
  controllers: [RolesController],
  providers: [RolesService],
  exports: [RolesService]
})
export class RolesModule {}
