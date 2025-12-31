import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import Brand from './entities/brand.entity';
import { CreateBrandDto, UpdateBrandDto, deleteBrandDto, FiltroBrandDto } from '../dtos';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class BrandsService {

  constructor(
    @InjectRepository(Brand) private brandRepository: Repository<Brand>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createBrandDto: CreateBrandDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newBrand = await this.brandRepository.create(createBrandDto);
      await queryRunner.manager.save(newBrand);
      await queryRunner.commitTransaction();
      return newBrand;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
    finally {
      await queryRunner.release();
    }


  }

  async findAll(filtro: FiltroBrandDto) {
    try {
      const estatus = filtro.estatus ?? [1];
      return await this.brandRepository
        .createQueryBuilder('brand')
        .select(['brand.id_brand', 'brand.nombre', 'brand.descripcion', 'brand.estatus'])
        .where('brand.estatus IN (:...estatus)', { estatus })
        .orderBy('brand.estatus', 'DESC')
        .addOrderBy('brand.nombre', 'ASC')
        .getMany()


    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async findOne(id_brand: number) {
    try {
      const post = await this.brandRepository.findOne({ where: { id_brand } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_brand);

    } catch (error) {
      if (error?.code === 400) {
        throw new HttpException(
          'Marca no encontrada',
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        'Ocurrio un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id_brand: number, updateBrandDto: UpdateBrandDto) {
    try {
      await this.brandRepository.update(id_brand, updateBrandDto);
      const updateBrand = await this.brandRepository.findOneBy({ id_brand });

      if (updateBrand) return updateBrand;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  async deleteBrand(id_brand: number, deleteBrandDto: deleteBrandDto) {
    try {
      await this.brandRepository.update(id_brand, deleteBrandDto);
      const deleteBrand = await this.brandRepository.findOneBy({ id_brand });

      if (deleteBrand) return deleteBrand;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async remove(id_brand: number) {
    try {
      const deleteResponse = await this.brandRepository.delete(id_brand);

      if (!deleteResponse.affected) {
        return "Marca no encontrada!";
      }

    } catch (error) {
      return error;
    }
  }
}
