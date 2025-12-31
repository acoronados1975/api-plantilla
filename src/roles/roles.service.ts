import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateRoleDto, UpdateRoleDto, deleteRolDto } from '../dtos';
import Roles from './entities/role.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import Rel_rol_permiso from 'src/permisos/entities/rel_rol_permiso.entity';

@Injectable()
export class RolesService {

  constructor(
    @InjectRepository(Roles) private rolesRepository: Repository<Roles>,
    @InjectRepository(Rel_rol_permiso) private rel_rol_permiso: Repository<Rel_rol_permiso>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createRoleDto: CreateRoleDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Crear el rol principal
      const newRol = this.rolesRepository.create({
        nombre_rol: createRoleDto.nombre_rol,
        descripcion: createRoleDto.descripcion || null,
        estatus: createRoleDto.estatus || 1,
        created_by: createRoleDto.created_by
      });

      await queryRunner.manager.save(newRol);

      // Si hay permisos asociados, insertarlos en la tabla rel_rol_permiso
      if (createRoleDto.permisos && createRoleDto.permisos.length > 0) {
        const relPermisos = createRoleDto.permisos.map((id_per: number) => {
          return queryRunner.manager.create(Rel_rol_permiso, {
            id_rol: newRol.id_rol,
            id_per: id_per
          });
        });

        for (const rel of relPermisos) {
          await queryRunner.manager.save(rel);
        }
      }

      await queryRunner.commitTransaction();
      return newRol;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrió un error al crear el rol', HttpStatus.INTERNAL_SERVER_ERROR);
    } finally {
      await queryRunner.release();
    }
  }


  async findAll() {
    try {
      return await this.rolesRepository
        .createQueryBuilder('roles')
        .leftJoinAndSelect('roles.rel_rol_permiso', 'rel_rol_permiso')
        .leftJoinAndSelect('rel_rol_permiso.permisos', 'permisos')
        .select(['roles.id_rol', 'roles.nombre_rol', 'roles.descripcion', 'roles.estatus'])
        .addSelect(['rel_rol_permiso.id_rol', 'rel_rol_permiso.id_per'])
        .addSelect(['permisos.id_per', 'permisos.nombre_permiso', 'permisos.clave', 'permisos.id_padre', 'permisos.tipo', 'permisos.estatus'])
        .getMany()

    } catch (error) {
      throw new HttpException(
        'Ocurrió un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }



  async findOne(id_rol: number) {
    try {
      const post = await this.rolesRepository.findOne({ where: { id_rol } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_rol);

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

  async update(id_rol: number, updateRoleDto: UpdateRoleDto) {
    const queryRunner = this.rolesRepository.manager.connection.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // 1. Actualizamos los datos básicos del rol
      await queryRunner.manager.update(Roles, id_rol, {
        nombre_rol: updateRoleDto.nombre_rol,
        descripcion: updateRoleDto.descripcion,
        estatus: updateRoleDto.estatus,
        update_by: updateRoleDto.update_by,
      });

      // 2. Eliminamos los permisos anteriores
      await queryRunner.manager.delete(Rel_rol_permiso, { id_rol });

      // 3. Insertamos los permisos nuevos
      if (updateRoleDto.permisos && updateRoleDto.permisos.length > 0) {
        const permisosToInsert = updateRoleDto.permisos.map((id_per) => ({
          id_rol,
          id_per,
        }));

        await queryRunner.manager
          .createQueryBuilder()
          .insert()
          .into(Rel_rol_permiso)
          .values(permisosToInsert)
          .execute();
      }

      await queryRunner.commitTransaction();

      // 4. Retornamos el rol actualizado con sus permisos
      return await this.rolesRepository.findOne({
        where: { id_rol },
        relations: ['rel_rol_permiso', 'rel_rol_permiso.permisos'],
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException(
        'Error al actualizar el rol: ' + error.message,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    } finally {
      await queryRunner.release();
    }
  }


  async deleteRol(id_rol: number, deleteRolDto: deleteRolDto) {
    try {
      await this.rolesRepository.update(id_rol, deleteRolDto);
      const deleteRol = await this.rolesRepository.findOneBy({ id_rol });

      if (deleteRol) return deleteRol;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async remove(id_rol: number) {
    try {
      const deleteResponse = await this.rolesRepository.delete(id_rol);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
