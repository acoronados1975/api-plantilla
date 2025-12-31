import { Module } from '@nestjs/common';
import { TarjetaxyService } from './tarjetaxy.service';
import { TarjetaxyController } from './tarjetaxy.controller';
import { CoordenadaCampo } from './entities/tarjetaxy.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([CoordenadaCampo])],
  controllers: [TarjetaxyController],
  providers: [TarjetaxyService],
})
export class TarjetaxyModule { }
