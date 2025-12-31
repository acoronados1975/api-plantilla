import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    WITH PagosDiferidosHastaFecha AS (
        -- Suma los montos de pagos diferidos cuya fecha de pago es <= a la fecha actual
        SELECT
            pd.id_venta,
            SUM(pd.monto_pago) AS MontoDebidoHastaFecha
        FROM
            pagos_diferidos pd
        WHERE
            pd.fecha_pago <= CURRENT_DATE
        GROUP BY
            pd.id_venta
    ),
    PagosRealizadosHastaFecha AS (
        -- Suma los montos de pagos realizados cuya fecha de pago es <= a la fecha actual
        SELECT
            p.id_venta,
            SUM(p.amount) AS MontoPagadoHastaFecha
        FROM
            payment p
        WHERE
            p.payment_date <= CURRENT_DATE
        GROUP BY
            p.id_venta
    )
    SELECT
        v.id_venta AS "idventa",
        u.nombre || ' ' || u.primer_apellido || ' ' || u.segundo_apellido AS "cliente",
        COALESCE(pdh.MontoDebidoHastaFecha, 0) AS "monto_que_debio_realizar",
        COALESCE(prh.MontoPagadoHastaFecha, 0) AS "pagos_hechos",
        (COALESCE(prh.MontoPagadoHastaFecha, 0) - COALESCE(pdh.MontoDebidoHastaFecha, 0)) AS "diferencia"
    FROM
        ventas v
    INNER JOIN
        usuarios u ON v.id_usuario = u.id_usuario
    LEFT JOIN
        PagosDiferidosHastaFecha pdh ON v.id_venta = pdh.id_venta
    LEFT JOIN
        PagosRealizadosHastaFecha prh ON v.id_venta = prh.id_venta
    WHERE
        v.estatus = 1  -- 🔥 Solo ventas activas
    ORDER BY
        v.id_venta;
  `,
})
export class ComparativaDiferidosPayments {
  @ViewColumn({ name: 'idventa' })
  idventa: number;

  @ViewColumn({ name: 'cliente' })
  cliente: string;

  @ViewColumn({ name: 'monto_que_debio_realizar' })
  monto_que_debio_realizar: number;

  @ViewColumn({ name: 'pagos_hechos' })
  pagos_hechos: number;

  @ViewColumn({ name: 'diferencia' })
  diferencia: number;
}
