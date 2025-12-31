import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import Usuarios from "src/usuarios/entities/usuario.entity";
import { CuentaCliente } from "src/cuentas/entities/cuenta_clientes.entity";
import { VentaDetalle } from "./ventas-detalle.entity";
import PagosDiferido from "src/pagos-diferidos/entities/pagos-diferido.entity";
import Payment from "src/payments/entities/payment.entity";
import { VentaConcepto } from "./venta-conceptos.entity";

@Entity('ventas')
class Venta {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_venta: number;

    @JoinColumn({ name: 'id_usuario' })
    @ManyToOne(() => Usuarios, { nullable: true, })
    public usuarios?: Usuarios;

    @ApiProperty({ example: 'llave foranea de cliente.' })
    @Column({ type: "int", width: 12 })
    public id_usuario: number;


    @JoinColumn({ name: 'id_vendedor' })
    @ManyToOne(() => Usuarios, { nullable: true, })
    public vendedor?: Usuarios;

    @ApiProperty({ example: 'llave foranea vendedor.' })
    @Column({ type: "int", width: 12 })
    public id_vendedor: number;

    @JoinColumn({ name: 'id_cuenta' })
    @ManyToOne(() => CuentaCliente, { nullable: true, })
    public cuentaCliente?: CuentaCliente;
    @ApiProperty({ example: 'llave foranea de cuenta.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_cuenta: number;

    @ApiProperty({ example: 'Fecha de la venta' })
    @Index("idx_fecha_venta")
    @Column({ type: 'date', nullable: true })
    public fecha: string;

    @ApiProperty({ example: 'Monto tatal de la venta.' })
    @Column({ type: 'decimal', precision: 12, scale: 4, default: 0, nullable: true })
    public total: number;

    @ApiProperty({ example: 'Dirección para el envío: string.' })
    @Column({ type: "text", nullable: true })
    public direccion_envio: string;

    @ApiProperty({ example: 'Estatus de la venta.' })
    @Column({ type: "int", width: 1, default: 1 })
    public estatus: number;

    @ApiProperty({ example: 'Estatus de la venta.' })
    @Column({ type: "int", width: 5, default: 16 })
    public iva: number;

    @ApiProperty({ example: 'Motivo de cancelación' })
    @Column({ length: 200, nullable: true })
    public motivo: string;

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

    @OneToMany(() => VentaDetalle, (ventaDetalle) => ventaDetalle.venta)
    ventaDetalle: VentaDetalle[]

    @OneToMany(() => PagosDiferido, (pagosDiferido) => pagosDiferido.venta)
    pagosDiferido: PagosDiferido[]

    @OneToMany(() => Payment, (payment) => payment.Venta)
    payment: Payment[]

    @OneToMany(() => VentaConcepto, (concepto) => concepto.venta)
    conceptos: VentaConcepto[];


}
export default Venta;
