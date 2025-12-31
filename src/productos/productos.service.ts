import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductoDto, UpdateProductoDto, FiltroProductosDto, deleteProductoDto } from '../dtos';
import Producto from './entities/producto.entity';
import ProductAttribute from 'src/product_attributes/entities/product_attribute.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import { ProductosPorAgotarse } from 'src/entities/productos-stock.entity';

@Injectable()
export class ProductosService {

  constructor(
    @InjectRepository(Producto) private productRepository: Repository<Producto>,
    @InjectRepository(ProductAttribute) private attributeRepository: Repository<ProductAttribute>,
    @InjectRepository(ProductosPorAgotarse) private stockRepository: Repository<ProductosPorAgotarse>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createProductoDto: CreateProductoDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { productAttribute, ...productoData } = createProductoDto;

      // Crear entidad Producto sin atributos aún
      const newProduct = this.productRepository.create(productoData);

      // Guardar producto
      const savedProduct = await queryRunner.manager.save(newProduct);

      // Si hay atributos, los creamos vinculando la relación
      if (productAttribute && productAttribute.length > 0) {
        const attrEntities = productAttribute.map(attr =>
          this.attributeRepository.create({
            ...attr,
            productoAttr: savedProduct, // Relación por objeto
          })
        );

        await queryRunner.manager.save(attrEntities);
      }

      await queryRunner.commitTransaction();
      return newProduct;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new Error(`Error al crear producto: ${error.message}`);
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(filtro: FiltroProductosDto) {

    const estatus = filtro.estatus ?? [1];

    try {
      return await this.productRepository
        .createQueryBuilder('productos')
        .leftJoinAndSelect('productos.categorias', 'categorias')
        .leftJoinAndSelect('productos.brand', 'brand')
        .leftJoinAndSelect('productos.productImage', 'productImage')
        .leftJoinAndSelect('productos.productAttribute', 'productAttribute')
        .select(['productos.id_producto', 'productos.nombre_producto', 'productos.descripcion_producto', 'productos.id_categoria', 'productos.cantidad_por_unidad', 'productos.precio_unitario', 'productos.stock', 'productos.unidades_orden', 'productos.stock_minimo', 'productos.estatus', 'productos.id_brand'])
        .addSelect(['categorias.id_categoria', 'categorias.nombre_categoria', 'categorias.descripcion_categoria', 'categorias.estatus'])
        .addSelect(['brand.id_brand', 'brand.nombre', 'brand.descripcion', 'brand.estatus'])
        .addSelect(['productImage.id_pimage', 'productImage.id_producto', 'productImage.url', 'productImage.is_main', 'productImage.descripcion', 'productImage.estatus'])
        .addSelect(['productAttribute.id_attr', 'productAttribute.id_producto', 'productAttribute.attribute_key', 'productAttribute.attribute_value', 'productAttribute.estatus'])
        .where('productos.estatus IN (:...estatus)', { estatus })
        .orderBy(`CASE 
    WHEN productos.estatus = 1 THEN 1
    WHEN productos.estatus = 2 THEN 2
    WHEN productos.estatus = 0 THEN 3
    ELSE 4
  END`, 'ASC')
        .addOrderBy('productos.nombre_producto', 'ASC')
        .getMany()
    } catch (error) {
      console.log(error);
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async findOne(id_producto: number) {
    try {
      const post = await this.productRepository.findOne({ where: { id_producto } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_producto);

    } catch (error) {
      if (error?.code === 400) {
        throw new HttpException(
          'User with that email already exists',
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        'Ocurrio un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }


  async getProductosPorAgotarse(): Promise<ProductosPorAgotarse[]> {
    try {
      return await this.stockRepository.find();
    } catch (error) {
      console.error('Error en getProductosPorAgotarse:', error);

      throw new HttpException(
        'Error consultando productos por agotarse',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }


  async updateProducto(id: number, updateProductoDto: UpdateProductoDto): Promise<any> {

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { productAttribute, ...productoData } = updateProductoDto;

      // Verificar si el producto existe
      const existingProduct = await this.productRepository.findOne({ where: { id_producto: id } });
      if (!existingProduct) {
        throw new Error(`Producto con ID ${id} no encontrado`);
      }

      // Actualizar datos del producto
      await queryRunner.manager.update(this.productRepository.target, id, productoData);

      // Si se envían atributos, se actualizan
      if (productAttribute && productAttribute.length > 0) {
        // Eliminar atributos anteriores (puedes cambiar esto por un merge si prefieres)
        await queryRunner.manager.delete(this.attributeRepository.target, { id_producto: id });

        // Crear nuevos atributos vinculados al producto
        const attrEntities = productAttribute.map(attr =>
          this.attributeRepository.create({
            ...attr,
            id_producto: id,
          })
        );

        await queryRunner.manager.save(attrEntities);
      }

      await queryRunner.commitTransaction();

      return { message: 'Producto actualizado correctamente' };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new Error(`Error al actualizar producto: ${error.message}`);
    } finally {
      await queryRunner.release();
    }
  }



  // async update(id_producto: number, updateProductoDto: UpdateProductoDto) {
  //   try {
  //     await this.productRepository.update(id_producto, updateProductoDto);
  //     const updateUser = await this.productRepository.findOneBy({ id_producto });

  //     if (updateUser) return updateUser;

  //   } catch (error) {
  //     return error;
  //   }
  // }

  async remove(id_producto: number) {
    try {
      const deleteResponse = await this.productRepository.delete(id_producto);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }


  async deleteProduct(id_producto: number, deleteProductoDto: deleteProductoDto) {

    try {
      await this.productRepository.update(id_producto, deleteProductoDto);
      const deleteProduct = await this.productRepository.findOneBy({ id_producto });

      if (deleteProduct) return deleteProduct;

    } catch (error) {
      console.log(error);
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



}
