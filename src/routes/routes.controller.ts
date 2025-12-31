import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { RoutesService } from './routes.service';
import { CreateRouteDto, UpdateRouteDto, deleteRouteDto, FiltroRouteDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createRouteDto: CreateRouteDto) {
    return this.routesService.create(createRouteDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll(@Query() filtro: FiltroRouteDto) {
    return this.routesService.findAll(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.routesService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update:id')
  update(@Param('id') id: string, @Body() updateRouteDto: UpdateRouteDto) {
    return this.routesService.update(+id, updateRouteDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete:id_ruta')
  delete(@Param('id_ruta') id_ruta: string, @Body() deleteBrandDto: deleteRouteDto) {
    return this.routesService.deleteRuta(+id_ruta, deleteBrandDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.routesService.remove(+id);
  }
}
