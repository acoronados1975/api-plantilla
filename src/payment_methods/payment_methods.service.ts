import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreatePaymentMethodDto, UpdatePaymentMethodDto } from '../dtos';
import PaymentMethod from './entities/payment_method.entity';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';

@Injectable()
export class PaymentMethodsService {

  constructor(
    @InjectRepository(PaymentMethod) private paymentRepository: Repository<PaymentMethod>,
    @InjectDataSource() private dataSource: DataSource) { }


  async create(createPaymentMethodDto: CreatePaymentMethodDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {

      const newUser = await this.paymentRepository.create(createPaymentMethodDto);
      await queryRunner.manager.save(newUser);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return error;
    }
    finally {
      await queryRunner.release();
    }

    return 'Registro agregado correctamente';
  }

  async findAll() {
    try {
      return await this.paymentRepository.find({
        order: {
          id_paymethod: "ASC"
        },
      });
    } catch (error) {
      return error;
    }
  }

  async findOne(id_paymethod: number) {
    try {
      const post = await this.paymentRepository.findOne({ where: { id_paymethod } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_paymethod);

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

  async update(id_paymethod: number, updatePaymentMethodDto: UpdatePaymentMethodDto) {
    try {
      await this.paymentRepository.update(id_paymethod, updatePaymentMethodDto);
      const updateUser = await this.paymentRepository.findOneBy({ id_paymethod });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }

  async remove(id_paymethod: number) {
    try {
      const deleteResponse = await this.paymentRepository.delete(id_paymethod);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }
}
