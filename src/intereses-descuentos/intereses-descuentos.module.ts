import { Module } from '@nestjs/common';
import { InteresesDescuentosService } from './intereses-descuentos.service';
import { InteresesDescuentosController } from './intereses-descuentos.controller';
import InteresesDescuento from './entities/intereses-descuento.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([InteresesDescuento])],
  controllers: [InteresesDescuentosController],
  providers: [InteresesDescuentosService],
  exports: [InteresesDescuentosService]
})
export class InteresesDescuentosModule {}
