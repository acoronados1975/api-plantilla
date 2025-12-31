import { Module } from '@nestjs/common';
import { CcoloniasService } from './ccolonias.service';
import { CcoloniasController } from './ccolonias.controller';
import Ccolonia from './entities/ccolonia.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Ccolonia])],
  controllers: [CcoloniasController],
  providers: [CcoloniasService],
  exports: [CcoloniasService]
})
export class CcoloniasModule {}
