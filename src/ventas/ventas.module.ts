import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VentasService } from './ventas.service';
import { VentasController } from './ventas.controller';
import Venta from './entities/venta.entity';
import { VentaDetalle } from './entities/ventas-detalle.entity';
import { ResumenVentasSemanal } from 'src/entities/resumen-ventas-semanal.entity';
import { VistaReporteGeneralVentas } from 'src/entities/vista-reporte-general-ventas.entity';
import { ReporteVentasSemanal } from 'src/entities/ventas-5semanas.entity';
import { VentaConcepto } from './entities/venta-conceptos.entity';
import { VistaVentasSinPagos } from 'src/entities/vista-ventas-sinpagos.entity';


@Module({
  imports:[TypeOrmModule.forFeature([Venta, VentaDetalle, ResumenVentasSemanal, VistaReporteGeneralVentas, ReporteVentasSemanal, VentaConcepto, VistaVentasSinPagos])],
  controllers: [VentasController],
  providers: [VentasService],
  exports: [VentasService]
})
export class VentasModule {}
