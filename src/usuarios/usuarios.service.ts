import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import Usuarios from './entities/usuario.entity';
import * as bcrypt from 'bcrypt';
import { Express } from 'express';
import LocalFilesService from 'src/local-files/local-files.service';
import LocalFile from './entities/localfile.entity';
import { CreateUsuarioDto, UpdateUsuarioDto, SelectUsuariosDto, deleteUsuarioDto } from '../dtos';
import UsuarioNotFoundException from './exceptions/usuarioNotFound.exception';
import { FiltroUsuarioDto } from '../dtos';

@Injectable()
export class UsuariosService {

  constructor(
    @InjectRepository(Usuarios) private usuariosRepository: Repository<Usuarios>,
    @InjectDataSource() private dataSource: DataSource, @InjectRepository(LocalFile)
    private localFilesRepository: Repository<LocalFile>, private localFilesService: LocalFilesService,) { }

  async create(createUsuarioDto: CreateUsuarioDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    const hashedPassword = await bcrypt.hash(createUsuarioDto.password, 10);

    const usuarioConPassword = {
      ...createUsuarioDto,
      password: hashedPassword
    };

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const newUser = this.usuariosRepository.create(usuarioConPassword);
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



  async findAll(filtro: FiltroUsuarioDto): Promise<SelectUsuariosDto[]> {
    const estatus = filtro.estatus ?? [1];
    const perfil = filtro.perfil ?? ['cliente'];
    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .select(['usuarios.id_usuario', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido', 'usuarios.email', 'usuarios.phoneNumber', 'usuarios.rfc', 'usuarios.curp', 'usuarios.domicilio', 'usuarios.numero_int', 'usuarios.numero_ext', 'usuarios.cp', 'usuarios.telefono', 'usuarios.whatsapp', 'usuarios.perfil', 'usuarios.id_estatus'])
        .addSelect(['municipio.municipio', 'municipio.catalog_key', 'municipio.efe_key'])
        .addSelect(['colonia.d_codigo', 'colonia.d_asenta', 'colonia.d_tipo_asenta'])
        .addSelect(['entidad.catalog_key', 'entidad.entidad_federativa', 'entidad.abreviatura'])
        .addSelect(['roles.nombre_rol'])
        .addSelect(['avatar.filename'])
        .leftJoinAndSelect('usuarios.colonia', 'colonia')
        .leftJoinAndSelect('usuarios.entidad', 'entidad')
        .leftJoinAndSelect('usuarios.municipio', 'municipio')
        .leftJoinAndSelect('usuarios.avatar', 'avatar')
        .leftJoinAndSelect('usuarios.roles', 'roles')
        .loadRelationCountAndMap(
          'usuarios.totalCuentas',
          'usuarios.cuentas',
          'cuentas',
          (qb) => qb.andWhere('cuentas.estatus = :estatus', { estatus: 1 })
        )
        .where('usuarios.id_estatus IN (:...estatus) AND usuarios.perfil IN (:...perfil)', { estatus, perfil })
        .orderBy('usuarios.id_estatus', 'DESC')
        .addOrderBy('usuarios.primer_apellido', 'ASC')
        .addOrderBy('usuarios.segundo_apellido', 'ASC')
        .addOrderBy('usuarios.nombre', 'ASC')
        .getMany()


    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  async getAll(filtro: FiltroUsuarioDto): Promise<SelectUsuariosDto[]> {

    const estatus = filtro.estatus ?? [1];

    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .select(['usuarios.id_usuario', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido', 'usuarios.email', 'usuarios.phoneNumber', 'usuarios.rfc', 'usuarios.curp', 'usuarios.domicilio', 'usuarios.numero_int', 'usuarios.numero_ext', 'usuarios.cp', 'usuarios.telefono', 'usuarios.whatsapp', 'usuarios.perfil', 'usuarios.id_estatus'])
        .loadRelationCountAndMap(
          'usuarios.totalCuentas',
          'usuarios.cuentas',
          'cuentas',
          (qb) => qb.andWhere('cuentas.estatus = :estatus', { estatus: 1 })
        )
        .where('usuarios.id_estatus IN (:...estatus)', { estatus })
        .orderBy('usuarios.primer_apellido', 'ASC')
        .addOrderBy('usuarios.segundo_apellido', 'ASC')
        .addOrderBy('usuarios.nombre', 'ASC')
        .getMany()


    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



  async getByRol(filtro: FiltroUsuarioDto): Promise<SelectUsuariosDto[]> {
    const estatus = filtro.estatus ?? [1];
    const roles = filtro.roles ?? [1];

    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .innerJoinAndSelect('usuarios.roles', 'roles')
        .select(['usuarios.id_usuario', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido', 'usuarios.email', 'usuarios.phoneNumber', 'usuarios.id_rol'])
        .addSelect(['roles.id_rol', 'roles.nombre_rol', 'roles.descripcion'])
        .where('usuarios.id_estatus IN (:...estatus) AND usuarios.id_rol IN (:...roles)', { estatus, roles })
        .orderBy('usuarios.primer_apellido', 'ASC')
        .addOrderBy('usuarios.segundo_apellido', 'ASC')
        .addOrderBy('usuarios.nombre', 'ASC')
        .getMany()
    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  async gerUserId(id_usuario: number, filtro: FiltroUsuarioDto): Promise<SelectUsuariosDto> {
    const estatus = filtro.estatus ?? [1];

    try {
      const query = this.usuariosRepository
        .createQueryBuilder('usuarios')
        .leftJoinAndSelect('usuarios.colonia', 'colonia')
        .leftJoinAndSelect('usuarios.entidad', 'entidad')
        .leftJoinAndSelect('usuarios.municipio', 'municipio')
        .leftJoinAndSelect('usuarios.avatar', 'avatar')
        .leftJoinAndSelect('usuarios.roles', 'roles')
        .where('usuarios.id_estatus IN (:...estatus)', { estatus })
        .andWhere('usuarios.id_usuario = :id_usuario', { id_usuario })
        .orderBy('usuarios.primer_apellido', 'ASC')
        .addOrderBy('usuarios.segundo_apellido', 'ASC')
        .addOrderBy('usuarios.nombre', 'ASC');

      query.select([
        'usuarios.id_usuario',
        'usuarios.nombre',
        'usuarios.primer_apellido',
        'usuarios.segundo_apellido',
        'usuarios.email',
        'usuarios.phoneNumber',
        'usuarios.rfc',
        'usuarios.curp',
        'usuarios.domicilio',
        'usuarios.numero_int',
        'usuarios.numero_ext',
        'usuarios.cp',
        'usuarios.telefono',
        'usuarios.whatsapp',
        'usuarios.perfil',
        'usuarios.id_estatus',
        'usuarios.avatarId'
      ]);


      query.addSelect([
        'municipio.municipio',
        'municipio.catalog_key',
        'municipio.efe_key'
      ]);
      query.addSelect([
        'colonia.d_codigo',
        'colonia.d_asenta',
        'colonia.d_tipo_asenta'
      ]);
      query.addSelect([
        'entidad.catalog_key',
        'entidad.entidad_federativa',
        'entidad.abreviatura'
      ]);
      query.addSelect(['roles.nombre_rol']);

      query.addSelect([
        'avatar.id',
        'avatar.filename',
        'avatar.path',
        'avatar.mimetype'
      ]);

      return await query.getOne();

    } catch (error) {
      throw new HttpException('Ocurrió un error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findOne(id_usuario: number) {

    try {
      const post = await this.usuariosRepository.findOne({ where: { id_usuario } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_usuario);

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



  async getByEmail(email: string) {
    try {
      const user = await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .leftJoinAndSelect('usuarios.avatar', 'avatar')
        .innerJoinAndSelect('usuarios.roles', 'roles')
        .innerJoinAndSelect('roles.rel_rol_permiso', 'rel_rol_permiso')
        .innerJoinAndSelect('rel_rol_permiso.permisos', 'permisos')
        .select([
          'usuarios.id_usuario',
          'usuarios.nombre',
          'usuarios.primer_apellido',
          'usuarios.segundo_apellido',
          'usuarios.email',
          'usuarios.phoneNumber',
          'usuarios.avatarId',
          'roles.id_rol',
          'roles.nombre_rol',
          'roles.descripcion',
          'rel_rol_permiso.id_rol',
          'rel_rol_permiso.id_per',
          'permisos.id_per',
          'permisos.nombre_permiso',
          'permisos.clave',
          'permisos.id_padre',
          'permisos.tipo',
          'permisos.estatus',
        ])
        .addSelect('usuarios.password')
        .where('usuarios.email = :email', { email })
        .getOne();

      if (!user) {
        throw new NotFoundException('Usuario no encontrado');
      }

      return user;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getByEmailPassword(email: string, password: string) {

    try {
      const user = await this.usuariosRepository.findBy({ email, password });
      if (user) return user;

    } catch (error) {
      return error;
    }
  }


  async getById(id_usuario: number) {
    const user = await this.usuariosRepository.findBy({ id_usuario });
    if (user) {
      return user;
    }
    throw new HttpException('User with this id does not exist', HttpStatus.NOT_FOUND);
  }


  async findEmail(email: string, id_usuario: number) {

    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .select(['usuarios.email', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido'])
        .where("LOWER(email) = LOWER(:email)", { email })
        .andWhere('usuarios.id_estatus != 0')
        .andWhere('usuarios.id_usuario !=' + id_usuario)
        .getOne()
    } catch (error) {
      return error;
    }
  }


  async findRFC(rfc: string, id_usuario: number) {

    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .select(['usuarios.rfc', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido'])
        .where("LOWER(rfc) = LOWER(:rfc)", { rfc })
        .andWhere('usuarios.id_estatus != 0')
        .andWhere('usuarios.id_usuario !=' + id_usuario)
        .getOne()
    } catch (error) {
      return error;
    }
  }

  async findCURP(curp: string, id_usuario: number) {

    try {
      return await this.usuariosRepository
        .createQueryBuilder('usuarios')
        .select(['usuarios.curp', 'usuarios.nombre', 'usuarios.primer_apellido', 'usuarios.segundo_apellido'])
        .where("LOWER(curp) = LOWER(:curp)", { curp })
        .andWhere('usuarios.id_estatus != 0')
        .andWhere('usuarios.id_usuario !=' + id_usuario)
        .getOne()
    } catch (error) {
      return error;
    }
  }



  async update(id_usuario: number, updateUsuarioDto: UpdateUsuarioDto) {
    try {
      // Copiamos DTO
      const usuarioConPassword = { ...updateUsuarioDto };

      // Si password viene vacío o null, eliminamos el campo para no sobrescribirlo
      if (!updateUsuarioDto.password) {
        delete usuarioConPassword.password;
      } else {
        // Solo si viene password, lo encriptamos
        usuarioConPassword.password = await bcrypt.hash(updateUsuarioDto.password, 10);
      }

      // Ejecutamos update
      await this.usuariosRepository.update(id_usuario, usuarioConPassword);

      // Regresamos usuario actualizado
      return await this.usuariosRepository.findOneBy({ id_usuario });

    } catch (error) {
      console.error(error);
      throw error;
    }
  }


    async updateOperativo(id_usuario: number, updateUsuarioDto: UpdateUsuarioDto) {
    try {
      // Copiamos DTO
      const usuarioConPassword = { ...updateUsuarioDto };

      // Si password viene vacío o null, eliminamos el campo para no sobrescribirlo
      if (!updateUsuarioDto.password) {
        delete usuarioConPassword.password;
      } else {
        // Solo si viene password, lo encriptamos
        usuarioConPassword.password = await bcrypt.hash(updateUsuarioDto.password, 10);
      }

      // Ejecutamos update
      await this.usuariosRepository.update(id_usuario, usuarioConPassword);

      // Regresamos usuario actualizado
      return await this.usuariosRepository.findOneBy({ id_usuario });

    } catch (error) {
      console.error(error);
      throw error;
    }
  }



  async updateProfile(
    id_usuario: number,
    updateData: Partial<UpdateUsuarioDto>,
    avatarFile?: Express.Multer.File,
  ) {
    // 1. Find the user
    const usuario = await this.usuariosRepository.findOne({ where: { id_usuario } });
    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado');
    }

    // Check if a new avatar file was provided
    if (avatarFile) {
      // 2. Save the new file record
      const nuevoAvatar = await this.localFilesRepository.save({
        filename: avatarFile.filename,
        path: avatarFile.path,
        mimetype: avatarFile.mimetype,
      });

      // 3. Get the ID of the old avatar (if any)
      const oldAvatarId = usuario.avatarId;

      // 4. Update the user's avatarId to point to the new file
      usuario.avatarId = nuevoAvatar.id;

      // 5. Update other user data
      Object.assign(usuario, updateData);

      // 6. Save the user record first
      await this.usuariosRepository.save(usuario);

      // 7. Delete the old file record and its file from the filesystem
      if (oldAvatarId) {
        // You should have a separate function to delete the file from the disk
        // For example, using `fs.unlinkSync(pathToFile)`
        // await this.deleteLocalFileFromDisk(oldAvatarId);

        // Delete the old file record from the database
        await this.localFilesRepository.delete(oldAvatarId);
      }
    } else {
      // No new file, just update the user data
      Object.assign(usuario, updateData);
      await this.usuariosRepository.save(usuario);
    }

    return usuario;
  }



  async addAvatar(id_usuario: number, fileData: LocalFileDto): Promise<any> {

    const queryRunner = this.dataSource.createQueryRunner();
    try {

      await queryRunner.startTransaction();

      const avatar = await this.localFilesService.saveLocalFileData(fileData);
      const response = await this.usuariosRepository.update(id_usuario, {
        avatarId: avatar.id,
      });

      await queryRunner.commitTransaction();

      return response;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      return error;
    } finally {
      await queryRunner.release();
    }

  }


  async deleteUsuario(id_usuario: number, deleteUsuarioDto: deleteUsuarioDto) {

    try {
      await this.usuariosRepository.update(id_usuario, deleteUsuarioDto);
      const deleteUsuario = await this.usuariosRepository.findOneBy({ id_usuario });

      if (deleteUsuario) return deleteUsuario;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  async remove(id_usuario: number) {

    try {
      const deleteResponse = await this.usuariosRepository.delete(id_usuario);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }

  }



}
