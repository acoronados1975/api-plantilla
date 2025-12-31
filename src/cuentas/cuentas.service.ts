import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UpdateCuentaDto, CreateCuentaDto, DeleteCuentaDto, FiltroCuentaDto } from '../dtos';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { CuentaCliente } from './entities/cuenta_clientes.entity';
import { Repository, DataSource } from 'typeorm';

@Injectable()
export class CuentasService {



  constructor(
    @InjectRepository(CuentaCliente) private cuentasRepository: Repository<CuentaCliente>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createCuentaDto: CreateCuentaDto) {

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const newCuenta = await this.cuentasRepository.create(createCuentaDto);
      await queryRunner.manager.save(newCuenta);
      await queryRunner.commitTransaction();
      return newCuenta;
    } catch (error) {

      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
    finally {
      await queryRunner.release();
    }
  }

  async findAll(filtro: FiltroCuentaDto) {
    try {
      const estatus = filtro.estatus ?? [1];
      return await this.cuentasRepository
        .createQueryBuilder('cuentas_cliente')
        .leftJoinAndSelect('cuentas_cliente.cliente', 'cliente')
        .select(['cuentas_cliente.id_cuenta', 'cuentas_cliente.clienteIdUsuario', 'cuentas_cliente.limite_credito', 'cuentas_cliente.folio', 'cuentas_cliente.numero_cuenta', 'cuentas_cliente.estatus'])
        .addSelect(['cliente.id_usuario', 'cliente.nombre', 'cliente.primer_apellido', 'cliente.segundo_apellido'])
        .where('cuentas_cliente.estatus IN (:...estatus)', { estatus })
        .getMany()


    } catch (error) {

      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



    async getAllCuentasVentas(filtro: FiltroCuentaDto) {
    try {

      const estatus = filtro.estatus ?? [1];
      return await this.cuentasRepository
        .createQueryBuilder('cuentas_cliente')
        .leftJoinAndSelect('cuentas_cliente.cliente', 'cliente')
        .leftJoinAndSelect('cuentas_cliente.venta', 'ventas')
        .select(['cuentas_cliente.id_cuenta', 'cuentas_cliente.clienteIdUsuario', 'cuentas_cliente.limite_credito', 'cuentas_cliente.folio', 'cuentas_cliente.numero_cuenta', 'cuentas_cliente.estatus'])
        .addSelect(['cliente.id_usuario', 'cliente.nombre', 'cliente.primer_apellido', 'cliente.segundo_apellido'])
        .addSelect(['ventas.id_venta', 'ventas.id_usuario', 'ventas.fecha', 'ventas.total', 'ventas.iva', 'ventas.direccion_envio', 'ventas.estatus'])
        .where('cuentas_cliente.estatus IN (:...estatus)', { estatus })
        .andWhere('ventas.estatus = 1')
        .getMany()

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



  findOne(id: number) {
    return `This action returns a #${id} cuenta`;
  }

  async update(id_cuenta: number, updateCuentaDto: UpdateCuentaDto) {
    try {
      await this.cuentasRepository.update(id_cuenta, updateCuentaDto);
      const updateCuenta = await this.cuentasRepository.findOneBy({ id_cuenta });

      if (updateCuenta) return updateCuenta;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async finFolio(folio: string) {

    try {
      const finfolio = await this.cuentasRepository.findBy({ folio });

      if (finfolio) {
        return finfolio;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }


  async finCuenta(numero_cuenta: string) {

    try {
      const fincuenta = await this.cuentasRepository.findBy({ numero_cuenta });

      if (fincuenta) {
        return fincuenta;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }


  async finCuentasCliente(clienteIdUsuario: number, filtro: FiltroCuentaDto) {

    const estatus = filtro.estatus ?? [1];
    
    try {
      const fincuentas = await this.cuentasRepository
        .createQueryBuilder('cuentas_cliente')
        .select(['cuentas_cliente.id_cuenta', 'cuentas_cliente.limite_credito', 'cuentas_cliente.estatus', 'cuentas_cliente.clienteIdUsuario', 'cuentas_cliente.folio', 'cuentas_cliente.numero_cuenta'])
        .where("cuentas_cliente.clienteIdUsuario = :clienteIdUsuario", { clienteIdUsuario: clienteIdUsuario })
        .andWhere('cuentas_cliente.estatus IN (:...estatus)', { estatus })
        .getMany()

      if (fincuentas) {
        return fincuentas;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }

    async finCuentasPagosCliente(id_cuenta: number, filtro: FiltroCuentaDto) {

    const estatus = filtro.estatus ?? [1];
    try {
      const fincuentas = await this.cuentasRepository
        .createQueryBuilder('cuentas_cliente')
        .leftJoinAndSelect('cuentas_cliente.venta','venta')
        .innerJoinAndSelect('venta.pagosDiferido','pagosDiferido')
        .select(['cuentas_cliente.id_cuenta', 'cuentas_cliente.limite_credito', 'cuentas_cliente.estatus', 'cuentas_cliente.clienteIdUsuario', 'cuentas_cliente.folio', 'cuentas_cliente.numero_cuenta'])
        .addSelect(['venta.id_venta','venta.total','venta.estatus','venta.id_cuenta','venta.iva',])
        .addSelect(['pagosDiferido.id_pago','pagosDiferido.fecha_pago','pagosDiferido.tipo_pago','pagosDiferido.monto_abono','pagosDiferido.fecha_primer_pago', 'pagosDiferido.monto_pago', 'pagosDiferido.fecha_preferente', 'pagosDiferido.dia_preferido', 'pagosDiferido.pagado'])
        .where("cuentas_cliente.id_cuenta = :id_cuenta", { id_cuenta: id_cuenta })
        .andWhere('cuentas_cliente.estatus IN (:...estatus)', { estatus })
        .getMany()

      if (fincuentas) {
        return fincuentas;
      }

    } catch (error) {

      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }


  async deleteCuenta(id_cuenta: number, deleteCuentaDto: DeleteCuentaDto) {
    try {
      await this.cuentasRepository.update(id_cuenta, deleteCuentaDto);
      const deleteCuenta = await this.cuentasRepository.findOneBy({ id_cuenta });

      if (deleteCuenta) return deleteCuenta;

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  remove(id: number) {
    return `This action removes a #${id} cuenta`;
  }
}
