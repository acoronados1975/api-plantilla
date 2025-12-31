import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ClocalidadesService } from './clocalidades.service';
import { CreateClocalidadeDto, UpdateClocalidadeDto } from '../../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('clocalidades')
export class ClocalidadesController {
  constructor(private readonly clocalidadesService: ClocalidadesService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createClocalidadeDto: CreateClocalidadeDto) {
    return this.clocalidadesService.create(createClocalidadeDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  findAll() {
    return this.clocalidadesService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clocalidadesService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClocalidadeDto: UpdateClocalidadeDto) {
    return this.clocalidadesService.update(+id, updateClocalidadeDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clocalidadesService.remove(+id);
  }
}
