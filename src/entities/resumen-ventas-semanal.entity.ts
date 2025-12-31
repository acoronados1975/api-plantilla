import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    SELECT
        'del ' ||
        EXTRACT(DAY FROM DATE_TRUNC('week', v.fecha)) || ' al ' ||
        EXTRACT(DAY FROM (DATE_TRUNC('week', v.fecha) + INTERVAL '6 days')) ||
        ' de ' ||
        LOWER(TO_CHAR(DATE_TRUNC('week', v.fecha), 'Month')) AS "Semana",
        COUNT(DISTINCT v.id_venta) AS "No. de ventas",
        TRUNC(SUM(((vd.cantidad * vd.precio_unitario) - vd.descuento) * (1 + 0.16)), 2) AS "Monto"
    FROM
        ventas v
    INNER JOIN
        ventas_detalle vd ON v.id_venta = vd.id_venta
    WHERE
        v.fecha >= (SELECT MAX(fecha) - INTERVAL '5 weeks' FROM ventas)
        AND v.fecha <= (SELECT MAX(fecha) FROM ventas)
        AND v.estatus = 1
    GROUP BY
        DATE_TRUNC('week', v.fecha)
    ORDER BY
        DATE_TRUNC('week', v.fecha)
  `,
})
export class ResumenVentasSemanal {
  @ViewColumn({ name: 'Semana' })
  semana: string;

  @ViewColumn({ name: 'No. de ventas' })
  noDeVentas: number;

  @ViewColumn({ name: 'Monto' })
  monto: number;
}