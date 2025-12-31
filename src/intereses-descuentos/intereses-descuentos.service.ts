import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import InteresesDescuento from './entities/intereses-descuento.entity';
import { CreateInteresesDescuentoDto, UpdateInteresesDescuentoDto } from '../dtos';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class InteresesDescuentosService {

  constructor(
    @InjectRepository(InteresesDescuento) private interesesRepository: Repository<InteresesDescuento>,
    @InjectDataSource() private dataSource: DataSource) { }

  async create(createInteresesDescuentoDto: CreateInteresesDescuentoDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newUser = await this.interesesRepository.create(createInteresesDescuentoDto);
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
      return await this.interesesRepository.find({
        order: {
          id_penalizacion: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }

  async findOne(id_penalizacion: number) {
    try {
      const post = await this.interesesRepository.findOne({ where: { id_penalizacion } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_penalizacion);

    } catch (error) {
      if (error?.code === 400) {
        throw new HttpException(
          'Registro no encontrado',
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        'Ocurrio un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id_penalizacion: number, updateInteresesDescuentoDto: UpdateInteresesDescuentoDto) {
    try {
      await this.interesesRepository.update(id_penalizacion, updateInteresesDescuentoDto);
      const updateUser = await this.interesesRepository.findOneBy({ id_penalizacion });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_penalizacion: number) {
    try {
      const deleteResponse = await this.interesesRepository.delete(id_penalizacion);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }

}
