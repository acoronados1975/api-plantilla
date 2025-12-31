import { Controller, Get, Post, Body, Param, Delete, UseGuards, Patch } from '@nestjs/common';
import { TarjetaxyService } from './tarjetaxy.service';
import { CoordenadaCampo } from './entities/tarjetaxy.entity';
import { AuthGuard } from '@nestjs/passport';
import { UpdateTarjetaxyDto } from '../dtos';

@Controller('coordenadas')
export class TarjetaxyController {
  constructor(private readonly tarjetaxyService: TarjetaxyService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  async create(@Body() data: Partial<CoordenadaCampo>): Promise<CoordenadaCampo> {
    return this.tarjetaxyService.create(data);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getcoordenadas')
  async findAll(): Promise<CoordenadaCampo[]> {
    return this.tarjetaxyService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<CoordenadaCampo> {
    return this.tarjetaxyService.findOne(+id);
  }

  // @UseGuards(AuthGuard('jwt'))
  // @Put(':id')
  // async update(
  //   @Param('id') id: number,
  //   @Body() data: Partial<CoordenadaCampo>,
  // ): Promise<CoordenadaCampo> {
  //   return this.tarjetaxyService.update(+id, data);
  // }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async remove(@Param('id') id: number): Promise<{ message: string }> {
    await this.tarjetaxyService.remove(+id);
    return { message: `CoordenadaCampo con id ${id} eliminada correctamente` };
  }

  @UseGuards(AuthGuard('jwt'))
    @Patch('update/:id')
    updateCoordenada(@Param('id') id: string, @Body() updateAvaleDto: UpdateTarjetaxyDto) {
      return this.tarjetaxyService.update(+id, updateAvaleDto);
    }

    
}
