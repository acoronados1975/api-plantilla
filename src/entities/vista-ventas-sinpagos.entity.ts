import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    WITH "CalculatedSalesTotals" AS (
        SELECT
            vd.id_venta,
            SUM(vd.cantidad * vd.precio_unitario - vd.descuento) * (1 + MAX(v.iva) / 100.0) AS "total_calculado_por_venta"
        FROM
            ventas_detalle vd
        INNER JOIN 
            ventas v ON vd.id_venta = v.id_venta
        GROUP BY
            vd.id_venta
    )
    SELECT
        v.id_venta,
        v.fecha,
        cc.numero_cuenta,
        cc.folio,
        u.nombre || ' ' || u.primer_apellido || COALESCE(' ' || u.segundo_apellido, '') AS "nombre_cliente",
        COALESCE(cst.total_calculado_por_venta, 0) AS "total_venta_calculado"
    FROM ventas v
    INNER JOIN cuentas_cliente cc ON v.id_cuenta = cc.id_cuenta
    INNER JOIN usuarios u ON v.id_usuario = u.id_usuario
    INNER JOIN "CalculatedSalesTotals" cst ON v.id_venta = cst.id_venta
    LEFT JOIN payment p ON v.id_venta = p.id_venta
    WHERE v.estatus = 1
      AND p.id_pay IS NULL
    ORDER BY v.id_venta
  `,
})
export class VistaVentasSinPagos {
  @ViewColumn({ name: 'id_venta' })
  id_venta: number;

  @ViewColumn({ name: 'fecha' })
  fecha: Date;

  @ViewColumn({ name: 'numero_cuenta' })
  numero_cuenta: string;

  @ViewColumn({ name: 'folio' })
  folio: string;

  @ViewColumn({ name: 'nombre_cliente' })
  nombre_cliente: string;

  @ViewColumn({ name: 'total_venta_calculado' })
  total_venta_calculado: number;
}
