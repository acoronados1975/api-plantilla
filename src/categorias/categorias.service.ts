import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCategoriaDto, UpdateCategoriaDto, deleteCategoriaDto, FiltroCategoriaDto } from '../dtos';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import Categorias from './entities/categorias.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class CategoriasService {


  constructor(
    @InjectRepository(Categorias) private categoriasRepository: Repository<Categorias>,
    @InjectDataSource() private dataSource: DataSource) { }

 async create(createCategoriaDto: CreateCategoriaDto) {
     const queryRunner = this.dataSource.createQueryRunner();
 
     await queryRunner.connect();
     await queryRunner.startTransaction();
 
     try {
 
       const newCategoria = await this.categoriasRepository.create(createCategoriaDto);
       await queryRunner.manager.save(newCategoria);
       await queryRunner.commitTransaction();
        return newCategoria;
     } catch (error) {
       await queryRunner.rollbackTransaction();
       throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
     }
     finally {
       await queryRunner.release();
     }
 
    
   }

  async findAll(filtro: FiltroCategoriaDto) {
    const estatus = filtro.estatus ?? [1]; 
    try {
      return await this.categoriasRepository
        .createQueryBuilder('categorias')
        .select(['categorias.id_categoria', 'categorias.nombre_categoria', 'categorias.descripcion_categoria', 'categorias.estatus'])
        .where('categorias.estatus IN (:...estatus)', { estatus })
        .orderBy('categorias.estatus','DESC')
        .addOrderBy('categorias.nombre_categoria', 'ASC')
        .getMany()

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} categoria`;
  }

   async update(id_categoria: number, updateCategoriaDto: UpdateCategoriaDto) {

     try {
       await this.categoriasRepository.update(id_categoria, updateCategoriaDto);
       const updateCategoria = await this.categoriasRepository.findOneBy({ id_categoria });
 
       if (updateCategoria) return updateCategoria;
 
     } catch (error) {
       throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
     }
   }


  async deleteCategoria(id_categoria: number, deleteBrandDto: deleteCategoriaDto) {
    try {
      await this.categoriasRepository.update(id_categoria, deleteBrandDto);
      const deleteCategoria = await this.categoriasRepository.findOneBy({ id_categoria });

      if (deleteCategoria) return deleteCategoria;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  remove(id: number) {
    return `This action removes a #${id} categoria`;
  }
}
