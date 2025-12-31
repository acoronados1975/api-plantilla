import { ViewColumn, ViewEntity } from 'typeorm';

@ViewEntity({
  expression: `
    WITH "CalculatedSalesTotals" AS (
        -- Calcula el total de cada venta sumando los detalles de ventas_detalle
        -- y agregando el IVA desde la tabla ventas.
        SELECT
            vd.id_venta,
            SUM(vd.cantidad * vd.precio_unitario - vd.descuento) * (1 + MAX(v.iva) / 100.0) AS "total_calculado_por_venta"
        FROM
            ventas_detalle vd
        INNER JOIN -- Unimos con 'ventas' para obtener la columna 'iva'
            ventas v ON vd.id_venta = v.id_venta
        GROUP BY
            vd.id_venta
    ),
    "ExpectedPaymentsBySale" AS (
        -- Suma los montos de pagos diferidos que debieron realizarse hasta la fecha actual por cada venta
        SELECT
            pd.id_venta,
            SUM(pd.monto_pago) AS "monto_debido_total_a_fecha"
        FROM
            pagos_diferidos pd
        WHERE
            pd.fecha_pago <= CURRENT_DATE
        GROUP BY
            pd.id_venta
    ),
    "ActualPaymentsBySale" AS (
        -- Suma los montos de pagos realizados por cada venta, incluyendo el pivote de los últimos 10 días
        SELECT
            p.id_venta,
            SUM(CASE WHEN p.payment_date = CURRENT_DATE THEN p.amount ELSE 0 END) AS "pagos_hoy",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '1 day' THEN p.amount ELSE 0 END) AS "pagos_hace_1_dia",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '2 days' THEN p.amount ELSE 0 END) AS "pagos_hace_2_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '3 days' THEN p.amount ELSE 0 END) AS "pagos_hace_3_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '4 days' THEN p.amount ELSE 0 END) AS "pagos_hace_4_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '5 days' THEN p.amount ELSE 0 END) AS "pagos_hace_5_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '6 days' THEN p.amount ELSE 0 END) AS "pagos_hace_6_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '7 days' THEN p.amount ELSE 0 END) AS "pagos_hace_7_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '8 days' THEN p.amount ELSE 0 END) AS "pagos_hace_8_dias",
            SUM(CASE WHEN p.payment_date = CURRENT_DATE - INTERVAL '9 days' THEN p.amount ELSE 0 END) AS "pagos_hace_9_dias",
            SUM(CASE WHEN p.payment_date <= CURRENT_DATE THEN p.amount ELSE 0 END) AS "monto_pagado_total_a_fecha"
        FROM
            payment p
        WHERE p.estatus=1
        GROUP BY
            p.id_venta
    )
    SELECT
        v.id_venta,
        cc.numero_cuenta,
        cc.folio,
        -- Concatenación de nombre completo, incluyendo segundo_apellido si existe
        u.nombre || ' ' || u.primer_apellido || COALESCE(' ' || u.segundo_apellido, '') AS "nombre_cliente",
        -- Pagos recibidos en los últimos 10 días desde la CTE de pagos
        COALESCE(aps."pagos_hoy", 0) AS "pagos_hoy",
        COALESCE(aps."pagos_hace_1_dia", 0) AS "pagos_hace_1_dia",
        COALESCE(aps."pagos_hace_2_dias", 0) AS "pagos_hace_2_dias",
        COALESCE(aps."pagos_hace_3_dias", 0) AS "pagos_hace_3_dias",
        COALESCE(aps."pagos_hace_4_dias", 0) AS "pagos_hace_4_dias",
        COALESCE(aps."pagos_hace_5_dias", 0) AS "pagos_hace_5_dias",
        COALESCE(aps."pagos_hace_6_dias", 0) AS "pagos_hace_6_dias",
        COALESCE(aps."pagos_hace_7_dias", 0) AS "pagos_hace_7_dias",
        COALESCE(aps."pagos_hace_8_dias", 0) AS "pagos_hace_8_dias",
        COALESCE(aps."pagos_hace_9_dias", 0) AS "pagos_hace_9_dias",
        -- Total de la venta calculado desde la CTE
        COALESCE(cst.total_calculado_por_venta, 0) AS "total_venta_calculado",
        -- Monto que debió pagar a la fecha actual desde la CTE
        COALESCE(epbs.monto_debido_total_a_fecha, 0) AS "monto_que_debio_pagar_a_la_fecha",
        -- NUEVA COLUMNA: Pagos realizados (total)
        COALESCE(aps.monto_pagado_total_a_fecha, 0) AS "pagos_realizados_total",
        -- Saldo (Pagos realizados a la fecha - Monto que debió pagar a la fecha)
        (
            COALESCE(aps.monto_pagado_total_a_fecha, 0) -
            COALESCE(epbs.monto_debido_total_a_fecha, 0)
        ) AS "saldo"
    FROM
        ventas v
    INNER JOIN
        cuentas_cliente cc ON v.id_cuenta = cc.id_cuenta
    INNER JOIN
        usuarios u ON v.id_usuario = u.id_usuario
    INNER JOIN
        "CalculatedSalesTotals" cst ON v.id_venta = cst.id_venta
    LEFT JOIN
        "ExpectedPaymentsBySale" epbs ON v.id_venta = epbs.id_venta
    LEFT JOIN
        "ActualPaymentsBySale" aps ON v.id_venta = aps.id_venta
    WHERE v.estatus=1
    ORDER BY
        v.id_venta
  `,
})
export class VistaReporteGeneralVentas {
    @ViewColumn({ name: 'id_venta' })
    id_venta: number; // Suponiendo que id_venta es un número

    @ViewColumn({ name: 'numero_cuenta' })
    numero_cuenta: string;

    @ViewColumn({ name: 'folio' })
    folio: string;

    @ViewColumn({ name: 'nombre_cliente' })
    nombre_cliente: string;

    @ViewColumn({ name: 'pagos_hoy' })
    pagos_hoy: number;

    @ViewColumn({ name: 'pagos_hace_1_dia' })
    pagos_hace_1_dia: number;

    @ViewColumn({ name: 'pagos_hace_2_dias' })
    pagos_hace_2_dias: number;

    @ViewColumn({ name: 'pagos_hace_3_dias' })
    pagos_hace_3_dias: number;

    @ViewColumn({ name: 'pagos_hace_4_dias' })
    pagos_hace_4_dias: number;

    @ViewColumn({ name: 'pagos_hace_5_dias' })
    pagos_hace_5_dias: number;

    @ViewColumn({ name: 'pagos_hace_6_dias' })
    pagos_hace_6_dias: number;

    @ViewColumn({ name: 'pagos_hace_7_dias' })
    pagos_hace_7_dias: number;

    @ViewColumn({ name: 'pagos_hace_8_dias' })
    pagos_hace_8_dias: number;

    @ViewColumn({ name: 'pagos_hace_9_dias' })
    pagos_hace_9_dias: number;

    @ViewColumn({ name: 'total_venta_calculado' })
    total_venta_calculado: number;

    @ViewColumn({ name: 'monto_que_debio_pagar_a_la_fecha' })
    monto_que_debio_pagar_a_la_fecha: number;

    @ViewColumn({ name: 'pagos_realizados_total' })
    pagos_realizados_total: number;

    @ViewColumn({ name: 'saldo' })
    saldo: number;
}