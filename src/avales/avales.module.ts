import { Module } from '@nestjs/common';
import { AvalesService } from './avales.service';
import { AvalesController } from './avales.controller';
import Aval from './entities/avale.entity';
import Usuarios from 'src/usuarios/entities/usuario.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Aval, Usuarios])],
  controllers: [AvalesController],
  providers: [AvalesService],
   exports: [AvalesService]
})
export class AvalesModule {}
