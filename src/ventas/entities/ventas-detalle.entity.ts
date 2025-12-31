import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import Venta from "./venta.entity";
import Producto from "src/productos/entities/producto.entity";
import { ApiProperty } from "@nestjs/swagger";

@Entity('ventas_detalle')
export class VentaDetalle {

  @ApiProperty({ example: 'Llave primaria.' })
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  public id_detalle: number;


  @JoinColumn({ name: 'id_venta' })
  @ManyToOne(() => Venta, { nullable: true, })
  public venta?: Venta;
  @ApiProperty({ example: 'llave foranea de la venta.' })
  @Column({ type: "int", width: 12 })
  public id_venta: number;

  @JoinColumn({ name: 'id_producto' })
  @ManyToOne(() => Producto, { nullable: true, })
  public producto?: Producto;
  @ApiProperty({ example: 'Llave foranea del producto.' })
  @Column({ type: "int", width: 12 })
  public id_producto: number;

  @ApiProperty({ example: 'Nombre del producto: string.' })
  @Index("idx_nombre_producto_vta")
  @Column({ length: 400 })
  public nombre_producto: string;

  @ApiProperty({ example: 'Descripción del producto: string.' })
  @Column({ type: "text", nullable: true })
  public descripcion_producto: string;

  @ApiProperty({ example: 'Nombre del producto: string.' })
  @Index("idx_marca_vta")
  @Column({ length: 100 })
  public marca: string;

  @ApiProperty({ example: 'Cantidad por unidad.' })
  @Column({ type: "int", width: 12, nullable: true })
  public cantidad_por_unidad: number;

  @ApiProperty({ example: 'Cantidad de unidades.' })
  @Column({ type: "int", width: 12 })
  public cantidad: number;

  @ApiProperty({ example: 'Precio unitario por unidad.' })
  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, nullable: true })
  public precio_unitario: number;

  @ApiProperty({ example: 'Monto del descuento a aplicar.' })
  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, nullable: true })
  public descuento: number;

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