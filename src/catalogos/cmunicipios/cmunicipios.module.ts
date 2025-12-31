import { Module } from '@nestjs/common';
import { CmunicipiosService } from './cmunicipios.service';
import { CmunicipiosController } from './cmunicipios.controller';
import Cmunicipio from './entities/cmunicipio.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Cmunicipio])],
  controllers: [CmunicipiosController],
  providers: [CmunicipiosService],
   exports: [CmunicipiosService]
})
export class CmunicipiosModule {}
