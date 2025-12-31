import { Module } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import Producto from './entities/producto.entity';
import ProductAttribute from 'src/product_attributes/entities/product_attribute.entity';
import { ProductosPorAgotarse } from 'src/entities/productos-stock.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([Producto, ProductAttribute, ProductosPorAgotarse])],
  controllers: [ProductosController],
  providers: [ProductosService],
  exports: [ProductosService]
})
export class ProductosModule {}
