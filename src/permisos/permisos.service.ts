import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePermisoDto, UpdatePermisoDto } from '../dtos';
import Permisos from './entities/permiso.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class PermisosService {

  constructor(
    @InjectRepository(Permisos) private permisosRepository: Repository<Permisos>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createPermisoDto: CreatePermisoDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const newPermiso = this.permisosRepository.create(createPermisoDto);
      const savedPermiso = await queryRunner.manager.save(newPermiso);

      if (createPermisoDto.roles && Array.isArray(createPermisoDto.roles)) {
        for (const id_rol of createPermisoDto.roles) {
          await queryRunner.manager.insert('rel_rol_permiso', {
            id_rol: id_rol,
            id_per: savedPermiso.id_per,
          });
        }
      }

      await queryRunner.commitTransaction();

      return {
        message: 'Registro agregado correctamente',
        permiso: savedPermiso,
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error; // lanzar error para manejarlo en el controlador
    } finally {
      await queryRunner.release();
    }
  }


  async findAll() {
    try {
      return await this.permisosRepository
        .createQueryBuilder('permisos')
        .select(['permisos.id_per', 'permisos.nombre_permiso', 'permisos.clave', 'permisos.id_padre', 'permisos.tipo', 'permisos.estatus'])
        .orderBy(
          `CASE permisos.tipo
          WHEN 'MODULE' THEN 1
          WHEN 'GROUP' THEN 2
          WHEN 'ACTION' THEN 3
          ELSE 4
         END`, 'ASC'
        )
        .addOrderBy('permisos.id_padre', 'ASC')
        .addOrderBy('permisos.id_per', 'ASC')
        .getMany();
    } catch (error) {
      console.error(error);
      throw new HttpException('An error occurred', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findOne(id_per: number) {
    try {
      const post = await this.permisosRepository.findOne({ where: { id_per } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_per);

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

  async update(id_per: number, updatePermisoDto: UpdatePermisoDto) {
    try {
      await this.permisosRepository.update(id_per, updatePermisoDto);
      const updateUser = await this.permisosRepository.findOneBy({ id_per });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_per: number) {
    try {
      const deleteResponse = await this.permisosRepository.delete(id_per);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
