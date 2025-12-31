import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { CuentasService } from './cuentas.service';

import { UpdateCuentaDto, CreateCuentaDto, DeleteCuentaDto, FiltroCuentaDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('cuentas')
export class CuentasController {
  constructor(private readonly cuentasService: CuentasService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createCuentaDto: CreateCuentaDto) {
    return this.cuentasService.create(createCuentaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll(@Query() filtro: FiltroCuentaDto) {
    return this.cuentasService.findAll(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getcuentasventas')
  getAllCuentasVentas(@Query() filtro: FiltroCuentaDto) {
    return this.cuentasService.getAllCuentasVentas(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cuentasService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('verificafolio/:folio')
  findFolio(@Param('folio') folio: string) {
    return this.cuentasService.finFolio(folio);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('verificacuenta/:folio')
  findCuenta(@Param('folio') cuenta: string) {
    return this.cuentasService.finCuenta(cuenta);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('cliente/:id_usuario')
  findCuentasCliente(@Query() filtro: FiltroCuentaDto, @Param('id_usuario') id_usuario: number) {
    return this.cuentasService.finCuentasCliente(id_usuario, filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('pagosdiferidos/:id_cuenta')
  findCuentasPagosCliente(@Query() filtro: FiltroCuentaDto, @Param('id_cuenta') id_cuenta: number) {
    return this.cuentasService.finCuentasPagosCliente(id_cuenta, filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update:id')
  update(@Param('id') id: string, @Body() updateCuentaDto: UpdateCuentaDto) {
    return this.cuentasService.update(+id, updateCuentaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete:id_cuenta')
  delete(@Param('id_cuenta') id_cuenta: string, @Body() deleteCuentaDto: DeleteCuentaDto) {
    return this.cuentasService.deleteCuenta(+id_cuenta, deleteCuentaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cuentasService.remove(+id);
  }
}
