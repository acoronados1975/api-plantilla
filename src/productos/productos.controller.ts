import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto, UpdateProductoDto, FiltroProductosDto, deleteProductoDto } from '../dtos';
import { AuthGuard } from '@nestjs/passport';


@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) { }

  @UseGuards(AuthGuard('jwt'))
  @Post('create')
  create(@Body() createProductoDto: CreateProductoDto) {
    return this.productosService.create(createProductoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('getall')
  findAll(@Query() filtro: FiltroProductosDto) {
    return this.productosService.findAll(filtro);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('stock')
  getProductosPorAgotarse() {
    return this.productosService.getProductosPorAgotarse();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productosService.findOne(+id);
  }

  

  @UseGuards(AuthGuard('jwt'))
  @Patch('update/:id_producto')
  update(@Param('id_producto') id_producto: string, @Body() updateProductoDto: UpdateProductoDto) {
    return this.productosService.updateProducto(+id_producto, updateProductoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch('delete/:id_producto')
  delete(@Param('id_producto') id_producto: number, @Body() delProductoDto: deleteProductoDto) {
    return this.productosService.deleteProduct(+id_producto, delProductoDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productosService.remove(+id);
  }
}
