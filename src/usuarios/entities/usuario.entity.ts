import { Exclude } from 'class-transformer';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinColumn,
  OneToOne,
  Index,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import LocalFile from './localfile.entity';
import Cestadosrepublica from 'src/catalogos/cestadosrepublica/entities/cestadosrepublica.entity';
import Cmunicipio from 'src/catalogos/cmunicipios/entities/cmunicipio.entity';
import Ccolonia from 'src/catalogos/ccolonias/entities/ccolonia.entity';
import Roles from 'src/roles/entities/role.entity';
import Payment from 'src/payments/entities/payment.entity';
import Aval from 'src/avales/entities/avale.entity';
import { CuentaCliente } from 'src/cuentas/entities/cuenta_clientes.entity';


@Entity('usuarios')
class Usuarios {
  @PrimaryGeneratedColumn('identity', { generatedIdentity: 'ALWAYS' })
  id_usuario: number;

  @Index("idx_nombre_usuario")
  @Column({ length: 100 })
  nombre: string;

  @Index("idx_primer_apellido")
  @Column({ length: 100 })
  primer_apellido: string;

  @Column({ length: 100, nullable: true })
  segundo_apellido?: string;

  @Index("rfc")
  @Column({ type: "varchar", length: 16, nullable: true })
  rfc?: string;

  @Column({ type: "varchar", length: 18, nullable: true })
  curp?: string;

  @ManyToOne(() => Cestadosrepublica, { nullable: true })
  @JoinColumn({ name: 'cest_id' })
  entidad?: Cestadosrepublica;

  @Column({ name: 'cest_id', nullable: true, type: 'int4' })
  cest_id?: number;

  @ManyToOne(() => Cmunicipio, { nullable: true })
  @JoinColumn({ name: 'cmun_id' })
  municipio?: Cmunicipio;

  @Column({ name: 'cmun_id', nullable: true, type: 'int4' })
  cmun_id?: number;

  @ManyToOne(() => Ccolonia, { nullable: true })
  @JoinColumn({ name: 'colo_id' })
  colonia?: Ccolonia;

  @Column({ name: 'colo_id', nullable: true, type: 'int4' })
  colo_id?: number;

  @Column({ type: "varchar", length: 255, nullable: true })
  domicilio?: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  numero_int?: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  numero_ext?: string;

  @Column({ type: "varchar", length: 5, nullable: true })
  cp?: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  telefono?: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  whatsapp?: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  @Exclude()
  password?: string;

  @Column({ nullable: true })
  phoneNumber?: string;

  @OneToOne(() => LocalFile, { nullable: true })
  @JoinColumn({ name: 'avatarId' })
  avatar?: LocalFile;

  @Column({ type: "int", nullable: true })
  avatarId?: number;

  @Column({ name: 'id_estatus', type: 'int4', default: 1 })
  id_estatus: number;

  @Column({ nullable: true })
  perfil?: string;

  @Column({ name: 'id_rol', nullable: true, type: 'int4' })
  id_rol?: number;

  @Column({ name: 'created_by', nullable: true, type: 'int4' })
  created_by?: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'update_by', nullable: true, type: 'int4' })
  update_by?: number;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @Column({ name: 'delete_by', nullable: true, type: 'int4' })
  delete_by?: number;

  @DeleteDateColumn({ type: 'date', nullable: true })
  deleteAt?: Date;

  public fullName: string;


  @ManyToOne(() => Roles, (roles) => roles.usuarios)
  @JoinColumn({ name: 'id_rol' })
  roles?: Roles;

  @OneToMany(() => Payment, (cliente) => cliente.cliente)
  cliente?: Payment[];

  @OneToMany(() => Payment, (cobrador) => cobrador.cobrador)
  cobrador?: Payment[];

  @OneToMany(() => Aval, (avales) => avales.cliente)
  avales?: Aval[];

  @OneToMany(() => CuentaCliente, (cuenta) => cuenta.cliente)
  cuentas?: CuentaCliente[];
}
export default Usuarios;

