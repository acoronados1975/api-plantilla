import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    WITH semanas AS (
  SELECT 
    week_start,
    week_start + INTERVAL '6 days' AS week_end
  FROM generate_series(
    date_trunc('week', current_date) - INTERVAL '5 weeks', 
    date_trunc('week', current_date) + INTERVAL '5 weeks',
    INTERVAL '1 week'
  ) AS week_start
),
esperado AS (
  SELECT 
    date_trunc('week', fecha_pago) AS semana,
    SUM(monto_abono) AS total_esperado
  FROM pagos_diferidos
  GROUP BY 1
),
recibido AS (
  SELECT 
    date_trunc('week', payment_date) AS semana,
    SUM(amount) AS total_recibido
  FROM payment
  GROUP BY 1
)
SELECT 
  to_char(s.week_start, '"Semana del" DD') || ' al ' || to_char(s.week_end, 'DD "de" TMMonth') AS semana_label,
  s.week_start AS fecha_inicio,
  s.week_end AS fecha_fin,
  COALESCE(e.total_esperado, 0) AS pago_esperado,
  COALESCE(r.total_recibido, 0) AS monto_recibido,
  COALESCE(r.total_recibido, 0) - COALESCE(e.total_esperado, 0) AS diferencia
FROM semanas s
LEFT JOIN esperado e ON date_trunc('week', s.week_start) = e.semana
LEFT JOIN recibido r ON date_trunc('week', s.week_start) = r.semana
ORDER BY s.week_start;
  `,
})
export class ComparativaPronosticoCobrado {
  @ViewColumn({ name: 'semana_label' })
  semana_label: string;

  @ViewColumn({ name: 'fecha_inicio' })
  fecha_inicio: string;

  @ViewColumn({ name: 'fecha_fin' })
  fecha_fin: string;

  @ViewColumn({ name: 'pago_esperado' })
  pago_esperado: number;

  @ViewColumn({ name: 'monto_recibido' })
  monto_recibido: number;

  @ViewColumn({ name: 'diferencia' })
  diferencia: number;

}