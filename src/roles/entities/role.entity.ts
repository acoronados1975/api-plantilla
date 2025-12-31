import { Column, CreateDateColumn, UpdateDateColumn, Entity, PrimaryGeneratedColumn, OneToMany, Index } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import Usuarios from "src/usuarios/entities/usuario.entity";
import Rel_rol_permiso from "src/permisos/entities/rel_rol_permiso.entity";


@Entity('roles')
class Roles {

    @ApiProperty({ example: 1 })
    @PrimaryGeneratedColumn()
    id_rol: number;

    @ApiProperty({ example: 'Nombre del rol, ej. Administrador RH' })
    @Index("nombre_rol")
    @Column({ type: "varchar", width: 100 })
    nombre_rol: string;

    @ApiProperty({ example: 'Relación de los permisos vinculados al rol, almacenan los ids de la entidad permisos.' })
    @Column({ type: "varchar", width: 100, nullable: true })
    descripcion: string;

    @ApiProperty({ example: 'Estatus del permiso 1 Activo, 0 Inactivo.' })
    @Column({ type: "int", width: 1, default: 1 })
    estatus: number;

    @ApiProperty({ example: 'ID del usuario que agrega el registro.' })
    @Column({ type: "int", width: 12, nullable: true })
    created_by: number;

    @ApiProperty({ example: 'ID del usuario que actualiza el registro.' })
    @Column({ type: "int", width: 12, nullable: true })
    update_by: number;

    @ApiProperty({ example: 'ID del usuario que elimina el registro.' })
    @Column({ type: "int", width: 12, nullable: true })
    delete_by: number;

    @ApiProperty({ example: 'Fecha de alta del registro.' })
    @CreateDateColumn({ type: 'date', nullable: true })
    createdAt!: Date;

    @ApiProperty({ example: 'Fecha de alta de la actualización del registro.' })
    @UpdateDateColumn({ type: 'date', nullable: true })
    updatedAt!: Date;

    @ApiProperty({ example: 'Fecha de alta de eliminación del registro.' })
    @Column({ type: 'date', nullable: true })
    deleteAt!: string;

    @OneToMany(() => Usuarios, (usuarios) => usuarios.roles)
    usuarios: Usuarios[]

    @OneToMany(() => Rel_rol_permiso, (rel_rol_permiso) => rel_rol_permiso.roles)
    rel_rol_permiso: Rel_rol_permiso[]


}

export default Roles;
