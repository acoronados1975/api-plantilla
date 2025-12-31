import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import Categorias from "src/categorias/entities/categorias.entity";
import Brand from "src/brands/entities/brand.entity";
import ProductImage from "src/product_images/entities/product_image.entity";
import ProductAttribute from "src/product_attributes/entities/product_attribute.entity";

@Entity('productos')
class Producto {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_producto: number;

    @ApiProperty({ example: 'Nombre del producto: string.' })
    @Index("idx_nombre_producto")
    @Column({ length: 400 })
    public nombre_producto: string;

    @ApiProperty({ example: 'Descripción del producto: string.' })
    @Column({ type: "text", nullable: true })
    public descripcion_producto: string;

    @JoinColumn({ name: 'id_categoria' })
    @ManyToOne(() => Categorias, { nullable: true, })
    public categorias?: Categorias;
    @ApiProperty({ example: 'Llave foranea de la categoria.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_categoria: number;


    @ApiProperty({ example: 'Llave foranea brand.' })
    @JoinColumn({ name: 'id_brand' })
    @ManyToOne(() => Brand, { nullable: true, })
    public brand?: Brand;
    @Column({ type: "int", width: 12, nullable: true })
    public id_brand: number;


    @ApiProperty({ example: 'Cantidad por unidad.' })
    @Column({ type: "int", width: 12, nullable: true })
    public cantidad_por_unidad: number;

    @ApiProperty({ example: 'Precio unitario.' })
    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0.0, nullable: true })
    public precio_unitario: number;

    @ApiProperty({ example: 'No. de unidades en stock.' })
    @Column({ type: "int", width: 12, nullable: true })
    public stock: number;

    @ApiProperty({ example: 'No. de unidades en proceso de orden.' })
    @Column({ type: "int", width: 12, nullable: true })
    public unidades_orden: number;

    @ApiProperty({ example: 'No. de unidades proceso de orden.' })
    @Column({ type: "int", width: 12, nullable: true })
    public stock_minimo: number;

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


    @OneToMany(() => ProductImage, (productImage) => productImage.producto)
    productImage: ProductImage[]

    @OneToMany(() => ProductAttribute, (productAttribute) => productAttribute.productoAttr)
    productAttribute: ProductAttribute[]

}
export default Producto;
