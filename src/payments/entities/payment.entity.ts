import { ApiProperty } from "@nestjs/swagger";
import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, Index, OneToOne } from "typeorm";
import PaymentMethod from "src/payment_methods/entities/payment_method.entity";
import Usuarios from "src/usuarios/entities/usuario.entity";
import Venta from "src/ventas/entities/venta.entity";
import PagosDiferido from "src/pagos-diferidos/entities/pagos-diferido.entity";

export enum TipoPago {
    INICIAL = 'pago_inicial',
    RECURRENTE = 'pago_recurrente',
}


@Entity('payment')
class Payment {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_pay: number;

    @ApiProperty({ example: 'Fecha del pago' })
    @Index("idx_fecha_payment")
    @Column({ type: 'date', nullable: true })
    public fecha: string;

    @JoinColumn({ name: 'id_venta' })
    @ManyToOne(() => Venta, { nullable: true, })
    public Venta?: Venta;
    @ApiProperty({ example: 'Llave foranea venta.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_venta: number;

    @JoinColumn({ name: 'id_usuario' })
    @ManyToOne(() => Usuarios, { nullable: true, })
    public cobrador?: Usuarios;
    @ApiProperty({ example: 'Llave foranea cliente.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_usuario: number;

    @JoinColumn({ name: 'id_cliente' })
    @ManyToOne(() => Usuarios, { nullable: true, })
    public cliente?: Usuarios;
    @ApiProperty({ example: 'Llave foranea cliente.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_cliente: number;

    @JoinColumn({ name: 'id_pago' })
    @OneToOne(() => PagosDiferido, { nullable: true, })
    public PagosDiferido?: PagosDiferido;
    @ApiProperty({ example: 'Llave foranea venta.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_pago: number;

    @JoinColumn({ name: 'id_paymethod' })
    @ManyToOne(() => PaymentMethod, { nullable: true, })
    public paymentMethod?: PaymentMethod;
    @ApiProperty({ example: 'Llave foranea brand.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_paymethod: number;

    @ApiProperty({ example: 'Monto del pago' })
    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0, nullable: true })
    amount: number;

    @ApiProperty({ example: 'Fecha del pago' })
    @Index("idx_payment_date")
    @Column({ type: 'date', nullable: true })
    payment_date: string;

    @ApiProperty({ example: 'Tipo de pago: pago inicial o pago recurrente' })
    @Column({
        type: "enum",
        enum: TipoPago,
        default: TipoPago.RECURRENTE,
    })
    public tipo_pago: TipoPago;
    
    @ApiProperty({ example: 'Motivo de cancelación' })
    @Column({ length: 200, nullable: true })
    public motivo: string;

    @ApiProperty({ example: 'Estatus del producto.' })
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
    deleteAt!: string;

}
export default Payment