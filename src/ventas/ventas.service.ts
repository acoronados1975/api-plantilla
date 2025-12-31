import { BadRequestException, HttpException, HttpStatus, Injectable, InternalServerErrorException } from '@nestjs/common';
import { Repository, DataSource } from 'typeorm';
import { InjectRepository, InjectDataSource } from '@nestjs/typeorm';
import { CreateVentaDto, UpdateVentaDto, UpdateVentaConceptoDto, FiltroVentaDto, CreateVentaConceptoDto, cancelVentaDto } from '../dtos';
import Venta from './entities/venta.entity';
import { VentaDetalle } from './entities/ventas-detalle.entity';
import UsuarioNotFoundException from 'src/usuarios/exceptions/usuarioNotFound.exception';
import { ResumenVentasSemanal } from 'src/entities/resumen-ventas-semanal.entity';
import { VistaReporteGeneralVentas } from 'src/entities/vista-reporte-general-ventas.entity';
import { ReporteVentasSemanal } from 'src/entities/ventas-5semanas.entity';
import { VistaVentasSinPagos } from 'src/entities/vista-ventas-sinpagos.entity';
import { VentaConcepto } from './entities/venta-conceptos.entity';
import { TipoConcepto } from './entities/venta-conceptos.entity';
import Producto from 'src/productos/entities/producto.entity';

@Injectable()
export class VentasService {

  constructor(
    @InjectRepository(Venta) private ventaRepository: Repository<Venta>,
    @InjectRepository(VentaDetalle) private ventaDetalleRepository: Repository<VentaDetalle>,
    @InjectRepository(ResumenVentasSemanal) private resumenVentaSemanalRepository: Repository<ResumenVentasSemanal>,
    @InjectRepository(VistaReporteGeneralVentas) private vistaReporteGeneralVentas: Repository<VistaReporteGeneralVentas>,
    @InjectRepository(ReporteVentasSemanal) private reporteVentasSemanal: Repository<ReporteVentasSemanal>,
    @InjectRepository(VistaVentasSinPagos) private viewVentasSinPagos: Repository<VistaVentasSinPagos>,
    @InjectRepository(VentaConcepto) private ventaConcepto: Repository<VentaConcepto>,
    @InjectDataSource() private dataSource: DataSource) { }


  // async create(CreateVentaDto: CreateVentaDto): Promise<any> {
  //   const queryRunner = this.dataSource.createQueryRunner();
  //   await queryRunner.connect();
  //   await queryRunner.startTransaction();

  //   try {
  //     const { ventaDetalle, ...ventaData } = CreateVentaDto;

  //     // Crear entidad Venta sin detalles aún
  //     const newVenta = this.ventaRepository.create(ventaData);

  //     // Guardar venta
  //     const saveVenta = await queryRunner.manager.save(newVenta);

  //     // Si hay detalles de venta, los creamos vinculando la relación
  //     if (ventaDetalle && ventaDetalle.length > 0) {
  //       const attrEntities = ventaDetalle.map(details =>
  //         this.ventaDetalleRepository.create({
  //           ...details,
  //           venta: saveVenta, // Relación por objeto
  //         })
  //       );
  //       await queryRunner.manager.save(attrEntities);
  //     }

  //     await queryRunner.commitTransaction();
  //     return newVenta;
  //   } catch (error) {
  //     await queryRunner.rollbackTransaction();
  //     throw new Error(`Error al crear venta: ${error.message}`);
  //   } finally {
  //     await queryRunner.release();
  //   }
  // }


