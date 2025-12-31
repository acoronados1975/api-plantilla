import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductAttributeDto, UpdateProductAttributeDto } from '../dtos';
import ProductAttribute from './entities/product_attribute.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class ProductAttributesService {

  constructor(
    @InjectRepository(ProductAttribute) private attributeRepository: Repository<ProductAttribute>,
    @InjectDataSource() private dataSource: DataSource) { }

  async create(createProductAttributeDto: CreateProductAttributeDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newUser = await this.attributeRepository.create(createProductAttributeDto);
      await queryRunner.manager.save(newUser);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return error;
    }
    finally {
      await queryRunner.release();
    }

    return 'Registro agregado correctamente';
  }

  async findAll() {
    try {
      return await this.attributeRepository.find({
        order: {
          id_attr: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }

  async findOne(id_attr: number) {
    try {
      const post = await this.attributeRepository.findOne({ where: { id_attr } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_attr);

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

  async update(id_attr: number, updateProductAttributeDto: UpdateProductAttributeDto) {
    try {
      await this.attributeRepository.update(id_attr, updateProductAttributeDto);
      const updateUser = await this.attributeRepository.findOneBy({ id_attr });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_attr: number) {
    try {
      const deleteResponse = await this.attributeRepository.delete(id_attr);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
