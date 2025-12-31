import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('coordenadas_campos')
export class CoordenadaCampo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  campo: string;

  @Column('int')
  x: number;

  @Column('int')
  y: number;

  @Column({ default: true })
  activo: boolean;

  @Column({ length: 50, default: 'default' })
  formato: string;
}
