import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { AvalesService } from './avales.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateAvaleDto, UpdateAvaleDto, FiltroAvalesDto, DeleteAvaleDto } from '../dtos';

@Controller('avales')
export class AvalesController {
  constructor(private readonly avalesService: AvalesService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createAvaleDto: CreateAvaleDto) {
    return this.avalesService.create(createAvaleDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getavales')
  findAll(@Query() filtro: FiltroAvalesDto) {
    return this.avalesService.findAllAvales(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.avalesService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update/:id_aval')
  update(@Param('id_aval') id_aval: string, @Body() updateAvaleDto: UpdateAvaleDto) {
    return this.avalesService.update(+id_aval, updateAvaleDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.avalesService.remove(+id);
  }


  @Patch('delete/:id_usuario')
  delete(@Param('id_usuario') id_usuario: number, @Body() deleteUsuarioDto: DeleteAvaleDto) {
    return this.avalesService.deleteAval(+id_usuario, deleteUsuarioDto);
  }
}
