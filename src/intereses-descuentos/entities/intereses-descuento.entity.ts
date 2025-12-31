import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import PagosDiferido from "src/pagos-diferidos/entities/pagos-diferido.entity";
import { ApiProperty } from "@nestjs/swagger";


@Entity('intereses_descuentos')
class InteresesDescuento {

  @ApiProperty({ example: 'llave primaria.' })
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  public id_penalizacion: number;

  @JoinColumn({ name: 'id_pago' })
  @ManyToOne(() => PagosDiferido, { nullable: true, })
  public pagosDiferido?: PagosDiferido;
  @ApiProperty({ example: 'llave foranea del pago.' })
  @Column({ type: "int", width: 12 })
  public id_pago: number;

  @ApiProperty({ example: 'Categoria: Interes - Descuento.' })
  @Column({ type: "int", width: 12 })
  public tipo: number;

  @ApiProperty({ example: 'Monto a realizar.' })
  @Column({ type: 'decimal', precision: 12, scale: 4, default: 0, nullable: true })
  public monto: number;

  @ApiProperty({ example: 'Descripción del concepto.' })
  @Column({ length: 100 })
  public descripcion: string;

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
  deleteAt!: string;
}
export default InteresesDescuento;
