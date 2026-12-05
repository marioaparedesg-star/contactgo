CREATE OR REPLACE FUNCTION public.admin_add_order_item(
  p_order_id uuid,
  p_product_id uuid,
  p_cantidad integer DEFAULT 1,
  p_precio numeric DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_order record;
  v_product record;
  v_subtotal numeric;
  v_total numeric;
  v_price numeric;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para modificar pedidos.' USING ERRCODE = '42501';
  END IF;
  IF p_cantidad IS NULL OR p_cantidad < 1 OR p_cantidad > 100 THEN
    RAISE EXCEPTION 'La cantidad debe estar entre 1 y 100.' USING ERRCODE = '22023';
  END IF;
  IF p_precio IS NOT NULL AND p_precio < 0 THEN
    RAISE EXCEPTION 'El precio no puede ser negativo.' USING ERRCODE = '22023';
  END IF;

  SELECT id, numero_orden, subtotal, envio, descuento, total, pago_estado, estado,
         cliente_telefono, cliente_nombre
  INTO v_order
  FROM public.orders
  WHERE id = p_order_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pedido no encontrado.' USING ERRCODE = 'P0002';
  END IF;
  IF v_order.pago_estado = 'pagado' THEN
    RAISE EXCEPTION 'El pedido ya está pagado y no puede modificarse.' USING ERRCODE = '55000';
  END IF;
  IF v_order.estado = 'cancelado' THEN
    RAISE EXCEPTION 'El pedido está cancelado y no puede modificarse.' USING ERRCODE = '55000';
  END IF;

  SELECT id, nombre, precio
  INTO v_product
  FROM public.products
  WHERE id = p_product_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto no encontrado.' USING ERRCODE = 'P0002';
  END IF;

  v_price := COALESCE(p_precio, v_product.precio);
  IF v_price IS NULL OR v_price < 0 THEN
    RAISE EXCEPTION 'El precio del producto no es válido.' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.order_items (
    order_id, product_id, nombre, precio, precio_original, descuento_pct, cantidad
  ) VALUES (
    p_order_id, p_product_id, v_product.nombre, v_price, v_product.precio, 0, p_cantidad
  );

  SELECT COALESCE(SUM(oi.precio * oi.cantidad), 0)
  INTO v_subtotal
  FROM public.order_items oi
  WHERE oi.order_id = p_order_id;
  v_total := GREATEST(0, v_subtotal + COALESCE(v_order.envio, 0) - COALESCE(v_order.descuento, 0));

  UPDATE public.orders
  SET subtotal = v_subtotal, total = v_total
  WHERE id = p_order_id;

  RETURN jsonb_build_object(
    'ok', true, 'order_id', p_order_id, 'numero_orden', v_order.numero_orden,
    'subtotal', v_subtotal, 'total', v_total,
    'cliente_telefono', v_order.cliente_telefono, 'cliente_nombre', v_order.cliente_nombre
  );
END;
$function$;

CREATE OR REPLACE FUNCTION public.admin_remove_order_item(
  p_order_id uuid,
  p_item_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_order record;
  v_item_count integer;
  v_subtotal numeric;
  v_total numeric;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para modificar pedidos.' USING ERRCODE = '42501';
  END IF;

  SELECT id, numero_orden, envio, descuento, pago_estado, estado
  INTO v_order
  FROM public.orders
  WHERE id = p_order_id
  FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Pedido no encontrado.' USING ERRCODE = 'P0002';
  END IF;
  IF v_order.pago_estado = 'pagado' THEN
    RAISE EXCEPTION 'El pedido ya está pagado y no puede modificarse.' USING ERRCODE = '55000';
  END IF;
  IF v_order.estado = 'cancelado' THEN
    RAISE EXCEPTION 'El pedido está cancelado y no puede modificarse.' USING ERRCODE = '55000';
  END IF;

  SELECT COUNT(*) INTO v_item_count
  FROM public.order_items
  WHERE order_id = p_order_id;
  IF v_item_count <= 1 THEN
    RAISE EXCEPTION 'No puedes quitar el único producto del pedido.' USING ERRCODE = '22023';
  END IF;

  DELETE FROM public.order_items
  WHERE id = p_item_id AND order_id = p_order_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto del pedido no encontrado.' USING ERRCODE = 'P0002';
  END IF;

  SELECT COALESCE(SUM(oi.precio * oi.cantidad), 0)
  INTO v_subtotal
  FROM public.order_items oi
  WHERE oi.order_id = p_order_id;
  v_total := GREATEST(0, v_subtotal + COALESCE(v_order.envio, 0) - COALESCE(v_order.descuento, 0));

  UPDATE public.orders
  SET subtotal = v_subtotal, total = v_total
  WHERE id = p_order_id;

  RETURN jsonb_build_object(
    'ok', true, 'order_id', p_order_id, 'numero_orden', v_order.numero_orden,
    'subtotal', v_subtotal, 'total', v_total
  );
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.admin_add_order_item(uuid,uuid,integer,numeric) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.admin_remove_order_item(uuid,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_add_order_item(uuid,uuid,integer,numeric) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_remove_order_item(uuid,uuid) TO service_role;