  async create(CreateVentaDto: CreateVentaDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { ventaDetalle, ...ventaData } = CreateVentaDto;

      // Crear entidad Venta sin detalles aún
      const newVenta = this.ventaRepository.create(ventaData);

      // Guardar venta
      const saveVenta = await queryRunner.manager.save(newVenta);

      // Procesar los detalles de venta
      if (ventaDetalle && ventaDetalle.length > 0) {
        const detallesEntities: VentaDetalle[] = [];

        for (const detalle of ventaDetalle) {
          // Buscar producto con lock pesimista (evita ventas simultáneas con sobreventa)
          const producto = await queryRunner.manager.findOne(Producto, {
            where: { id_producto: detalle.id_producto },
            lock: { mode: 'pessimistic_write' }, // 🔒
          });

          if (!producto) {
            throw new Error(`El producto con ID ${detalle.id_producto} no existe`);
          }

          if (producto.stock < detalle.cantidad) {
            throw new BadRequestException(
              `Stock insuficiente para el producto ${producto.nombre_producto} (stock: ${producto.stock}, solicitado: ${detalle.cantidad})`,
            );
          }

          // Descontar stock
          producto.stock -= detalle.cantidad;
          await queryRunner.manager.save(producto);

          // Crear detalle con relación a la venta y producto
          const ventaDetalleEntity = this.ventaDetalleRepository.create({
            ...detalle,
            venta: saveVenta,
            producto: producto,
          });

          detallesEntities.push(ventaDetalleEntity);
        }

        // Guardar todos los detalles
        await queryRunner.manager.save(detallesEntities);
      }

      await queryRunner.commitTransaction();
      return saveVenta;
    } catch (error) {
      await queryRunner.rollbackTransaction();

      if (error instanceof BadRequestException) {
        throw error;
      }


      throw new InternalServerErrorException(`Error al crear venta: ${error.message}`);
    } finally {
      await queryRunner.release();
    }
  }


  async createConceptos(
    conceptosDto: CreateVentaConceptoDto | CreateVentaConceptoDto[]
  ): Promise<VentaConcepto[]> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const conceptosArray = Array.isArray(conceptosDto) ? conceptosDto : [conceptosDto];

      // Convertimos el DTO a la entidad
      const conceptoEntities = conceptosArray.map(dto =>
        this.ventaConcepto.create({
          ...dto,
          tipo: dto.tipo as TipoConcepto,
          venta: { id_venta: dto.id_venta } as Venta
        })
      );

      const savedConceptos = await queryRunner.manager.save(conceptoEntities);
      await queryRunner.commitTransaction();
      return savedConceptos;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new Error(`Error al crear conceptos de venta: ${error.message}`);
    } finally {
      await queryRunner.release();
    }
  }




  async findAll() {
    try {
      return await this.ventaRepository
        .createQueryBuilder('ventas')
        .innerJoinAndSelect('ventas.usuarios', 'cliente')
        .leftJoinAndSelect('cliente.avales', 'avales')
        .leftJoinAndSelect('cliente.colonia', 'colonia')
        .leftJoinAndSelect('cliente.municipio', 'municipio')
        .leftJoinAndSelect('cliente.entidad', 'entidad')
        .innerJoinAndSelect('ventas.vendedor', 'vendedor')
        .leftJoinAndSelect('ventas.ventaDetalle', 'vd')
        .leftJoinAndSelect('vd.producto', 'producto')
        .leftJoinAndSelect('ventas.pagosDiferido', 'pagosDiferido')
        .leftJoinAndSelect('pagosDiferido.interesesDescuento', 'idesc')
        .leftJoinAndSelect('ventas.cuentaCliente', 'cuentaCliente')
        .leftJoinAndSelect('ventas.payment', 'payment', 'payment.estatus = 1')
        .leftJoinAndSelect('ventas.conceptos', 'conceptos')
        .leftJoinAndSelect('payment.cobrador', 'cobrador')
        .leftJoinAndSelect('payment.paymentMethod', 'paymentMethod')
        .loadRelationCountAndMap('ventas.totalPagosDiferidos', 'ventas.pagosDiferido')
        .loadRelationCountAndMap(
          'ventas.total_diferidos',
          'ventas.pagosDiferido',
          'pagosDiferido',
          (qb) =>
            qb.andWhere('pagosDiferido.deleteAt IS NULL')
              .andWhere('pagosDiferido.estatus = :estatus', { estatus: 1 }),
        )
        .loadRelationCountAndMap(
          'ventas.totalPayment',
          'ventas.payment',
          'payment',
          (qb) => qb.andWhere('payment.estatus = :estatus', { estatus: 1 })
        )
        .loadRelationCountAndMap(
          'ventas.pago_inicial',
          'ventas.payment',
          'payment',
          (qb) => qb.andWhere('payment.tipo_pago = :tipo_pago', { tipo_pago: 'pago_inicial' })
        )
        .select(['ventas.id_venta', 'ventas.id_usuario', 'ventas.fecha', 'ventas.total', 'ventas.iva', 'ventas.direccion_envio', 'ventas.estatus', 'ventas.created_at', 'ventas.motivo'])
        .addSelect(['cliente.nombre', 'cliente.primer_apellido', 'cliente.segundo_apellido', 'cliente.rfc', 'cliente.email', 'cliente.curp', 'cliente.domicilio', 'cliente.numero_int', 'cliente.numero_ext', 'cliente.telefono', 'cliente.whatsapp'])
        .addSelect('colonia.d_asenta')
        .addSelect('municipio.municipio')
        .addSelect('entidad.entidad_federativa')
        .addSelect(['avales.id_aval', 'avales.nombre', 'avales.primer_apellido', 'avales.segundo_apellido', 'avales.telefono', 'avales.direccion', 'avales.relacion', 'avales.estatus'])
        .addSelect(['vendedor.nombre', 'vendedor.primer_apellido', 'vendedor.segundo_apellido', 'vendedor.rfc', 'vendedor.email', 'vendedor.curp', 'vendedor.domicilio', 'vendedor.numero_int', 'vendedor.numero_ext', 'vendedor.telefono', 'vendedor.whatsapp'])
        .addSelect(['vd.id_detalle', 'vd.id_venta', 'vd.id_producto', 'vd.cantidad', 'vd.precio_unitario', 'vd.descuento', 'vd.nombre_producto', 'vd.descripcion_producto', 'vd.marca', 'vd.cantidad_por_unidad'])
        .addSelect(['producto.id_producto', 'producto.nombre_producto', 'producto.descripcion_producto'])
        .addSelect(['pagosDiferido.id_pago', 'pagosDiferido.id_venta', 'pagosDiferido.fecha_pago', 'pagosDiferido.tipo_pago', 'pagosDiferido.monto_abono', 'pagosDiferido.fecha_primer_pago', 'pagosDiferido.monto_pago', 'pagosDiferido.pagado', 'pagosDiferido.fecha_preferente', 'pagosDiferido.dia_preferido'])
        .addSelect(['idesc.id_penalizacion', 'idesc.id_pago', 'idesc.tipo', 'idesc.monto', 'idesc.descripcion'])
        .addSelect(['cuentaCliente.id_cuenta', 'cuentaCliente.limite_credito', 'cuentaCliente.estatus', 'cuentaCliente.folio', 'cuentaCliente.numero_cuenta'])
        .addSelect(['payment.id_pay', 'payment.id_usuario', 'payment.id_cliente', 'payment.amount', 'payment.payment_date', 'payment.estatus', 'payment.created_by', 'payment.created_at', 'payment.id_paymethod', 'payment.id_venta', 'payment.id_pago', 'payment.fecha', 'payment.tipo_pago'])
        .addSelect(['conceptos.tipo', 'conceptos.monto', 'conceptos.descripcion', 'conceptos.descripcion', 'conceptos.concepto_date'])
        .addSelect(['cobrador.id_usuario', 'cobrador.nombre', 'cobrador.primer_apellido', 'cobrador.segundo_apellido'])
        .addSelect(['paymentMethod.nombre'])
        .orderBy(`CASE 
    WHEN ventas.estatus = 1 THEN 1
    WHEN ventas.estatus = 2 THEN 2
    WHEN ventas.estatus = 0 THEN 3
    ELSE 4
  END`, 'ASC')
        .addOrderBy('ventas.fecha', 'DESC')
        .addOrderBy('pagosDiferido.fecha_pago', 'ASC')
        .getMany();


    } catch (error) {
      console.log(error);
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }


  async getVentaId(id_venta: number) {

    try {
      return await this.ventaRepository
        .createQueryBuilder('ventas')
        .leftJoinAndSelect('ventas.ventaDetalle', 'vd')
        .leftJoinAndSelect('vd.producto', 'producto')
        .leftJoinAndSelect('ventas.pagosDiferido', 'pagosDiferido')
        .leftJoinAndSelect('pagosDiferido.interesesDescuento', 'idesc')
        .select(['ventas.id_venta', 'ventas.id_usuario', 'ventas.fecha', 'ventas.total', 'ventas.iva', 'ventas.direccion_envio', 'ventas.estatus'])
        .addSelect(['vd.id_detalle', 'vd.id_venta', 'vd.id_producto', 'vd.cantidad', 'vd.precio_unitario', 'vd.descuento'])
        .addSelect(['producto.id_producto', 'producto.nombre_producto', 'producto.descripcion_producto'])
        .addSelect(['idesc.id_penalizacion', 'idesc.id_pago', 'idesc.tipo', 'idesc.monto', 'idesc.descripcion'])
        .where("ventas.id_venta = :id_venta", { id_venta: id_venta })
        .getOne()


    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }



  async getConceptosVentaId(id_venta: number) {

    try {

      return await this.ventaConcepto
        .createQueryBuilder('venta_concepto')
        .select(['venta_concepto.id_concepto', 'venta_concepto.tipo', 'venta_concepto.monto', 'venta_concepto.descripcion', 'venta_concepto.concepto_date', 'venta_concepto.id_venta'])
        .where("venta_concepto.id_venta = :id_venta", { id_venta: id_venta })
        .orderBy('venta_concepto.concepto_date', 'ASC')
        .getMany()

    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }


  }

  async getVentaDetalle(id_venta: number) {
    try {
      return await this.ventaDetalleRepository
        .createQueryBuilder('vd')
        .select(['vd.id_detalle', 'vd.id_venta', 'vd.id_producto', 'vd.cantidad', 'vd.precio_unitario', 'vd.descuento'])
        .where("vd.id_venta = :id_venta", { id_venta: id_venta })
        .getMany()
    } catch (error) {
      throw new HttpException('Ocurrio un error', HttpStatus.INTERNAL_SERVER_ERROR,);
    }
  }

  async findOne(id_venta: number) {
    try {
      const post = await this.ventaRepository.findOne({ where: { id_venta } });

      if (post) return post;
      throw new UsuarioNotFoundException(id_venta);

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


  async finVentasCliente(clienteIdUsuario: number, filtro: FiltroVentaDto) {
    const estatus = filtro.estatus ?? [1];

    try {
      const fincuentas = await this.ventaRepository
        .createQueryBuilder('ventas')
        .innerJoinAndSelect('ventas.cuentaCliente', 'cuentaCliente')
        .select(['ventas.id_venta', 'ventas.fecha', 'ventas.total', 'ventas.id_cuenta'])
        .addSelect(['cuentaCliente.id_cuenta', 'cuentaCliente.limite_credito', 'cuentaCliente.estatus', 'cuentaCliente.clienteIdUsuario', 'cuentaCliente.folio', 'cuentaCliente.numero_cuenta'])
        .where("cuentaCliente.clienteIdUsuario = :clienteIdUsuario", { clienteIdUsuario: clienteIdUsuario })
        .andWhere('cuentaCliente.estatus IN (:...estatus)', { estatus })
        .andWhere('ventas.estatus=1')
        .getMany()

      if (fincuentas) {
        return fincuentas;
      }

    } catch (error) {
      throw new HttpException('Ocurrio un error ', HttpStatus.NOT_FOUND);
    }
  }


  async cancelVenta(id_venta: number, canVentaDto: cancelVentaDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Actualizar el estatus de la venta
      await queryRunner.manager.update(Venta, id_venta, canVentaDto);

      // Traer los detalles de la venta junto con los productos
      const detalles = await queryRunner.manager.find(VentaDetalle, {
        where: { id_venta },
        relations: ['producto'],
      });

      // Incrementar el stock de cada producto
      for (const detalle of detalles) {
        if (detalle.producto) {
          detalle.producto.stock += detalle.cantidad;
          await queryRunner.manager.save(detalle.producto);
        }
      }

      // Traer la venta actualizada
      const cancelPayment = await queryRunner.manager.findOne(Venta, {
        where: { id_venta },
      });

      await queryRunner.commitTransaction();

      if (cancelPayment) return cancelPayment;

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new HttpException('Ocurrio un error al cancelar la venta', HttpStatus.INTERNAL_SERVER_ERROR);
    } finally {
      await queryRunner.release();
    }
  }




  async update(id_venta: number, updateVentaDto: UpdateVentaDto) {
    try {
      await this.ventaRepository.update(id_venta, updateVentaDto);
      const updateUser = await this.ventaRepository.findOneBy({ id_venta });

      if (updateUser) return updateUser;

    } catch (error) {
      return error;
    }
  }


  async updateConcepto(
    id_concepto: number,
    updateConceptoDto: Partial<UpdateVentaConceptoDto>
  ): Promise<VentaConcepto> {

    try {

      await this.ventaConcepto.update(id_concepto, updateConceptoDto);

      const updatedConcepto = await this.ventaConcepto.findOne({
        where: { id_concepto }
      });

      if (!updatedConcepto) {
        throw new Error(`Concepto con id ${id_concepto} no encontrado`);
      }

      return updatedConcepto;

    } catch (error) {
      throw new Error(`Error al actualizar concepto: ${error.message}`);
    }
  }


  async remove(id_venta: number) {
    try {
      const deleteResponse = await this.ventaRepository.delete(id_venta);

      if (!deleteResponse.affected) {
        return "Registro no encontrado!";
      }

    } catch (error) {
      return error;
    }
  }

  async deleteConcepto(id_concepto: number, deleted_by: number): Promise<void> {
    try {
      await this.ventaConcepto.update(id_concepto, {
        deletedAt: new Date(),
        updated_by: deleted_by
      });
    } catch (error) {
      throw new Error(`Error al eliminar concepto: ${error.message}`);
    }
  }



  async obtenerResumenSemanal(): Promise<ResumenVentasSemanal[]> {
    try {
      return await this.resumenVentaSemanalRepository.find();
    } catch (error) {
      return error;
    }
  }


  async reporteGeneralVentas(): Promise<VistaReporteGeneralVentas[]> {
    try {
      return await this.vistaReporteGeneralVentas.find();
    } catch (error) {
      return error;
    }
  }


  async reporteVentasUltimasSemanas(): Promise<ReporteVentasSemanal[]> {
    try {
      return await this.reporteVentasSemanal.find();
    } catch (error) {
      return error;
    }
  }


  async vistaVentasSinPagos(): Promise<VistaVentasSinPagos[]> {
    try {
      return await this.viewVentasSinPagos.find();
    } catch (error) {
      return error;
    }
  }


}
