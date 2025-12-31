import { Entity, PrimaryColumn, JoinColumn, ManyToOne } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import Roles from "src/roles/entities/role.entity";
import Permisos from "./permiso.entity";


@Entity('rel_rol_permiso')
class Rel_rol_permiso
{

    @ApiProperty({ example: 'ID del rol.' })
    @PrimaryColumn()
    id_rol: number;

    @ApiProperty({ example: 'ID del permiso.' })
    @PrimaryColumn()
    id_per: number;

    @ManyToOne(() => Roles, (roles) => roles.rel_rol_permiso)
    @JoinColumn({name:'id_rol'})
    roles: Roles

    @ManyToOne(() => Permisos, (permisos) => permisos.rel_rol_permiso)
    @JoinColumn({name:'id_per'})
    permisos: Permisos

}
export default Rel_rol_permiso;