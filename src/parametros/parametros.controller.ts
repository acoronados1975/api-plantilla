import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ParametrosService } from './parametros.service';
import { CreateParametroDto, UpdateParametroDto, FiltroParametroDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('parametros')
export class ParametrosController {
  constructor(private readonly parametrosService: ParametrosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createParametroDto: CreateParametroDto) {
    return this.parametrosService.create(createParametroDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getlistado')
  findAll() {
    return this.parametrosService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getactivo')
  getByEstatus(@Query() filtro: FiltroParametroDto) {
    return this.parametrosService.getById(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('findoneactive')
  getActual() {
    return this.parametrosService.findOneActive();
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateParametroDto: UpdateParametroDto) {
    return this.parametrosService.update(+id, updateParametroDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: number, @Param('id_usuario') id_usuario: number) {
    return this.parametrosService.remove(+id, +id_usuario);
  }
}
