
import { Module } from '@nestjs/common';
import { ParametrosService } from './parametros.service';
import { ParametrosController } from './parametros.controller';
import Parametro from './entities/parametro.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Parametro])],
  controllers: [ParametrosController],
  providers: [ParametrosService],
  exports: [ParametrosService]
})
export class ParametrosModule {}
