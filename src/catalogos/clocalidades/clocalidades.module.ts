import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClocalidadesService } from './clocalidades.service';
import { ClocalidadesController } from './clocalidades.controller';
import Clocalidades from './entities/clocalidade.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Clocalidades])],
  controllers: [ClocalidadesController],
  providers: [ClocalidadesService],
  exports: [ClocalidadesService]
})
export class ClocalidadesModule {}
