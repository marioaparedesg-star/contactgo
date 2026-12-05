ALTER TABLE public.purchase_order_items
  ADD COLUMN IF NOT EXISTS sph numeric,
  ADD COLUMN IF NOT EXISTS cyl numeric,
  ADD COLUMN IF NOT EXISTS axis integer,
  ADD COLUMN IF NOT EXISTS add_power text,
  ADD COLUMN IF NOT EXISTS color text;

CREATE OR REPLACE FUNCTION public.create_purchase_order(
  p_numero text,
  p_supplier_id uuid,
  p_fecha_llegada date,
  p_notas text,
  p_items jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_item jsonb;
  v_product_id uuid;
  v_inventory_id uuid;
  v_cantidad integer;
  v_costo numeric;
  v_tipo text;
  v_nombre text;
  v_sph numeric;
  v_cyl numeric;
  v_axis integer;
  v_add_power text;
  v_color text;
  v_total numeric := 0;
  v_order_id uuid;
  v_requires_toric boolean;
  v_requires_multifocal boolean;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para crear órdenes de compra.' USING ERRCODE = '42501';
  END IF;
  IF p_numero IS NULL OR btrim(p_numero) = '' THEN
    RAISE EXCEPTION 'El número de orden es obligatorio.' USING ERRCODE = '22023';
  END IF;
  IF p_items IS NULL OR jsonb_typeof(p_items) <> 'array' THEN
    RAISE EXCEPTION 'La lista de productos no es válida.' USING ERRCODE = '22023';
  END IF;
  IF jsonb_array_length(p_items) = 0 THEN
    RAISE EXCEPTION 'La orden debe incluir al menos un producto.' USING ERRCODE = '22023';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.suppliers s WHERE s.id = p_supplier_id AND s.activo IS TRUE) THEN
    RAISE EXCEPTION 'Proveedor inexistente o inactivo.' USING ERRCODE = '22023';
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_items) AS items(value) LOOP
    v_product_id := NULLIF(v_item->>'product_id', '')::uuid;
    v_inventory_id := NULLIF(v_item->>'inventory_id', '')::uuid;
    v_cantidad := NULLIF(v_item->>'cantidad', '')::integer;
    v_costo := NULLIF(v_item->>'costo_unitario', '')::numeric;
    v_sph := NULLIF(v_item->>'sph', '')::numeric;
    v_cyl := NULLIF(v_item->>'cyl', '')::numeric;
    v_axis := NULLIF(v_item->>'axis', '')::integer;
    v_add_power := NULLIF(btrim(v_item->>'add_power'), '');
    v_color := NULLIF(btrim(v_item->>'color'), '');

    IF v_product_id IS NULL OR v_cantidad IS NULL OR v_cantidad <= 0 OR v_costo IS NULL OR v_costo < 0 THEN
      RAISE EXCEPTION 'Cada producto requiere producto, cantidad positiva y costo válido.' USING ERRCODE = '22023';
    END IF;

    SELECT p.tipo, p.nombre INTO v_tipo, v_nombre
    FROM public.products p
    WHERE p.id = v_product_id AND p.activo IS TRUE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Producto inexistente o inactivo: %', v_product_id USING ERRCODE = '22023';
    END IF;

    v_requires_toric := COALESCE(v_tipo = 'torico', false) OR COALESCE(v_nombre ILIKE '%toric%', false);
    v_requires_multifocal := COALESCE(v_tipo = 'multifocal', false) OR COALESCE(v_nombre ILIKE '%multifocal%', false);

    IF v_tipo IN ('esferico','torico','multifocal','color') AND v_sph IS NULL THEN
      RAISE EXCEPTION 'Indica la graduación SPH del producto %.', v_nombre USING ERRCODE = '22023';
    END IF;
    IF v_requires_toric AND (v_cyl IS NULL OR v_axis IS NULL OR v_axis < 10 OR v_axis > 180 OR mod(v_axis, 10) <> 0) THEN
      RAISE EXCEPTION 'El producto % requiere CYL y AXIS en incrementos de 10°.', v_nombre USING ERRCODE = '22023';
    END IF;
    IF v_requires_multifocal AND v_add_power IS NULL THEN
      RAISE EXCEPTION 'El producto % requiere ADD.', v_nombre USING ERRCODE = '22023';
    END IF;
    IF v_tipo = 'color' AND v_color IS NULL THEN
      RAISE EXCEPTION 'Selecciona el color del producto %.', v_nombre USING ERRCODE = '22023';
    END IF;

    IF v_inventory_id IS NOT NULL AND NOT EXISTS (
      SELECT 1 FROM public.product_inventory pi
      WHERE pi.id = v_inventory_id AND pi.product_id = v_product_id
    ) THEN
      RAISE EXCEPTION 'La variante seleccionada no corresponde al producto.' USING ERRCODE = '22023';
    END IF;

    v_total := v_total + (v_cantidad * v_costo);
  END LOOP;

  INSERT INTO public.purchase_orders (
    numero, supplier_id, fecha_llegada, notas, subtotal, total, estado
  ) VALUES (
    p_numero, p_supplier_id, p_fecha_llegada, p_notas, v_total, v_total, 'borrador'
  ) RETURNING id INTO v_order_id;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_items) AS items(value) LOOP
    INSERT INTO public.purchase_order_items (
      purchase_order_id, product_id, inventory_id, sph, cyl, axis, add_power, color,
      cantidad, costo_unitario, subtotal
    ) VALUES (
      v_order_id,
      NULLIF(v_item->>'product_id', '')::uuid,
      NULLIF(v_item->>'inventory_id', '')::uuid,
      NULLIF(v_item->>'sph', '')::numeric,
      NULLIF(v_item->>'cyl', '')::numeric,
      NULLIF(v_item->>'axis', '')::integer,
      NULLIF(btrim(v_item->>'add_power'), ''),
      NULLIF(btrim(v_item->>'color'), ''),
      (v_item->>'cantidad')::integer,
      (v_item->>'costo_unitario')::numeric,
      (v_item->>'cantidad')::integer * (v_item->>'costo_unitario')::numeric
    );
  END LOOP;

  RETURN jsonb_build_object('ok', true, 'id', v_order_id, 'numero', p_numero, 'total', v_total);
END;
$function$;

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

      UPDATE public.product_inventory
      SET stock = v_variant_stock + v_item.cantidad, updated_at = now()
      WHERE id = v_variant_id;

      UPDATE public.products p
      SET stock = (
        SELECT COALESCE(SUM(pi.stock), 0)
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

    v_nuevo_costo := CASE
      WHEN v_stock + v_item.cantidad > 0
      THEN ((v_stock * COALESCE(v_costo_actual, v_item.costo_unitario)) + (v_item.cantidad * v_item.costo_unitario)) / (v_stock + v_item.cantidad)
      ELSE v_item.costo_unitario
    END;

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
