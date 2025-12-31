import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import { CreatePagosDiferidoDto, UpdatePagosDiferidoDto, cancelPagosDiferidosDto } from '../dtos';
import PagosDiferido from './entities/pagos-diferido.entity';
import { PronosticoCobranza } from 'src/entities/pronostico-cobranza.entity';
import { ComparativaPronosticoCobrado } from 'src/entities/comparativa-pronostico-cobrado.entity';
import { ComparativaDiferidosPayments } from 'src/entities/comparativa-diferidos-payments.entity';


@Injectable()
export class PagosDiferidosService {

  constructor(
    @InjectRepository(PagosDiferido) private diferidoRepository: Repository<PagosDiferido>,
    @InjectRepository(PronosticoCobranza) private pronosticoCobranza: Repository<PronosticoCobranza>,
    @InjectRepository(ComparativaPronosticoCobrado) private comparativaPronosticoCobrado: Repository<ComparativaPronosticoCobrado>,
    @InjectRepository(ComparativaDiferidosPayments) private comparativaDiferidosPayments: Repository<ComparativaDiferidosPayments>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createPagosDiferidoDto: CreatePagosDiferidoDto) {

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newPago = await this.diferidoRepository.create(createPagosDiferidoDto);
      await queryRunner.manager.save(newPago);

      await queryRunner.commitTransaction();
      return newPago;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new Error(`Error al crear producto: ${error.message}`);
    } finally {
      await queryRunner.release();
    }

    return 'Registro agregado correctamente';
  }


  async findAll() {
    try {
      return await this.diferidoRepository.find({
        order: {
          id_pago: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }


  async finVentasPagosDiferidos(id_venta: number) {

    try {
      const fincuentas = await this.diferidoRepository
        .createQueryBuilder('pagos_diferidos')
        .select(['pagos_diferidos.id_pago', 'pagos_diferidos.fecha_pago', 'pagos_diferidos.tipo_pago', 'pagos_diferidos.monto_abono', 'pagos_diferidos.fecha_primer_pago', 'pagos_diferidos.monto_pago', 'pagos_diferidos.fecha_preferente', 'pagos_diferidos.dia_preferido', 'pagos_diferidos.pagado'])
        .where("pagos_diferidos.id_venta = :id_venta", { id_venta: id_venta })
        .getMany()

      if (fincuentas) {
        return fincuentas;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }


  async findOne(id_pago: number) {
    try {
      const post = await this.diferidoRepository.findOne({ where: { id_pago } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_pago);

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

  async cancelPagosDiferidos(
    id_venta: number,
    cancelPagosDto: cancelPagosDiferidosDto
  ) {
    const { motivo, delete_by } = cancelPagosDto;

    try {
      const result = await this.diferidoRepository.update(
        { id_venta, estatus: 1 }, 
        {
          motivo,
          estatus: 2, 
          delete_by,
          deleteAt: new Date(),
        },
      );

      if (result.affected === 0) {
        throw new HttpException(
          `No se encontraron pagos diferidos activos con id_venta ${id_venta}`,
          HttpStatus.NOT_FOUND,
        );
      }

      // Opcional: devolver registros actualizados
      const updated = await this.diferidoRepository.find({
        where: { id_venta, estatus: 2 },
      });

      return updated;
    } catch (error) {
      console.error('Error en cancelPagosDiferidos:', error);

      throw new HttpException(
        'Ocurrió un error al cancelar los pagos diferidos',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }




  async pronosticoCobranzaSemanal(): Promise<PronosticoCobranza[]> {

    try {
      return await this.pronosticoCobranza.find();
    } catch (error) {
      return error;
    }
  }

  async ComparativaPronostico(): Promise<ComparativaPronosticoCobrado[]> {

    try {
      return await this.comparativaPronosticoCobrado.find();
    } catch (error) {
      return error;
    }
  }

  async ComparativaDiferidosPayments(): Promise<ComparativaDiferidosPayments[]> {

    try {
      return await this.comparativaDiferidosPayments.find();
    } catch (error) {
      return error;
    }
  }


  async update(id_pago: number, updatePagosDiferidoDto: UpdatePagosDiferidoDto) {
    try {
      await this.diferidoRepository.update(id_pago, updatePagosDiferidoDto);
      const updateUser = await this.diferidoRepository.findOneBy({ id_pago });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_pago: number) {
    try {
      const deleteResponse = await this.diferidoRepository.delete(id_pago);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
