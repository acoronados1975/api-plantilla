import { ApiProperty } from "@nestjs/swagger";
import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany, Entity, Index } from "typeorm";
import Producto from "src/productos/entities/producto.entity";

@Entity('brand')
class Brand {

    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    id_brand: number;

    @Column({ length: 400 })
    @Index("idx_nombre_brand")
    nombre: string;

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


    @OneToMany(() => Producto, (producto) => producto.brand)
    producto: Producto[] 

}
export default Brand;