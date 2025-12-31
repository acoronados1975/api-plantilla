import { ApiProperty } from "@nestjs/swagger";
import { PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, JoinColumn, ManyToOne, Entity } from "typeorm";
import Route from "src/routes/entities/route.entity";
import Usuarios from "src/usuarios/entities/usuario.entity";

@Entity('agent_route')
class AgentRoute {

    @ApiProperty({ example: 'llave primaria.' })
    @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
    public id_aroute: number;

    @JoinColumn({ name: 'id_ruta' })
    @ManyToOne(() => Route, { nullable: true, })
    public route?: Route;
    @ApiProperty({ example: 'Llave foranea brand.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_ruta: number;


    @JoinColumn({ name: 'id_usuario' })
    @ManyToOne(() => Usuarios, { nullable: true, })
    public usuarios?: Usuarios;
    @ApiProperty({ example: 'Llave foranea brand.' })
    @Column({ type: "int", width: 12, nullable: true })
    public id_usuario: number;

    @Column({ type: 'date', nullable: true })
    public assigned_at: string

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
export default AgentRoute