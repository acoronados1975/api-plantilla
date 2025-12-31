import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, OneToMany, Entity, Index, ManyToMany, JoinTable } from "typeorm";
import AgentRoute from "src/agent_routes/entities/agent_route.entity";
import Ccolonia from "src/catalogos/ccolonias/entities/ccolonia.entity";

@Entity('route')
class Route {

  @ApiProperty({ example: 'llave primaria.' })
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  public id_ruta: number;

  @Column({ length: 400 })
  @Index("idx_nombre_ruta")
  nombre: string;

  @Column({ type: "text", nullable: true })
  descripcion: string;

  @ApiProperty({ example: 'Estatus del producto.' })
  @Column({ type: "int", width: 1, default: 1 })
  public estatus: number;

  @ApiProperty({ example: 'ID estado.' })
  @Column({ type: "int", width: 20 })
  public cest_id: number;

  @Column({ type: "text", nullable: true })
  efe_key: string;

  @Column({ type: "text", nullable: true })
  catalog_key: string;

  @ApiProperty({ example: 'ID municipio.' })
  @Column({ type: "int", width: 20 })
  public cmun_id: number;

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

  @OneToMany(() => AgentRoute, (agentRoute) => agentRoute.route)
  agentRoute: AgentRoute[]

  @ManyToMany(() => Ccolonia)
  @JoinTable({
    name: 'route_colonias',
    joinColumn: { name: 'rutaId', referencedColumnName: 'id_ruta' },
    inverseJoinColumn: { name: 'coloniaId', referencedColumnName: 'colo_id' },
  })
  colonias: Ccolonia[];

}
export default Route