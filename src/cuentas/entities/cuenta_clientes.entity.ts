import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    JoinColumn,
    OneToMany,
    Index,
} from 'typeorm';
import Usuarios from 'src/usuarios/entities/usuario.entity';
import Venta from 'src/ventas/entities/venta.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('cuentas_cliente')
export class CuentaCliente {
    @PrimaryGeneratedColumn()
    id_cuenta: number;

    @ApiProperty({ example: 'Folio de la cuenta' })
    @Column({ type: "varchar", width: 20, nullable: true })
    @Index("folio")
    folio: string;

    @ApiProperty({ example: 'Número cuenta' })
    @Column({ type: "varchar", width: 20, nullable: true })
    @Index("numero_cuenta")
    numero_cuenta: string;

    @JoinColumn({ name: 'clienteIdUsuario' })
    @ManyToOne(() => Usuarios, (cliente) => cliente.cuentas, { onDelete: 'CASCADE' })
    cliente: Usuarios;
    @ApiProperty({ example: 'llave foranea de cliente.' })
    @Column({ type: "int", width: 12 })
    public clienteIdUsuario: number;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0.0 })
    limite_credito: number;

    @ApiProperty({ example: 'Estatus del producto.' })
    @Column({ type: "int", width: 1, default: 1 })
    public estatus: number;

    public cuenta_folio: string;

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

    @OneToMany(() => Venta, (venta) => venta.cuentaCliente)
    venta: Venta[]
}
