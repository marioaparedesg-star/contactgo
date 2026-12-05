CREATE OR REPLACE FUNCTION public.admin_record_order_payment(
  p_order_id uuid,
  p_monto numeric DEFAULT NULL,
  p_metodo text DEFAULT 'tarjeta',
  p_nota text DEFAULT NULL,
  p_notified boolean DEFAULT true,
  p_fill_remaining boolean DEFAULT false
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_order record;
  v_total_previo numeric := 0;
  v_restante numeric := 0;
  v_monto numeric := 0;
  v_total_nuevo numeric := 0;
  v_pago_id uuid;
  v_cubrio_total boolean := false;
  v_estado_nuevo text;
  v_estado_avanzado boolean := false;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para registrar pagos.' USING ERRCODE = '42501';
  END IF;

  IF p_metodo NOT IN ('efectivo','transferencia','tarjeta','otro','azul') THEN
    RAISE EXCEPTION 'Método de pago inválido.' USING ERRCODE = '22023';
  END IF;

  SELECT o.id, o.numero_orden, o.total, o.pago_estado, o.estado, o.pago_referencia
  INTO v_order
  FROM public.orders o
  WHERE o.id = p_order_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pedido no encontrado.' USING ERRCODE = 'P0002';
  END IF;
  IF v_order.estado = 'cancelado' THEN
    RAISE EXCEPTION 'No se puede registrar un pago en un pedido cancelado.' USING ERRCODE = '55000';
  END IF;

  IF v_order.pago_estado = 'pagado' THEN
    RETURN jsonb_build_object(
      'ok', true, 'already_paid', true, 'pago_estado', 'pagado',
      'estado', v_order.estado, 'numero_orden', v_order.numero_orden,
      'total_pedido', v_order.total, 'total_pagado', v_order.total,
      'cubrio_total', true, 'pendiente', 0, 'monto_registrado', 0
    );
  END IF;

  SELECT COALESCE(SUM(op.monto), 0)
  INTO v_total_previo
  FROM public.order_payments op
  WHERE op.order_id = p_order_id;

  v_restante := GREATEST(0, COALESCE(v_order.total, 0) - v_total_previo);

  IF v_restante <= 0.5 THEN
    v_estado_nuevo := v_order.estado;
    IF v_order.estado = 'recibido'
       OR v_order.estado NOT IN ('recibido','pago_aprobado','preparando','fabricante','transito','entregado') THEN
      v_estado_nuevo := 'pago_aprobado';
      v_estado_avanzado := v_estado_nuevo IS DISTINCT FROM v_order.estado;
    END IF;
    UPDATE public.orders
    SET pago_estado = 'pagado',
        pagado_en = COALESCE(pagado_en, now()),
        estado = v_estado_nuevo
    WHERE id = p_order_id;
    RETURN jsonb_build_object(
      'ok', true, 'already_paid', true, 'pago_estado', 'pagado',
      'estado', v_estado_nuevo, 'estado_avanzado', v_estado_avanzado,
      'numero_orden', v_order.numero_orden, 'total_pedido', v_order.total,
      'total_pagado', v_total_previo, 'cubrio_total', true,
      'pendiente', 0, 'monto_registrado', 0
    );
  END IF;

  IF p_fill_remaining THEN
    v_monto := v_restante;
  ELSE
    v_monto := p_monto;
  END IF;

  IF v_monto IS NULL OR v_monto <= 0 THEN
    RAISE EXCEPTION 'El monto debe ser mayor que cero.' USING ERRCODE = '22023';
  END IF;
  IF v_monto > v_restante + 0.01 THEN
    RAISE EXCEPTION 'El pago excede el saldo pendiente de RD$%.', v_restante USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.order_payments (order_id, monto, metodo, nota, notified)
  VALUES (p_order_id, v_monto, p_metodo, p_nota, COALESCE(p_notified, false))
  RETURNING id INTO v_pago_id;

  v_total_nuevo := v_total_previo + v_monto;
  v_cubrio_total := v_total_nuevo >= COALESCE(v_order.total, 0) - 0.5;

  INSERT INTO public.cash_movements (
    tipo, categoria, descripcion, monto, metodo, referencia,
    order_id, order_payment_id, fecha, notas
  ) VALUES (
    'ingreso',
    'venta',
    'Venta ' || COALESCE(v_order.numero_orden, '') ||
      CASE WHEN p_nota IS NOT NULL AND btrim(p_nota) <> '' THEN ' — ' || btrim(p_nota) ELSE '' END ||
      CASE WHEN NOT v_cubrio_total THEN ' (abono parcial)' ELSE '' END,
    v_monto,
    p_metodo,
    v_order.numero_orden,
    p_order_id,
    v_pago_id,
    (now() AT TIME ZONE 'America/Santo_Domingo')::date,
    p_nota
  );

  v_estado_nuevo := v_order.estado;
  IF v_cubrio_total THEN
    IF v_order.estado = 'recibido'
       OR v_order.estado NOT IN ('recibido','pago_aprobado','preparando','fabricante','transito','entregado') THEN
      v_estado_nuevo := 'pago_aprobado';
      v_estado_avanzado := v_estado_nuevo IS DISTINCT FROM v_order.estado;
    END IF;
    UPDATE public.orders
    SET pago_estado = 'pagado',
        pagado_en = now(),
        pago_referencia = COALESCE(pago_referencia, 'Pago manual: ' || p_metodo),
        estado = v_estado_nuevo
    WHERE id = p_order_id;
  ELSE
    UPDATE public.orders
    SET pago_estado = 'pendiente'
    WHERE id = p_order_id AND pago_estado IS DISTINCT FROM 'pendiente';
  END IF;

  RETURN jsonb_build_object(
    'ok', true,
    'already_paid', false,
    'order_payment_id', v_pago_id,
    'numero_orden', v_order.numero_orden,
    'pago_estado', CASE WHEN v_cubrio_total THEN 'pagado' ELSE 'pendiente' END,
    'estado', v_estado_nuevo,
    'estado_avanzado', v_estado_avanzado,
    'total_pagado', v_total_nuevo,
    'total_pedido', v_order.total,
    'cubrio_total', v_cubrio_total,
    'pendiente', GREATEST(0, COALESCE(v_order.total, 0) - v_total_nuevo),
    'monto_registrado', v_monto
  );
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.admin_record_order_payment(uuid,numeric,text,text,boolean,boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_record_order_payment(uuid,numeric,text,text,boolean,boolean) TO service_role;
