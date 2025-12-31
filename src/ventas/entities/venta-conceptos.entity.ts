import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, JoinColumn } from 'typeorm';
import Venta from './venta.entity';

// venta-concepto.entity.ts
export enum TipoConcepto {
  CARGO = 'cargo',
  BONIFICACION = 'bonificacion',
}

@Entity('venta_concepto')
export class VentaConcepto {
  @PrimaryGeneratedColumn('identity')
  id_concepto: number;

  @Column()
  id_venta: number;

  @ManyToOne(() => Venta, venta => venta.conceptos)
  @JoinColumn({ name: 'id_venta' })
  venta: Venta;

  @Column({ type: 'enum', enum: TipoConcepto })
  tipo: TipoConcepto;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  monto: number;

  @Column({ nullable: true })
  concepto_date?: Date;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: "int", width: 12, nullable: true })
  created_by: number;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: "int", width: 12, nullable: true })
  updated_by: number;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn({ nullable: true })
  deletedAt?: Date;
}


