import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import Aval from './entities/avale.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { CreateAvaleDto, UpdateAvaleDto, FiltroAvalesDto, DeleteAvaleDto } from '../dtos';

@Injectable()
export class AvalesService {

  constructor(
    @InjectRepository(Aval) private avalRepository: Repository<Aval>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createUsuarioDto: CreateAvaleDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();


    const usuarioConPassword = {
      ...createUsuarioDto,
      cliente: { id_usuario: createUsuarioDto.clienteIdUsuario }
    };

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const newUser = this.avalRepository.create(usuarioConPassword);
      await queryRunner.manager.save(newUser);
      await queryRunner.commitTransaction();

      return newUser;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrió un error', HttpStatus.INTERNAL_SERVER_ERROR);
    } finally {
      await queryRunner.release();
    }
  }



  async findAllAvales(filtro: FiltroAvalesDto): Promise<any[]> {
    const estatus = filtro.estatus ?? [1];

    try {
      return await this.avalRepository
        .createQueryBuilder('avales')
        .select([
          'avales.id_aval',
          'avales.nombre',
          'avales.primer_apellido',
          'avales.segundo_apellido',
          'avales.telefono',
          'avales.direccion',
          'avales.relacion',
          'avales.estatus',
          'avales.created_by',
          'avales.created_at',
          'avales.update_by',
          'avales.updated_at',
          'avales.delete_by',
          'avales.deleteAt',
          'avales.clienteIdUsuario',
        ])
        .addSelect([
          'usuarios.id_usuario',
          'usuarios.nombre',
          'usuarios.primer_apellido',
          'usuarios.segundo_apellido',
          'usuarios.perfil',
        ])
        .innerJoin('avales.cliente', 'usuarios')
        .where('avales.estatus IN (:...estatus)', { estatus })
        .orderBy('usuarios.primer_apellido', 'ASC')
        .addOrderBy('usuarios.segundo_apellido', 'ASC')
        .addOrderBy('usuarios.nombre', 'ASC')
        .getMany();
    } catch (error) {
      throw new HttpException(
        'Ocurrió un error al obtener los avales',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }



  findOne(id: number) {
    return `This action returns a #${id} avale`;
  }

  async update(id: number, updateAvaleDto: UpdateAvaleDto): Promise<Aval> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Buscamos si existe el aval
      const aval = await this.avalRepository.findOne({ where: { id_aval: id } });

      if (!aval) {
        throw new HttpException('Aval no encontrado', HttpStatus.NOT_FOUND);
      }

      // Actualizamos con los nuevos valores
      const updatedAval = this.avalRepository.merge(aval, {
        ...updateAvaleDto,
        cliente: updateAvaleDto.clienteIdUsuario
          ? { id_usuario: updateAvaleDto.clienteIdUsuario }
          : aval.cliente,
      });

      await queryRunner.manager.save(updatedAval);
      await queryRunner.commitTransaction();

      return updatedAval;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(
        'Error al actualizar el aval',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    } finally {
      await queryRunner.release();
    }
  }


  remove(id: number) {
    return `This action removes a #${id} avale`;
  }


  async deleteAval(id_aval: number, deleteAvaleDto: DeleteAvaleDto) {
    try {

      await this.avalRepository.update(id_aval, {
        delete_by: deleteAvaleDto.delete_by,
        estatus: 0
      });

      const deletedAval = await this.avalRepository.findOneBy({ id_aval });

      if (deletedAval) return deletedAval;

      throw new HttpException('Aval no encontrado', HttpStatus.NOT_FOUND);
    } catch (error) {
      console.log(error);
      throw new HttpException(
        'Ocurrió un error al eliminar el aval',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }




}
