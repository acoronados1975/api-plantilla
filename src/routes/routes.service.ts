import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRouteDto, UpdateRouteDto, deleteRouteDto, FiltroRouteDto } from '../dtos';
import Route from './entities/route.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import Ccolonia from 'src/catalogos/ccolonias/entities/ccolonia.entity';

@Injectable()
export class RoutesService {

  constructor(
    @InjectRepository(Route) private routesRepository: Repository<Route>,
    @InjectRepository(Ccolonia) private ccoloniasRepository: Repository<Ccolonia>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createRouteDto: CreateRouteDto): Promise<Route> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { colonias: coloniaIds, ...routeDetails } = createRouteDto;
      let associatedColonias: Ccolonia[] = [];

      if (coloniaIds && coloniaIds.length > 0) {
        associatedColonias = await queryRunner.manager.findBy(Ccolonia, {
          colo_id: In(coloniaIds),
        });

        // Optional: Check if all provided colonia IDs actually exist
        if (associatedColonias.length !== coloniaIds.length) {
          const foundIds = new Set(associatedColonias.map(c => c.colo_id));
          const missingIds = coloniaIds.filter(id => !foundIds.has(id));
          throw new HttpException(
            `Las colonias con IDs ${missingIds.join(', ')} no fueron encontradas.`,
            HttpStatus.NOT_FOUND,
          );
        }
      }

      const newRuta = this.routesRepository.create({
        ...routeDetails, // This spreads nombre, descripcion, cest_id, cmun_id, etc.
        colonias: associatedColonias, // Assign the fetched Ccolonia entities
      });

      await queryRunner.manager.save(newRuta);
      await queryRunner.commitTransaction();
      return newRuta;
    } catch (error) {

      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);

    }
    finally {
      await queryRunner.release();
    }
  }

  async findAll(filtro: FiltroRouteDto) {
    try {
      const estatus = filtro.estatus ?? [1];
      return await this.routesRepository
        .createQueryBuilder('route')
        .leftJoinAndSelect('route.colonias','colonias')
        .select(['route.id_ruta', 'route.nombre', 'route.descripcion', 'route.estatus', 'route.cest_id', 'route.cmun_id', 'route.efe_key', 'route.catalog_key'])
        .addSelect(['colonias.colo_id', 'colonias.c_estado', 'colonias.c_mnpio', 'colonias.d_asenta', 'colonias.d_codigo'])
        .where('route.estatus IN (:...estatus)', { estatus })
        .orderBy('route.estatus', 'DESC')
        .addOrderBy('route.nombre', 'ASC')
        .getMany()
    } catch (error) {
      console.log(error);
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async findOne(id_ruta: number) {
    try {
      const post = await this.routesRepository.findOne({ where: { id_ruta } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_ruta);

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

  async update(id_ruta: number, updateRouteDto: UpdateRouteDto): Promise<Route> {
  const queryRunner = this.dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const existingRoute = await queryRunner.manager.findOne(Route, {
      where: { id_ruta },
      relations: ['colonias'], // Carga las colonias actuales
    });

    if (!existingRoute) {
      throw new NotFoundException(`Ruta con ID ${id_ruta} no encontrada.`);
    }

    // Separar campos especiales que no se guardan directamente
    const { colonias: coloniaIdsToUpdate, catalog_key, efe_key, update_by, ...routeDetailsToUpdate } = updateRouteDto;

    // Actualizar los campos simples de la ruta
    Object.assign(existingRoute, routeDetailsToUpdate);

    if (coloniaIdsToUpdate !== undefined) {
      if (coloniaIdsToUpdate.length === 0) {
        existingRoute.colonias = [];
      } else {
        const associatedColonias = await queryRunner.manager.findBy(Ccolonia, {
          colo_id: In(coloniaIdsToUpdate),
        });

        if (associatedColonias.length !== coloniaIdsToUpdate.length) {
          const foundIds = new Set(associatedColonias.map(c => c.colo_id));
          const missingIds = coloniaIdsToUpdate.filter(id => !foundIds.has(id));
          throw new HttpException(
            `Colonias no encontradas: ${missingIds.join(', ')}`,
            HttpStatus.NOT_FOUND
          );
        }

        existingRoute.colonias = associatedColonias;
      }
    }

    // Aquí se guarda la entidad con sus relaciones modificadas
    await queryRunner.manager.save(existingRoute);

    await queryRunner.commitTransaction();

    // Devolver la ruta con colonias actualizadas
    return this.routesRepository.findOne({
      where: { id_ruta },
      relations: ['colonias'],
    });

  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error instanceof HttpException
      ? error
      : new HttpException('Ocurrió un error al actualizar la ruta.', HttpStatus.INTERNAL_SERVER_ERROR);
  } finally {
    await queryRunner.release();
  }
}




  async deleteRuta(id_ruta: number, deleteRouteDto: deleteRouteDto) {
    try {
      await this.routesRepository.update(id_ruta, deleteRouteDto);
      const deleteRoute = await this.routesRepository.findOneBy({ id_ruta });

      if (deleteRoute) return deleteRoute;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async remove(id_ruta: number) {
    try {
      const deleteResponse = await this.routesRepository.delete(id_ruta);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
