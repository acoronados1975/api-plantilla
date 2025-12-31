import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PagosDiferidosService } from './pagos-diferidos.service';
import { CreatePagosDiferidoDto, UpdatePagosDiferidoDto, cancelPagosDiferidosDto } from '../dtos';
import { PronosticoCobranza } from 'src/entities/pronostico-cobranza.entity';
import { ComparativaPronosticoCobrado } from 'src/entities/comparativa-pronostico-cobrado.entity';
import { ComparativaDiferidosPayments } from 'src/entities/comparativa-diferidos-payments.entity';


@Controller('pagos-diferidos')
export class PagosDiferidosController {
  constructor(private readonly pagosDiferidosService: PagosDiferidosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createPagosDiferidoDto: CreatePagosDiferidoDto) {
    return this.pagosDiferidosService.create(createPagosDiferidoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.pagosDiferidosService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('pronosticosemanal')
  async getPronosticoCobranza(): Promise<PronosticoCobranza[]> {
    return this.pagosDiferidosService.pronosticoCobranzaSemanal();
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('comparativasemanal')
  async ComparativaPronostico(): Promise<ComparativaPronosticoCobrado[]> {
    return this.pagosDiferidosService.ComparativaPronostico();
  }


   @UseGuards(AuthGuard('jwt'))
  @Get('comparativadiferidospagos')
  async ComparativaDiferidosPagos(): Promise<ComparativaDiferidosPayments[]> {
    return this.pagosDiferidosService.ComparativaDiferidosPayments();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pagosDiferidosService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('pagosdiferidos/:id_venta')
  getPagosDiferidos(@Param('id_venta') id_venta: string) {
    return this.pagosDiferidosService.finVentasPagosDiferidos(+id_venta);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('cancelpagos/:id_venta')
  cancelPagosDiferidos(@Param('id_venta') id_venta: number, @Body() cancelPagosDto: cancelPagosDiferidosDto) {
    return this.pagosDiferidosService.cancelPagosDiferidos(+id_venta, cancelPagosDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePagosDiferidoDto: UpdatePagosDiferidoDto) {
    return this.pagosDiferidosService.update(+id, updatePagosDiferidoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pagosDiferidosService.remove(+id);
  }
}
