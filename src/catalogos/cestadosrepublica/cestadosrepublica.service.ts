import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import {CreateCestadosrepublicaDto, UpdateCestadosrepublicaDto} from '../../dtos';
import Cestadosrepublica from './entities/cestadosrepublica.entity';



@Injectable()
export class CestadosrepublicaService {

  constructor(@InjectRepository(Cestadosrepublica) private cestadosRepository: Repository<Cestadosrepublica>) { }

  create(createCestadosrepublicaDto: CreateCestadosrepublicaDto) {
    return 'This action adds a new cestadosrepublica';
  }

  async findAll() {
    try {
      return await this.cestadosRepository.find();
    } catch (error) {
      return error;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} cestadosrepublica`;
  }

  update(id: number, updateCestadosrepublicaDto: UpdateCestadosrepublicaDto) {
    return `This action updates a #${id} cestadosrepublica`;
  }

  remove(id: number) {
    return `This action removes a #${id} cestadosrepublica`;
  }
}
