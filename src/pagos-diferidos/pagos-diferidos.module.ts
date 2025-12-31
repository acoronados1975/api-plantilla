import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagosDiferidosService } from './pagos-diferidos.service';
import { PagosDiferidosController } from './pagos-diferidos.controller';
import PagosDiferido from './entities/pagos-diferido.entity';
import { PronosticoCobranza } from 'src/entities/pronostico-cobranza.entity';
import { ComparativaPronosticoCobrado } from 'src/entities/comparativa-pronostico-cobrado.entity';
import { ComparativaDiferidosPayments } from 'src/entities/comparativa-diferidos-payments.entity';

@Module({
  imports:[TypeOrmModule.forFeature([PagosDiferido, PronosticoCobranza, ComparativaPronosticoCobrado, ComparativaDiferidosPayments])],
  controllers: [PagosDiferidosController],
  providers: [PagosDiferidosService],
  exports: [PagosDiferidosService]
})
export class PagosDiferidosModule {}
