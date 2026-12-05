CREATE OR REPLACE FUNCTION public.sync_paid_orders_cash()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_order record;
  v_recorded numeric;
  v_missing numeric;
  v_count integer := 0;
  v_total numeric := 0;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para conciliar caja.' USING ERRCODE = '42501';
  END IF;

  FOR v_order IN
    SELECT o.id, o.numero_orden, o.total, o.pagado_en, o.cliente_nombre
    FROM public.orders o
    WHERE o.pago_estado = 'pagado'
      AND COALESCE(o.es_prueba, false) = false
      AND o.estado <> 'cancelado'
    ORDER BY o.pagado_en NULLS LAST, o.id
    FOR UPDATE
  LOOP
    SELECT COALESCE(SUM(cm.monto), 0)
    INTO v_recorded
    FROM public.cash_movements cm
    WHERE cm.order_id = v_order.id
      AND cm.tipo = 'ingreso';

    v_missing := GREATEST(0, COALESCE(v_order.total, 0) - v_recorded);
    IF v_missing > 0.5 THEN
      INSERT INTO public.cash_movements (
        tipo, categoria, descripcion, monto, metodo, referencia,
        order_id, fecha, notas
      ) VALUES (
        'ingreso',
        'venta',
        'Saldo conciliado de venta ' || COALESCE(v_order.numero_orden, '') ||
          CASE WHEN v_order.cliente_nombre IS NOT NULL THEN ' — ' || v_order.cliente_nombre ELSE '' END,
        v_missing,
        'ajuste',
        v_order.numero_orden,
        v_order.id,
        COALESCE((v_order.pagado_en AT TIME ZONE 'America/Santo_Domingo')::date,
                 (now() AT TIME ZONE 'America/Santo_Domingo')::date),
        'Conciliación automática: diferencia entre el total pagado y los ingresos registrados en caja'
      );
      v_count := v_count + 1;
      v_total := v_total + v_missing;
    END IF;
  END LOOP;

  RETURN jsonb_build_object('inserted_count', v_count, 'total_reconciled', v_total);
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.sync_paid_orders_cash() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sync_paid_orders_cash() TO authenticated, service_role;
