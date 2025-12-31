import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CestadosrepublicaService } from './cestadosrepublica.service';
import { CreateCestadosrepublicaDto, UpdateCestadosrepublicaDto } from '../../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('cestadosrepublica')
export class CestadosrepublicaController {
  constructor(private readonly cestadosrepublicaService: CestadosrepublicaService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createCestadosrepublicaDto: CreateCestadosrepublicaDto) {
    return this.cestadosrepublicaService.create(createCestadosrepublicaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('all')
  findAll() {
    return this.cestadosrepublicaService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cestadosrepublicaService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCestadosrepublicaDto: UpdateCestadosrepublicaDto) {
    return this.cestadosrepublicaService.update(+id, updateCestadosrepublicaDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cestadosrepublicaService.remove(+id);
  }
}
