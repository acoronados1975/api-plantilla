import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    WITH ventas_semanales AS (
        SELECT 
            u.id_usuario AS id_vendedor,
            u.nombre || ' ' || u.primer_apellido || ' ' || COALESCE(u.segundo_apellido, '') AS vendedor,
            DATE_PART('year', v.fecha)::int AS anio,
            DATE_TRUNC('week', v.fecha)::date AS semana_inicio,
            SUM(((vd.cantidad * vd.precio_unitario) - vd.descuento) * (1 + (v.iva::numeric / 100))) AS monto_total,
            COUNT(DISTINCT v.id_venta) AS numero_ventas
        FROM ventas v
        INNER JOIN usuarios u ON u.id_usuario = v.id_vendedor
        INNER JOIN ventas_detalle vd ON vd.id_venta = v.id_venta
        WHERE v.fecha >= CURRENT_DATE - interval '5 weeks'
          AND v.estatus = 1
          AND v."deleteAt" IS NULL
          AND vd."deleteAt" IS NULL
        GROUP BY u.id_usuario, vendedor, anio, semana_inicio
    )
    SELECT
        id_vendedor,
        vendedor,
        anio,
        SUM(CASE WHEN semana_inicio = date_trunc('week', CURRENT_DATE) - interval '4 weeks' THEN monto_total ELSE 0 END) AS "semana1",
        SUM(CASE WHEN semana_inicio = date_trunc('week', CURRENT_DATE) - interval '3 weeks' THEN monto_total ELSE 0 END) AS "semana2",
        SUM(CASE WHEN semana_inicio = date_trunc('week', CURRENT_DATE) - interval '2 weeks' THEN monto_total ELSE 0 END) AS "semana3",
        SUM(CASE WHEN semana_inicio = date_trunc('week', CURRENT_DATE) - interval '1 week' THEN monto_total ELSE 0 END) AS "semana4",
        SUM(CASE WHEN semana_inicio = date_trunc('week', CURRENT_DATE) THEN monto_total ELSE 0 END) AS "semana5",
        SUM(numero_ventas) AS "numero_ventas"
    FROM ventas_semanales
    GROUP BY id_vendedor, vendedor, anio
    ORDER BY anio, id_vendedor;
  `,
})
export class ReporteVentasSemanal {
  @ViewColumn({ name: 'id_vendedor' })
  idVendedor: number;

  @ViewColumn({ name: 'vendedor' })
  vendedor: string;

  @ViewColumn({ name: 'anio' })
  anio: number;

  @ViewColumn({ name: 'semana1' })
  semana1: number;

  @ViewColumn({ name: 'semana2' })
  semana2: number;

  @ViewColumn({ name: 'semana3' })
  semana3: number;

  @ViewColumn({ name: 'semana4' })
  semana4: number;

  @ViewColumn({ name: 'semana5' })
  semana5: number;

  @ViewColumn({ name: 'numero_ventas' })
  numeroVentas: number;
}
