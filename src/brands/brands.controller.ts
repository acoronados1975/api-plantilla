import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { BrandsService } from './brands.service';
import { CreateBrandDto, deleteBrandDto, UpdateBrandDto, FiltroBrandDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createBrandDto: CreateBrandDto) {
    return this.brandsService.create(createBrandDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll(@Query() filtro: FiltroBrandDto) {
    return this.brandsService.findAll(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.brandsService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('update:id')
  update(@Param('id') id: string, @Body() updateBrandDto: UpdateBrandDto) {
    return this.brandsService.update(+id, updateBrandDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete:id_brand')
  delete(@Param('id_brand') id_brand: string, @Body() deleteBrandDto: deleteBrandDto) {
    return this.brandsService.deleteBrand(+id_brand, deleteBrandDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.brandsService.remove(+id);
  }
}
