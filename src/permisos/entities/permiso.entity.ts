import {
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import Rel_rol_permiso from './rel_rol_permiso.entity';

@Entity('permisos')
class Permisos {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id_per: number;

  @ApiProperty({ example: 'Nombre del permiso, ej. editar usuarios.' })
  @Index('idx_nombre_permiso')
  @Column({ type: 'varchar', length: 100 })
  nombre_permiso: string;

  @ApiProperty({ example: 'Clave del permiso' })
  @Column({ type: 'varchar', length: 50, unique: true })
  clave: string;

  @ApiProperty({
    example: 'ID del padre para agrupar permisos. NULL para permisos raíz.',
  })
  @Column({ type: 'int', nullable: true })
  id_padre: number;

  @ApiProperty({
    example: 'Tipo de permiso: MODULE, GROUP, o ACTION.',
    enum: ['MODULE', 'GROUP', 'ACTION'],
  })
  @Column({ type: 'enum', enum: ['MODULE', 'GROUP', 'ACTION'] })
  tipo: string;

  @ApiProperty({ example: 'Estatus del permiso: 1 (Activo), 0 (Inactivo).' })
  @Column({ type: 'int', default: 1 })
  estatus: number;

  @ApiProperty({ example: 'ID del usuario que crea el registro.' })
  @Column({ type: 'int', nullable: true })
  created_by: number;

  @ApiProperty({ example: 'ID del usuario que actualiza el registro.' })
  @Column({ type: 'int', nullable: true })
  update_by: number;

  @ApiProperty({ example: 'ID del usuario que elimina el registro.' })
  @Column({ type: 'int', nullable: true })
  delete_by: number;

  @ApiProperty({ example: 'Fecha de creación del registro.' })
  @CreateDateColumn({ type: 'date', nullable: true })
  createdAt!: Date;

  @ApiProperty({ example: 'Fecha de la última actualización del registro.' })
  @UpdateDateColumn({ type: 'date', nullable: true })
  updatedAt!: Date;

  @ApiProperty({ example: 'Fecha de eliminación del registro (borrado suave).' })
  @Column({ type: 'date', nullable: true })
  deleteAt: string;

  @OneToMany(() => Rel_rol_permiso, (rel_rol_permiso) => rel_rol_permiso.permisos)
  rel_rol_permiso: Rel_rol_permiso[];
}
export default Permisos;