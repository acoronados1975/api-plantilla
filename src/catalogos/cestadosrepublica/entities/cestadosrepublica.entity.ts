import { Column, Entity, OneToMany, Index, PrimaryGeneratedColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import Usuarios from "src/usuarios/entities/usuario.entity";


@Entity('cestadosrepublica')
class Cestadosrepublica{

    @ApiProperty({ example: '1' })
    @PrimaryGeneratedColumn('identity', {generatedIdentity: 'ALWAYS'})
    cest_id: number;

    @ApiProperty({ example: 'Llave de SEPOMEX: CATALOG_KEY' })
    @Index("catalog_key")
    @Column({ type: "varchar", width: 10, nullable: true })
    catalog_key: string;

    @ApiProperty({ example: 'Nombre oficial de la entidad federativa' })
    @Index("entidad_federativa")
    @Column({ type: "varchar", width: 100, nullable: true })
    entidad_federativa: string;

    @ApiProperty({ example: 'Abreviatura del catálogo de SEPOMEX' })
    @Column({ type: "varchar", width: 2, nullable: true })
    abreviatura: string;

    @OneToMany(() => Usuarios, (usuarios) => usuarios.entidad)
    usuarios: Usuarios[] 
   
}
export default Cestadosrepublica;