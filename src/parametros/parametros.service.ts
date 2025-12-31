import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateParametroDto, UpdateParametroDto, FiltroParametroDto } from '../dtos';
import Parametro from './entities/parametro.entity';
import { DataSource, Repository } from 'typeorm';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class ParametrosService {


  constructor(
    @InjectRepository(Parametro) private parametrosRepository: Repository<Parametro>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createParametroDto: CreateParametroDto): Promise<Parametro> {
    const parametro = this.parametrosRepository.create({
      ...createParametroDto,
      estatus: 1,
      createdAt: new Date(),
    });

    return await this.parametrosRepository.save(parametro);
  }



  async findAll(): Promise<Parametro[]> {
    return this.parametrosRepository.find({
      where: { estatus: 1 },
      order: { id_parametro: 'ASC' },
    });
  }



  async findOne(id: number): Promise<Parametro> {
    const parametro = await this.parametrosRepository.findOne({
      where: { id_parametro: id, estatus: 1 },
    });

    if (!parametro) {
      throw new HttpException('Parametro no encontrado', HttpStatus.NOT_FOUND);
    }

    return parametro;
  }


  async findOneActive(): Promise<Parametro> {
    const parametro = await this.parametrosRepository.findOne({
      where: { estatus: 1 },
    });

    if (!parametro) {
      throw new HttpException('Parametro no encontrado', HttpStatus.NOT_FOUND);
    }

    return parametro;
  }


  async getById(filtro: FiltroParametroDto) {
    try {
      const estatus = filtro.estatus ?? [1];
      return await this.parametrosRepository
        .createQueryBuilder('parametros')
        .select(['parametros.id_parametro', 'parametros.iva', 'parametros.estatus'])
        .where('parametros.estatus IN (:...estatus)', { estatus })
        .getOne()

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



  async update(id: number, updateParametroDto: UpdateParametroDto): Promise<Parametro> {
    const parametro = await this.findOne(id);

    Object.assign(parametro, updateParametroDto, {
      updatedAt: new Date(),
    });

    return await this.parametrosRepository.save(parametro);
  }



  async remove(id: number, userId: number): Promise<{ message: string }> {
    const parametro = await this.findOne(id);

    parametro.estatus = 0;
    parametro.delete_by = userId;
    parametro.deleteAt = new Date().toISOString();

    await this.parametrosRepository.save(parametro);

    return { message: 'Parametro eliminado lógicamente' };
  }
}
