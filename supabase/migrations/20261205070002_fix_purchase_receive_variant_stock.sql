CREATE OR REPLACE FUNCTION public.receive_purchase_order(p_order_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_order record;
  v_item record;
  v_stock integer;
  v_variant_stock integer;
  v_variant_id uuid;
  v_variant_stock_new integer;
  v_tipo text;
  v_costo_actual numeric;
  v_nuevo_costo numeric;
  v_count integer := 0;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para recibir órdenes de compra.' USING ERRCODE = '42501';
  END IF;

  SELECT po.id, po.numero, po.total, po.estado, s.nombre AS proveedor
  INTO v_order
  FROM public.purchase_orders po
  LEFT JOIN public.suppliers s ON s.id = po.supplier_id
  WHERE po.id = p_order_id
  FOR UPDATE OF po;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Orden de compra no encontrada.' USING ERRCODE = 'P0002';
  END IF;
  IF v_order.estado NOT IN ('borrador','enviada') THEN
    RAISE EXCEPTION 'La orden no está en un estado que permita recibirla.' USING ERRCODE = '55000';
  END IF;

  FOR v_item IN
    SELECT poi.id, poi.product_id, poi.inventory_id, poi.sph, poi.cyl, poi.axis,
           poi.add_power, poi.color, poi.cantidad, poi.costo_unitario
    FROM public.purchase_order_items poi
    WHERE poi.purchase_order_id = p_order_id
    ORDER BY poi.id
    FOR UPDATE
  LOOP
    SELECT p.stock, p.tipo INTO v_stock, v_tipo
    FROM public.products p
    WHERE p.id = v_item.product_id
    FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Producto no encontrado: %', v_item.product_id USING ERRCODE = 'P0002';
    END IF;

    v_variant_id := v_item.inventory_id;
    IF v_item.sph IS NOT NULL THEN
      IF v_variant_id IS NULL THEN
        SELECT pi.id, pi.stock INTO v_variant_id, v_variant_stock
        FROM public.product_inventory pi
        WHERE pi.product_id = v_item.product_id
          AND pi.sph = v_item.sph
          AND pi.cyl IS NOT DISTINCT FROM v_item.cyl
          AND pi.axis IS NOT DISTINCT FROM v_item.axis
          AND pi.add_power IS NOT DISTINCT FROM v_item.add_power
          AND pi.color IS NOT DISTINCT FROM v_item.color
        ORDER BY pi.id
        LIMIT 1
        FOR UPDATE;
      ELSE
        SELECT pi.stock INTO v_variant_stock
        FROM public.product_inventory pi
        WHERE pi.id = v_variant_id AND pi.product_id = v_item.product_id
        FOR UPDATE;
      END IF;

      IF v_variant_id IS NULL THEN
        INSERT INTO public.product_inventory (
          product_id, sph, cyl, axis, add_power, color, stock
        ) VALUES (
          v_item.product_id, v_item.sph, v_item.cyl, v_item.axis,
          v_item.add_power, v_item.color, 0
        ) RETURNING id, stock INTO v_variant_id, v_variant_stock;
      END IF;

      v_variant_stock_new := CASE
        WHEN v_variant_stock >= 900 THEN v_item.cantidad
        ELSE v_variant_stock + v_item.cantidad
      END;
      UPDATE public.product_inventory
      SET stock = v_variant_stock_new, updated_at = now()
      WHERE id = v_variant_id;

      UPDATE public.products p
      SET stock = (
        SELECT COALESCE(MAX(pi.stock), 0)
        FROM public.product_inventory pi
        WHERE pi.product_id = v_item.product_id
      )
      WHERE p.id = v_item.product_id;
    ELSE
      IF v_tipo IN ('esferico','torico','multifocal','color')
         OR EXISTS (SELECT 1 FROM public.product_inventory pi WHERE pi.product_id = v_item.product_id) THEN
        RAISE EXCEPTION 'Falta indicar la graduación/variante del producto %.', v_item.product_id USING ERRCODE = '22023';
      END IF;
      UPDATE public.products
      SET stock = stock + v_item.cantidad
      WHERE id = v_item.product_id;
    END IF;

    SELECT pc.costo_promedio INTO v_costo_actual
    FROM public.product_costs pc
    WHERE pc.product_id = v_item.product_id
    FOR UPDATE;
    IF NOT FOUND THEN
      v_costo_actual := v_item.costo_unitario;
    END IF;

    -- Variant stock may be synthetic availability, not physical quantity.
    IF v_item.sph IS NOT NULL THEN
      v_nuevo_costo := v_item.costo_unitario;
    ELSE
      v_nuevo_costo := CASE
        WHEN v_stock + v_item.cantidad > 0
        THEN ((v_stock * COALESCE(v_costo_actual, v_item.costo_unitario)) + (v_item.cantidad * v_item.costo_unitario)) / (v_stock + v_item.cantidad)
        ELSE v_item.costo_unitario
      END;
    END IF;

    INSERT INTO public.product_costs (product_id, costo_promedio, costo_ultimo, updated_at)
    VALUES (v_item.product_id, round(v_nuevo_costo, 2), v_item.costo_unitario, now())
    ON CONFLICT (product_id) DO UPDATE SET
      costo_promedio = EXCLUDED.costo_promedio,
      costo_ultimo = EXCLUDED.costo_ultimo,
      updated_at = now();

    INSERT INTO public.inventory_movements (
      product_id, inventory_id, tipo, cantidad, costo_unitario,
      referencia_tipo, referencia_id, notas, created_by
    ) VALUES (
      v_item.product_id, v_variant_id, 'entrada', v_item.cantidad, v_item.costo_unitario,
      'purchase_order', p_order_id, 'Recepción orden ' || v_order.numero, (SELECT auth.uid())
    );

    UPDATE public.purchase_order_items
    SET recibido = v_item.cantidad, inventory_id = v_variant_id
    WHERE id = v_item.id;

    v_count := v_count + 1;
  END LOOP;

  IF v_count = 0 THEN
    RAISE EXCEPTION 'La orden no contiene productos.' USING ERRCODE = '22023';
  END IF;

  UPDATE public.purchase_orders
  SET estado = 'recibida', fecha_llegada = CURRENT_DATE
  WHERE id = p_order_id;

  INSERT INTO public.cash_movements (
    tipo, categoria, descripcion, monto, metodo, referencia, fecha, notas
  ) VALUES (
    'egreso', 'compra',
    'Compra a proveedor — ' || COALESCE(v_order.proveedor, '') || ' — ' || v_order.numero,
    v_order.total, 'transferencia', v_order.numero, CURRENT_DATE,
    'Generado automáticamente al recibir la orden de compra'
  );

  RETURN jsonb_build_object('ok', true, 'order_id', p_order_id, 'items_received', v_count, 'total', v_order.total);
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.receive_purchase_order(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.receive_purchase_order(uuid) TO authenticated, service_role;
