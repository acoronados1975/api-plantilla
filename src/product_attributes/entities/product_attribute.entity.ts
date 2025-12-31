import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, JoinColumn, ManyToOne, Entity, Index } from "typeorm";
import Producto from "src/productos/entities/producto.entity";


@Entity('product_attribute')
class ProductAttribute {


    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_attr: number;

    @JoinColumn({ name: 'id_producto' })
    @ManyToOne(() => Producto, { nullable: true, })
    public productoAttr?: Producto;
    @ApiProperty({ example: 'Llave foranea brand.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_producto: number;

    @ApiProperty({ example: 'Nombre del atributo (ej. "color")' })
    @Index("idx_attribute_key")
    @Column({ length: 100 })
    public attribute_key: string;

    @ApiProperty({ example: 'Valor del atributo (ej. "rojo")' })
    @Column({ length: 400 })
    public attribute_value: string;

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
export default ProductAttribute;