import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    DeleteDateColumn,
    UpdateDateColumn,
    Index,
} from 'typeorm';
import Usuarios from 'src/usuarios/entities/usuario.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('avales')
class Aval {
    @PrimaryGeneratedColumn()
    id_aval: number;

    @Column({ length: 100 })
    @Index("nombre_aval")
    nombre: string;

    @Column({ length: 100, nullable: true })
    primer_apellido: string;

    @Column({ length: 100, nullable: true })
    segundo_apellido?: string;

    @Column({ length: 20, nullable: true })
    @Index("telefono_aval")
    telefono: string;

    @Column({ type: 'text', nullable: true })
    direccion: string;

    @Column({ length: 100, nullable: true })
    relacion: string;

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

    @ManyToOne(() => Usuarios, (cliente) => cliente.avales, { onDelete: 'CASCADE' })
    cliente: Usuarios;

    public nombreCompleto: string;
}
export default Aval
