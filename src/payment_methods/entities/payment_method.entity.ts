import { ApiProperty } from "@nestjs/swagger";
import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, Entity, Index } from "typeorm";

@Entity('payment_method')
class PaymentMethod {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_paymethod: number;

    @Index("idx_nombre_payment")
    @Column({ length: 100 })
    nombre: string;

    @Index("idx_ode_payment")
    @Column({ type: "varchar", length: 50, nullable: true })
    code: string;

    @Column({ type: "text", nullable: true })
    descripcion: string;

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

export default PaymentMethod
