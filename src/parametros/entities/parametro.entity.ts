
import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('parametros')
class Parametro {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_parametro: number;

    @ApiProperty({ example: 'IVA.' })
    @Column({ type: 'int', width: 5, default: 16 })
    public iva: number;

    @ApiProperty({ example: 'Nombre.' })
    @Column({ length: 200, nullable: true })
    public nombre_entidad: string;

    @ApiProperty({ example: 'Direción.' })
    @Column({ length: 200, nullable: true })
    public direccion_entidad: string;

    @ApiProperty({ example: 'Teléfono.' })
    @Column({ length: 200, nullable: true })
    public telefono_entidad: string;

    @ApiProperty({ example: 'Red social.' })
    @Column({ length: 200, nullable: true })
    public red_social1: string;

    @ApiProperty({ example: 'Red social.' })
    @Column({ length: 200, nullable: true })
    public red_social2: string;

    @ApiProperty({ example: 'Red social.' })
    @Column({ length: 200, nullable: true })
    public red_social3: string;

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
export default Parametro;