import { Injectable } from '@nestjs/common';
import Ccolonia from './entities/ccolonia.entity';
import {CreateCcoloniaDto, UpdateCcoloniaDto} from '../../dtos';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class CcoloniasService {


  constructor(@InjectRepository(Ccolonia) private ccoloniaRepository: Repository<Ccolonia>) { }



  create(createCcoloniaDto: CreateCcoloniaDto) {
    return 'This action adds a new ccolonia';
  }

  findAll() {
    return `This action returns all ccolonias`;
  }

  async findAllKey(efe_key: string, catalog_key: string) {
    try {
      return await this.ccoloniaRepository.find({
        where: {
            c_mnpio: catalog_key,
            c_estado: efe_key
        },
        order: {
          d_asenta: "ASC"
      }
    });
    } catch (error) {
      return error;
    }
  }


  async findAllCP(cp: string) {
    try {
      return await this.ccoloniaRepository.find({
        where: {
            d_codigo: cp,
        },
        order: {
          d_asenta: "ASC"
      },

    });
    } catch (error) {
      return error;
    }
  }

  async findOne(estado: string, municipio: string) {
    try {
      return await this.ccoloniaRepository.find({
        where: {
          c_estado: estado,
          c_mnpio: municipio
        },
        order: {
          d_asenta: "ASC"
      },
    });
    } catch (error) {
      return error;
    }
  }

  update(id: number, updateCcoloniaDto: UpdateCcoloniaDto) {
    return `This action updates a #${id} ccolonia`;
  }

  remove(id: number) {
    return `This action removes a #${id} ccolonia`;
  }
}
