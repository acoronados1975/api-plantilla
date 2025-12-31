import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PermisosService } from './permisos.service';
import { } from './dto/create-permiso.dto';
import { } from './dto/update-permiso.dto';
import { CreatePermisoDto, UpdatePermisoDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('permisos')
export class PermisosController {
  constructor(private readonly permisosService: PermisosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() createPermisoDto: CreatePermisoDto) {
    return this.permisosService.create(createPermisoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll() {
    return this.permisosService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.permisosService.findOne(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePermisoDto: UpdatePermisoDto) {
    return this.permisosService.update(+id, updatePermisoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.permisosService.remove(+id);
  }
}
