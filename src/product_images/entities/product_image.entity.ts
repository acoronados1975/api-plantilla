import { ApiProperty } from "@nestjs/swagger";
import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, Entity } from "typeorm";
import Producto from "src/productos/entities/producto.entity";


@Entity('product_image')
class ProductImage {

    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    id_pimage: number;

    @JoinColumn({ name: 'id_producto' })
    @ManyToOne(() => Producto, { nullable: true, })
    public producto?: Producto;
    @ApiProperty({ example: 'Llave foranea brand.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_producto: number;

    @Column({ length: 400 })
    url: string;

    @ApiProperty({ example: 'Es imagen principal.' })
    @Column('bool')
    is_main: boolean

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

export default ProductImage;
