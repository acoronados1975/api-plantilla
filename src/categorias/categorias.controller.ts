import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CreateCategoriaDto, UpdateCategoriaDto, deleteCategoriaDto, FiltroCategoriaDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';


@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createCategoriaDto: CreateCategoriaDto) {
    return this.categoriasService.create(createCategoriaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll(@Query() filtro: FiltroCategoriaDto) {
    return this.categoriasService.findAll(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.categoriasService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update:id_categoria')
  update(@Param('id_categoria') id_categoria: number, @Body() updateCategoriaDto: UpdateCategoriaDto) {
    return this.categoriasService.update(+id_categoria, updateCategoriaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete:id_categoria')
  delete(@Param('id_categoria') id_categoria: string, @Body() deleteCategoriaDto: deleteCategoriaDto) {
    return this.categoriasService.deleteCategoria(+id_categoria, deleteCategoriaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoriasService.remove(+id);
  }
}
