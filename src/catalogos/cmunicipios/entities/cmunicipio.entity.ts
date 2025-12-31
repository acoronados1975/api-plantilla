import { Column, Entity, OneToMany, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import Usuarios from "src/usuarios/entities/usuario.entity";


@Entity('cmunicipio')
class Cmunicipio {

    @ApiProperty({ example: '1' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    cmun_id: string;


    // @JoinColumn({ name: 'efe_key' })
    // @ManyToOne(() => Cestadosrepublica, {
    //   nullable: true,
    // })
    // public estado?: Cestadosrepublica;

    @ApiProperty({ example: 'efe_key.' })
    @Column({ type: "varchar", width: 10, nullable: true })
    efe_key: string;

    @ApiProperty({ example: 'catalog_key.' })
    @Column({ type: "varchar", width: 10, nullable: true })
    catalog_key: string;


    @ApiProperty({ example: 'Municipio: León' })
    @Column({ type: "varchar", width: 100, nullable: true })
    municipio: string;

    @ApiProperty({ example: 'Activo' })
    @Column({ type: "int", width: 1, default: 1 })
    cmun_activo: number;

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

    @OneToMany(() => Usuarios, (usuarios) => usuarios.municipio)
    usuarios: Usuarios[]
}
export default Cmunicipio;