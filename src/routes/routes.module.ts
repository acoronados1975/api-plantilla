import { Module } from '@nestjs/common';
import { RoutesService } from './routes.service';
import { RoutesController } from './routes.controller';
import Route from './entities/route.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import Ccolonia from 'src/catalogos/ccolonias/entities/ccolonia.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Route, Ccolonia])],
  controllers: [RoutesController],
  providers: [RoutesService],
  exports: [RoutesService]
})
export class RoutesModule {}
