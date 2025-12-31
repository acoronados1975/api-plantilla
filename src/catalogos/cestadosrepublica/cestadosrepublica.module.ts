import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CestadosrepublicaService } from './cestadosrepublica.service';
import { CestadosrepublicaController } from './cestadosrepublica.controller';
import Cestadosrepublica from './entities/cestadosrepublica.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Cestadosrepublica])],
  controllers: [CestadosrepublicaController],
  providers: [CestadosrepublicaService],
  exports: [CestadosrepublicaService]
})
export class CestadosrepublicaModule {}
