import { Injectable, NotFoundException } from '@nestjs/common';
import { CoordenadaCampo } from './entities/tarjetaxy.entity';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, DeepPartial, Repository } from 'typeorm';
import { UpdateTarjetaxyDto } from 'src/dtos';

@Injectable()
export class TarjetaxyService {

    constructor(
    @InjectRepository(CoordenadaCampo) private coordenadasRepository: Repository<CoordenadaCampo>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(data: Partial<CoordenadaCampo>): Promise<CoordenadaCampo> {
    const nueva = this.coordenadasRepository.create(data);
    return await this.coordenadasRepository.save(nueva);
  }

  async findAll(): Promise<CoordenadaCampo[]> {
    return await this.coordenadasRepository.find();
  }

  async findOne(id: number): Promise<CoordenadaCampo> {
    const campo = await this.coordenadasRepository.findOne({ where: { id } });
    if (!campo) {
      throw new NotFoundException(`CoordenadaCampo con id ${id} no encontrada`);
    }
    return campo;
  }

async update(id: number, updateDto: UpdateTarjetaxyDto) {
    // Normalizar campo activo (puede llegar como '1', 1, true, 'true')
    if (updateDto.activo !== undefined) {
      const valor = updateDto.activo as any;
      updateDto.activo =
        valor === '1' || valor === 1 || valor === true || valor === 'true';
    }

    // ⚡️ Usamos DeepPartial para permitir objetos parciales
    await this.coordenadasRepository.update(
      id,
      updateDto as DeepPartial<CoordenadaCampo>,
    );

    return this.coordenadasRepository.findOneBy({ id });
  }


  async remove(id: number): Promise<void> {
    const campo = await this.findOne(id);
    await this.coordenadasRepository.remove(campo);
  }
}
