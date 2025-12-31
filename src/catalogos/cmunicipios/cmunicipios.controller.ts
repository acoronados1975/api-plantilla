import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CmunicipiosService } from './cmunicipios.service';
import { CreateCmunicipioDto, UpdateCmunicipioDto } from '../../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('cmunicipios')
export class CmunicipiosController {
  constructor(private readonly cmunicipiosService: CmunicipiosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createCmunicipioDto: CreateCmunicipioDto) {
    return this.cmunicipiosService.create(createCmunicipioDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  findAll() {
    return this.cmunicipiosService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('allkey/:key')
  findAllEfeKey(@Param('key') key: string) {
    return this.cmunicipiosService.findAllKey(key);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cmunicipiosService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCmunicipioDto: UpdateCmunicipioDto) {
    return this.cmunicipiosService.update(+id, updateCmunicipioDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cmunicipiosService.remove(+id);
  }
}
