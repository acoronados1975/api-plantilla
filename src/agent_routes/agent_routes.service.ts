import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import AgentRoute from './entities/agent_route.entity';
import { CreateAgentRouteDto, UpdateAgentRouteDto } from '../dtos';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class AgentRoutesService {

  constructor(
    @InjectRepository(AgentRoute) private agentRouteRepository: Repository<AgentRoute>,
    @InjectDataSource() private dataSource: DataSource) { }

  async create(createAgentRouteDto: CreateAgentRouteDto) {

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newUser = await this.agentRouteRepository.create(createAgentRouteDto);
      await queryRunner.manager.save(newUser);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return error;
    }
    finally {
      await queryRunner.release();
    }

    return 'Ruta agregada correctamente';
  }

  async findAll() {
    try {
      return await this.agentRouteRepository.find({
        order: {
          id_aroute: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }

  async findOne(id_aroute: number) {
    try {
      const post = await this.agentRouteRepository.findOne({ where: { id_aroute } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_aroute);

    } catch (error) {
      if (error?.code === 400) {
        throw new HttpException(
          'Ruta no encontrada',
          HttpStatus.BAD_REQUEST,
        );
      }
      throw new HttpException(
        'Ocurrio un error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id_aroute: number, updateAgentRouteDto: UpdateAgentRouteDto) {
    try {
      await this.agentRouteRepository.update(id_aroute, updateAgentRouteDto);
      const updateUser = await this.agentRouteRepository.findOneBy({ id_aroute });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_aroute: number) {
    try {
      const deleteResponse = await this.agentRouteRepository.delete(id_aroute);

      if (!deleteResponse.affected) {
        return "Ruta no encontrada!";
      }

    } catch (error) {
      return error;
    }
  }
}
