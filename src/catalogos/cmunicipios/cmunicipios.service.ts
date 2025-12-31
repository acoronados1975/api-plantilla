import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import Cmunicipio from './entities/cmunicipio.entity';
import {CreateCmunicipioDto, UpdateCmunicipioDto} from '../../dtos';



@Injectable()
export class CmunicipiosService {

  constructor(@InjectRepository(Cmunicipio) private cmunicipiosRepository: Repository<Cmunicipio>) { }


  create(createCmunicipioDto: CreateCmunicipioDto) {
    return 'This action adds a new cmunicipio';
  }

  async findAll() {
    try {
      return await this.cmunicipiosRepository.find();
    } catch (error) {
      return error;
    }
  }


  async findAllKey(key: string) {

    try {
      
      return await this.cmunicipiosRepository.find({
        where: {
            efe_key: key
        }
    });
    } catch (error) {
      return error;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} cmunicipio`;
  }

  update(id: number, updateCmunicipioDto: UpdateCmunicipioDto) {
    return `This action updates a #${id} cmunicipio`;
  }

  remove(id: number) {
    return `This action removes a #${id} cmunicipio`;
  }
}
