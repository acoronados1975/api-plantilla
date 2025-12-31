import { Column, Entity, OneToMany, Index, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import Usuarios from "src/usuarios/entities/usuario.entity";



@Entity('ccolonia')
class Ccolonia {

    @ApiProperty({ example: '1' })
    @PrimaryGeneratedColumn('identity', {generatedIdentity: 'ALWAYS'})
    colo_id: number;

    @ApiProperty({ example: 'Código postal.' })
    @Index("idx_codigo")
    @Column({ type: 'varchar', width: 5, nullable: true })
    d_codigo: string;

    @ApiProperty({ example: 'Nombre del asentamiento' })
    @Index("d_asenta")
    @Column({ type: "varchar", width: 100, nullable: true })
    d_asenta: string;

    @ApiProperty({ example: 'Tipo de asentamiento.' })
    @Column({ type: "varchar", width: 50, nullable: true })
    d_tipo_asenta: string;

    @ApiProperty({ example: 'd_mnpio' })
    @Column({ type: "varchar", width: 50, nullable: true })
    d_mnpio: string;

    @ApiProperty({ example: 'd_estado' })
    @Column({ type: "varchar", width: 50, nullable: true })
    d_estado: string;

    @ApiProperty({ example: 'd_ciudad' })
    @Column({ type: "varchar", width: 50, nullable: true })
    d_ciudad: string;

    @ApiProperty({ example: 'd_cp' })
    @Column({ type: "varchar", width: 10, nullable: true })
    d_cp: string;

    @ApiProperty({ example: 'c_estado' })
    @Column({ type: "varchar", width: 10, nullable: true })
    c_estado: string;

    @ApiProperty({ example: 'c_oficina' })
    @Column({ type: "varchar", width: 10, nullable: true })
    c_oficina: string;

    @ApiProperty({ example: 'c_tipo_asenta' })
    @Column({ type: "varchar", width: 10, nullable: true })
    c_tipo_asenta: string;

    @ApiProperty({ example: 'c_mnpio' })
    @Column({ type: "varchar", width: 10, nullable: true })
    c_mnpio: string;

    @ApiProperty({ example: 'd_zona' })
    @Column({ type: "varchar", width: 20, nullable: true })
    d_zona: string;

    @ApiProperty({ example: 'c_cve_ciudad' })
    @Index("c_cve_ciudad")
    @Column({ type: "int", width: 10, nullable: true })
    c_cve_ciudad: number;

    @ApiProperty({ example: 'Activo' })
    @Column({ type: "int", width: 1, default: 1 })
    colo_activo: number;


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

    @OneToMany(() => Usuarios, (usuarios) => usuarios.colonia)
    usuarios: Usuarios[]

}
export default Ccolonia;