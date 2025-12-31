import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    SELECT
  to_char(date_trunc('week', fecha_pago), 'DD "al" ') || 
  to_char(date_trunc('week', fecha_pago) + interval '6 days', 'DD TMMonth') AS rango_semana,
  SUM(monto_pago) AS total_semana
FROM
  pagos_diferidos
WHERE
  fecha_pago >= date_trunc('week', current_date)
  AND fecha_pago < date_trunc('week', current_date) + interval '5 weeks'
GROUP BY
  date_trunc('week', fecha_pago)
ORDER BY
  date_trunc('week', fecha_pago)
  `,
})
export class PronosticoCobranza {
  @ViewColumn({ name: 'rango_semana' })
  rango_semana: string;

  @ViewColumn({ name: 'total_semana' })
  total_semana: number;

}