import { Injectable } from '@nestjs/common';
import Clocalidades from './entities/clocalidade.entity';
import {CreateClocalidadeDto, UpdateClocalidadeDto} from '../../dtos';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


@Injectable()
export class ClocalidadesService {

  constructor(@InjectRepository(Clocalidades) private clocalidadesRepository: Repository<Clocalidades>) { }


  create(createClocalidadeDto: CreateClocalidadeDto) {
    return 'This action adds a new clocalidade';
  }

  async findAll() {
    try {
      return await this.clocalidadesRepository.find();
    } catch (error) {
      return error;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} clocalidade`;
  }

  update(id: number, updateClocalidadeDto: UpdateClocalidadeDto) {
    return `This action updates a #${id} clocalidade`;
  }

  remove(id: number) {
    return `This action removes a #${id} clocalidade`;
  }
}
