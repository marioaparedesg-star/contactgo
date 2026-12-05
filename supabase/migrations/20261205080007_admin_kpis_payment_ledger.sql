CREATE OR REPLACE VIEW public.admin_kpis WITH (security_invoker=true) AS
WITH hoy_rd AS (
         SELECT (now() AT TIME ZONE 'America/Santo_Domingo'::text)::date AS d,
            (((now() AT TIME ZONE 'America/Santo_Domingo'::text) - '30 days'::interval) AT TIME ZONE 'America/Santo_Domingo'::text) AS desde_30d,
            (((now() AT TIME ZONE 'America/Santo_Domingo'::text) - '7 days'::interval) AT TIME ZONE 'America/Santo_Domingo'::text) AS desde_7d
        ), cobros AS (
         SELECT op.monto,
            (op.created_at AT TIME ZONE 'America/Santo_Domingo'::text)::date AS fecha,
            op.order_id
           FROM order_payments op
             LEFT JOIN orders o ON o.id = op.order_id
          WHERE op.order_id IS NOT NULL
            AND COALESCE(o.es_prueba, false) = false
        UNION ALL
         SELECT GREATEST(o.total - COALESCE(sum(op.monto), 0::numeric), 0::numeric) AS monto,
            (o.pagado_en AT TIME ZONE 'America/Santo_Domingo'::text)::date AS fecha,
            o.id AS order_id
           FROM orders o
             LEFT JOIN order_payments op ON op.order_id = o.id
          WHERE o.pago_estado = 'pagado'::text
            AND o.estado <> 'cancelado'::text
            AND COALESCE(o.es_prueba, false) = false
          GROUP BY o.id, o.total, o.pagado_en
         HAVING GREATEST(o.total - COALESCE(sum(op.monto), 0::numeric), 0::numeric) > 0.5
        UNION ALL
         SELECT cm.monto,
            cm.fecha,
            cm.order_id
           FROM cash_movements cm
          WHERE cm.categoria = 'venta'::text
            AND cm.tipo = 'ingreso'::text
            AND cm.order_id IS NULL
            AND cm.order_payment_id IS NULL
        ), cobros_por_pedido AS (
         SELECT cm.order_id,
            sum(cm.monto) AS cobrado
           FROM cobros cm
          WHERE cm.order_id IS NOT NULL
          GROUP BY cm.order_id
        ), pedidos_activos AS (
         SELECT o.id,
            o.fecha,
            o.estado,
            o.total,
            GREATEST(o.total -
                CASE
                    WHEN o.pago_estado = 'pagado'::text THEN o.total
                    ELSE COALESCE(cpp.cobrado, 0::numeric)
                END, 0::numeric) AS saldo_pendiente
           FROM orders o
             LEFT JOIN cobros_por_pedido cpp ON cpp.order_id = o.id
          WHERE o.estado <> 'cancelado'::text AND COALESCE(o.es_prueba, false) = false
        ), cobros_30d_por_pedido AS (
         SELECT c.order_id,
            sum(c.monto) AS cobrado
           FROM cobros c
             CROSS JOIN hoy_rd h
          WHERE c.fecha >= (h.d - 30) AND c.order_id IS NOT NULL
          GROUP BY c.order_id
        )
 SELECT ( SELECT count(*) AS count
           FROM orders o
             CROSS JOIN hoy_rd h
          WHERE o.fecha >= h.desde_30d AND o.estado <> 'cancelado'::text AND COALESCE(o.es_prueba, false) = false) AS orders_30d,
    ( SELECT count(*) AS count
           FROM orders o
             CROSS JOIN hoy_rd h
          WHERE o.fecha >= h.desde_7d AND o.estado <> 'cancelado'::text AND COALESCE(o.es_prueba, false) = false) AS orders_7d,
    ( SELECT COALESCE(sum(c.monto), 0::numeric) AS "coalesce"
           FROM cobros c
             CROSS JOIN hoy_rd h
          WHERE c.fecha >= (h.d - 30)) AS revenue_30d,
    ( SELECT COALESCE(sum(c.monto), 0::numeric) AS "coalesce"
           FROM cobros c
             CROSS JOIN hoy_rd h
          WHERE c.fecha >= (h.d - 7)) AS revenue_7d,
    ( SELECT COALESCE(avg(o.total), 0::numeric) AS "coalesce"
           FROM orders o
             CROSS JOIN hoy_rd h
          WHERE o.pago_estado = 'pagado'::text AND o.pagado_en >= h.desde_30d AND o.estado <> 'cancelado'::text AND COALESCE(o.es_prueba, false) = false) AS avg_order_value,
    ( SELECT count(*) AS count
           FROM orders o
          WHERE o.estado = 'entregado'::text AND COALESCE(o.es_prueba, false) = false) AS delivered_total,
    ( SELECT count(*) AS count
           FROM orders o
          WHERE o.estado = 'cancelado'::text AND COALESCE(o.es_prueba, false) = false) AS cancelled_total,
    ( SELECT count(*) AS count
           FROM profiles p
          WHERE p.role = 'customer'::text) AS total_customers,
    ( SELECT COALESCE(sum(c.monto), 0::numeric) AS "coalesce"
           FROM cobros c
             CROSS JOIN hoy_rd h
          WHERE c.fecha = h.d) AS revenue_hoy,
    ( SELECT COALESCE(sum(pa.saldo_pendiente), 0::numeric) AS "coalesce"
           FROM pedidos_activos pa
             CROSS JOIN hoy_rd h
          WHERE pa.saldo_pendiente > 0::numeric AND pa.fecha >= h.desde_30d) AS por_cobrar_activo,
    ( SELECT COALESCE(sum(pa.saldo_pendiente), 0::numeric) AS "coalesce"
           FROM pedidos_activos pa
             CROSS JOIN hoy_rd h
          WHERE pa.saldo_pendiente > 0::numeric AND pa.fecha < h.desde_30d) AS por_cobrar_viejo,
    ( SELECT count(*) AS count
           FROM pedidos_activos pa
             CROSS JOIN hoy_rd h
          WHERE pa.saldo_pendiente > 0::numeric AND pa.fecha >= h.desde_30d) AS pedidos_por_cobrar_activo,
    ( SELECT count(*) AS count
           FROM pedidos_activos pa
             CROSS JOIN hoy_rd h
          WHERE pa.saldo_pendiente > 0::numeric AND pa.fecha < h.desde_30d) AS pedidos_por_cobrar_viejo,
    ( SELECT count(*) AS count
           FROM orders o
             CROSS JOIN hoy_rd h
          WHERE o.estado = 'entregado'::text AND COALESCE(o.es_prueba, false) = false AND o.entregado_at >= h.desde_30d) AS delivered_30d;