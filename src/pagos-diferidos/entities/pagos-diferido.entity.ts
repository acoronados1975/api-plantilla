
import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import Venta from "src/ventas/entities/venta.entity";
import InteresesDescuento from "src/intereses-descuentos/entities/intereses-descuento.entity";

@Entity('pagos_diferidos')
class PagosDiferido {

  @ApiProperty({ example: 'llave primaria.' })
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  public id_pago: number;

  @JoinColumn({ name: 'id_venta' })
  @ManyToOne(() => Venta, { nullable: true, })
  public venta?: Venta;
  @ApiProperty({ example: 'Llave foranea de la venta.' })
  @Column({ type: "int", width: 12 })
  public id_venta: number;

  @ApiProperty({ example: 'Fecha de pago, ej 1990-10-10' })
  @Index("idx_fecha_pago")
  @Column({ type: 'date', nullable: true })
  public fecha_pago: string;

  @ApiProperty({ example: 'Tipo de pago, diario, semanala, catorcenal., quincenal, mensual.' })
  @Column({ length: 20 })
  public tipo_pago: string;

  @ApiProperty({ example: 'Monto del abono.' })
  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, nullable: true })
  public monto_abono: number;

  @ApiProperty({ example: 'Fecha del primer pago, ej 1990-10-10' })
  @Column({ type: 'date', nullable: true })
  public fecha_primer_pago: string;

  @ApiProperty({ example: 'Monto del pago.' })
  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, nullable: true })
  public monto_pago: number;

  @ApiProperty({ example: 'Estatus del pago.' })
  @IsNotEmpty()
  @Column({ type: 'boolean', default: false })
  public pagado: boolean;

  @ApiProperty({ example: 'Fecha preferente para pago , ej 1990-10-10' })
  @Column({ type: 'date', nullable: true })
  public fecha_preferente: string;

  @ApiProperty({ example: 'Día preferido, Lunes, Martes, etc.' })
  @Column({ length: 20 })
  public dia_preferido: string;

  @ApiProperty({ example: 'Motivo de cancelación' })
  @Column({ length: 200, nullable: true })
  public motivo: string;

  @ApiProperty({ example: 'Estatus.' })
  @Column({ type: "int", width: 1, default: 1 })
  public estatus: number;

  @Column({ type: "int", width: 12, nullable: true })
  created_by: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: "int", width: 12, nullable: true })
  update_by: number;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ type: "int", width: 12, nullable: true })
  delete_by: number;

  @DeleteDateColumn({ type: 'date', nullable: true })
  deleteAt!: Date;


  @OneToMany(() => InteresesDescuento, (interesesDescuento) => interesesDescuento.pagosDiferido)
  interesesDescuento: InteresesDescuento[]

}
export default PagosDiferido;