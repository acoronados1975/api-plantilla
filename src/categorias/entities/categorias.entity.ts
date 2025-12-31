import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('categorias')
class Categorias {

    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    id_categoria: number;

    @Column({ length: 400 })
    @Index("nombre_categoria")
    nombre_categoria: string;

    @Column({ type: "text", nullable: true })
    descripcion_categoria: string;

    @ApiProperty({ example: 'Estatus del producto.' })
    @Column({ type: "int", width: 1, default: 1  })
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
export default Categorias;