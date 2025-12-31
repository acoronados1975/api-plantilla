import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { InteresesDescuentosService } from './intereses-descuentos.service';
import { CreateInteresesDescuentoDto, UpdateInteresesDescuentoDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('intereses-descuentos')
export class InteresesDescuentosController {
  constructor(private readonly interesesDescuentosService: InteresesDescuentosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createInteresesDescuentoDto: CreateInteresesDescuentoDto) {
    return this.interesesDescuentosService.create(createInteresesDescuentoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.interesesDescuentosService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.interesesDescuentosService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInteresesDescuentoDto: UpdateInteresesDescuentoDto) {
    return this.interesesDescuentosService.update(+id, updateInteresesDescuentoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.interesesDescuentosService.remove(+id);
  }
}
