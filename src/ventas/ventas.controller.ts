import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { VentasService } from './ventas.service';
import { ResumenVentasSemanal } from 'src/entities/resumen-ventas-semanal.entity';
import { VistaReporteGeneralVentas } from 'src/entities/vista-reporte-general-ventas.entity';
import { ReporteVentasSemanal } from 'src/entities/ventas-5semanas.entity';
import { VistaVentasSinPagos } from 'src/entities/vista-ventas-sinpagos.entity';

import { CreateVentaDto, UpdateVentaDto, FiltroVentaDto, CreateVentaConceptoDto, UpdateVentaConceptoDto, cancelVentaDto } from '../dtos';

@Controller('ventas')
export class VentasController {
  constructor(private readonly ventasService: VentasService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createVentaDto: CreateVentaDto) {
    return this.ventasService.create(createVentaDto);
  }

  @Post('createconcepto')
  async createConcepto(@Body() createConceptoDto: CreateVentaConceptoDto | CreateVentaConceptoDto[]) {
    return this.ventasService.createConceptos(createConceptoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll() {
    return this.ventasService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('semanal')
  async getResumenSemanal(): Promise<ResumenVentasSemanal[]> {
    return this.ventasService.obtenerResumenSemanal();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('vistageneral')
  async getVistaReporteGeneralVentas(): Promise<VistaReporteGeneralVentas[]> {
    return this.ventasService.reporteGeneralVentas();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('ventasultimassem')
  async getVistaVentasUltimasSemanas(): Promise<ReporteVentasSemanal[]> {
    return this.ventasService.reporteVentasUltimasSemanas();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('ventasnopagos')
  async getVentasSinPagos(): Promise<VistaVentasSinPagos[]> {
    return this.ventasService.vistaVentasSinPagos();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ventasService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getventaid/:id_venta')
  getVentaId(@Param('id_venta') id_venta: number) {
    return this.ventasService.getVentaId(+id_venta);
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('getconceptosvta/:id_venta')
  getConceptosVta(@Param('id_venta') id_venta: number) {
    return this.ventasService.getConceptosVentaId(+id_venta);
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('ventadetalle/:id_venta')
  getPagosDiferidos(@Param('id_venta') id_venta: number) {
    return this.ventasService.getVentaDetalle(+id_venta);
  }


  // @Get('cliente/:id_usuario')
  // findCuentasCliente(@Query() filtro: FiltroCuentaDto, @Param('id_usuario') id_usuario: number) {
  //   return this.cuentasService.finCuentasCliente(id_usuario, filtro);
  // }

  @UseGuards(AuthGuard('jwt'))
  @Get('getventascliente/:id_usuario')
  getCuentasCliente(@Query() filtro: FiltroVentaDto, @Param('id_usuario') id_usuario: number) {
    return this.ventasService.finVentasCliente(id_usuario, filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVentaDto: UpdateVentaDto) {
    return this.ventasService.update(+id, updateVentaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('updateconcepto/:id_concepto')
  updateConcepto(@Param('id_concepto') id_concepto: string, @Body() updateConceptoDto: UpdateVentaConceptoDto) {
    return this.ventasService.updateConcepto(+id_concepto, updateConceptoDto);
  }


  @UseGuards(AuthGuard('jwt'))
  @Patch('deleteconcepto/:id_concepto')
  async deleteConcepto(
    @Param('id_concepto') id_concepto: string,
    @Body('updated_by') updated_by: number
  ) {
    return await this.ventasService.deleteConcepto(+id_concepto, updated_by);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('cancel/:id_venta')
  cancelVenta(@Param('id_venta') id_venta: number, @Body() canVentaDto: cancelVentaDto) {
    return this.ventasService.cancelVenta(+id_venta, canVentaDto);
  }


  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ventasService.remove(+id);
  }




}
