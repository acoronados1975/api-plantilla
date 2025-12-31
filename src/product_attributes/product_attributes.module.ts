import { Module } from '@nestjs/common';
import { ProductAttributesService } from './product_attributes.service';
import { ProductAttributesController } from './product_attributes.controller';
import ProductAttribute from './entities/product_attribute.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([ProductAttribute])],
  controllers: [ProductAttributesController],
  providers: [ProductAttributesService],
  exports: [ProductAttributesService]
})
export class ProductAttributesModule {}
