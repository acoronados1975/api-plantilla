import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import  Payment from './entities/payment.entity';
import { TipoPago } from './entities/payment.entity';
import { CreatePaymentDto, UpdatePaymentDto, deletePaymentDto, cancelPaymentDto } from '../dtos';

@Injectable()
export class PaymentsService {

  constructor(
    @InjectRepository(Payment) private paymentRepository: Repository<Payment>,
    @InjectDataSource() private dataSource: DataSource) { }


async create(createPaymentDto: CreatePaymentDto) {

  const queryRunner = this.dataSource.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const newPayment = this.paymentRepository.create({
      ...createPaymentDto,
      tipo_pago: createPaymentDto.tipo_pago as TipoPago, 
    });

    await queryRunner.manager.save(newPayment);
    await queryRunner.commitTransaction();

    return newPayment;
  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw new HttpException(
      'Ocurrió un error',
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  } finally {
    await queryRunner.release();
  }
}




  async findAll() {
    try {
      return await this.paymentRepository
        .createQueryBuilder('payment')
        .leftJoinAndSelect('payment.paymentMethod', 'paymentMethod')
        .leftJoinAndSelect('payment.cobrador', 'cobrador')
        .leftJoinAndSelect('payment.cliente', 'cliente')
        .leftJoinAndSelect('payment.Venta', 'venta')
        .innerJoinAndSelect('venta.cuentaCliente', 'cuentaCliente')
        .select(['payment.id_pay', 'payment.payment_date', 'payment.id_usuario', 'payment.id_cliente', 'payment.id_venta', 'payment.amount', 'payment.id_paymethod', 'payment.createdAt', 'payment.estatus' ,'payment.tipo_pago' ,'payment.delete_by' ,'payment.motivo'])
        .addSelect(['paymentMethod.id_paymethod', 'paymentMethod.nombre', 'paymentMethod.code', 'paymentMethod.descripcion', 'paymentMethod.estatus'])
        .addSelect(['cobrador.id_usuario', 'cobrador.nombre', 'cobrador.primer_apellido', 'cobrador.segundo_apellido'])
        .addSelect(['cliente.id_usuario', 'cliente.nombre', 'cliente.primer_apellido', 'cliente.segundo_apellido'])
        .addSelect(['venta.id_venta', 'venta.id_usuario', 'venta.fecha', 'venta.direccion_envio', 'venta.estatus', 'venta.motivo'])
        .addSelect(['cuentaCliente.folio', 'cuentaCliente.numero_cuenta'])
        .orderBy('payment.fecha', 'ASC')
        .getMany()

    } catch (error) {

      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async findOne(id_pay: number) {
    try {
      const post = await this.paymentRepository.findOne({ where: { id_pay } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_pay);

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


  async getPagosVenta(id_venta: number) {

    try {
      const finpagos = await this.paymentRepository
        .createQueryBuilder('payment')
        .leftJoinAndSelect('payment.cobrador', 'cobrador')
        .innerJoinAndSelect('payment.paymentMethod', 'paymentMethod')
        .select(['payment.id_pay', 'payment.id_usuario', 'payment.id_cliente', 'payment.amount', 'payment.payment_date', 'payment.estatus', 'payment.created_by', 'payment.created_at', 'payment.id_paymethod', 'payment.id_venta', 'payment.id_pago', 'payment.fecha', 'payment.tipo_pago'])
        .addSelect(['cobrador.id_usuario', 'cobrador.nombre', 'cobrador.primer_apellido', 'cobrador.segundo_apellido'])
        .addSelect(['paymentMethod.nombre'])
        .where("payment.id_venta = :id_venta", { id_venta: id_venta })
        .getMany()

      if (finpagos) {
        return finpagos;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }

  async update(id_pay: number, updatePaymentDto: UpdatePaymentDto) {
    try {
      await this.paymentRepository.update(id_pay, updatePaymentDto);
      const updateUser = await this.paymentRepository.findOneBy({ id_pay });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_pay: number) {
    try {
      const deleteResponse = await this.paymentRepository.delete(id_pay);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }

  async cancelPayment(id_pay: number, cancelPaymentDto: cancelPaymentDto){
     try {

      await this.paymentRepository.update(id_pay, cancelPaymentDto);
      const cancelPayment = await this.paymentRepository.findOneBy({ id_pay });

      if (cancelPayment) return cancelPayment;

    } catch (error) {

      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



  async deletePayment(id_pay: number, deletePaymentDto: deletePaymentDto) {

    try {
      await this.paymentRepository.update(id_pay, deletePaymentDto);
      const deleteCategoria = await this.paymentRepository.findOneBy({ id_pay });

      if (deleteCategoria) return deleteCategoria;

    } catch (error) {
 
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


}
