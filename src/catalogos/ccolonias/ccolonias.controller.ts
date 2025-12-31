import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CcoloniasService } from './ccolonias.service';
import { CreateCcoloniaDto, UpdateCcoloniaDto } from '../../dtos';
import { AuthGuard } from '@nestjs/passport';

@Controller('ccolonias')
export class CcoloniasController {
  constructor(private readonly ccoloniasService: CcoloniasService) {}

  @UseGuards(AuthGuard('jwt')) 
  @Post()
  create(@Body() createCcoloniaDto: CreateCcoloniaDto) {
    return this.ccoloniasService.create(createCcoloniaDto);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Get('all')
  findAll() {
    return this.ccoloniasService.findAll();
  }

  @UseGuards(AuthGuard('jwt')) 
  @Get('allkey/:efe_key/:catalog_key')
  findAllKey(@Param('efe_key') efe_key: string, @Param('catalog_key') catalog_key: string) {
    return this.ccoloniasService.findAllKey(efe_key, catalog_key);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Get('getcoloniascp/:cp')
  findOneColCP(@Param('cp') cp: string) {
    return this.ccoloniasService.findAllCP(cp);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Get('coloniasid/:estado/:municipio')
  findOne(@Param('estado') estado: string, @Param('municipio') municipio: string) {
    return this.ccoloniasService.findOne(estado, municipio);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCcoloniaDto: UpdateCcoloniaDto) {
    return this.ccoloniasService.update(+id, updateCcoloniaDto);
  }

  @UseGuards(AuthGuard('jwt')) 
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ccoloniasService.remove(+id);
  }
}
