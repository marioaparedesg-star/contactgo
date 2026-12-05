CREATE OR REPLACE FUNCTION public.upsert_inventory_stock(
  p_product_id uuid,
  p_sph numeric,
  p_cyl numeric DEFAULT NULL,
  p_axis integer DEFAULT NULL,
  p_add_power text DEFAULT NULL,
  p_color text DEFAULT NULL,
  p_bc numeric DEFAULT NULL,
  p_dia numeric DEFAULT NULL,
  p_cantidad integer DEFAULT 1
)
RETURNS TABLE(inventory_id uuid, stock_anterior integer, stock_nuevo integer, es_nuevo boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_id uuid;
  v_stock_prev integer;
  v_stock_new integer;
  v_es_nuevo boolean := false;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado: se requiere rol admin para modificar inventario.'
      USING ERRCODE = '42501';
  END IF;
  IF p_cantidad IS NULL OR p_cantidad <= 0 THEN
    RAISE EXCEPTION 'La cantidad debe ser un entero positivo.'
      USING ERRCODE = '22023';
  END IF;

  SELECT id, stock INTO v_id, v_stock_prev
  FROM public.product_inventory
  WHERE product_id = p_product_id
    AND sph = p_sph
    AND cyl IS NOT DISTINCT FROM p_cyl
    AND axis IS NOT DISTINCT FROM p_axis
    AND add_power IS NOT DISTINCT FROM p_add_power
    AND color IS NOT DISTINCT FROM p_color
  LIMIT 1
  FOR UPDATE;

  IF v_id IS NULL THEN
    v_es_nuevo := true;
    v_stock_prev := 0;
    v_stock_new := p_cantidad;
    INSERT INTO public.product_inventory (product_id, sph, cyl, axis, add_power, color, bc, dia, stock)
    VALUES (p_product_id, p_sph, p_cyl, p_axis, p_add_power, p_color, p_bc, p_dia, p_cantidad)
    RETURNING id INTO v_id;
  ELSE
    -- Replace synthetic availability placeholders on first physical receipt.
    v_stock_new := CASE WHEN v_stock_prev >= 900 THEN p_cantidad ELSE v_stock_prev + p_cantidad END;
    UPDATE public.product_inventory
    SET stock = v_stock_new, updated_at = now()
    WHERE id = v_id;
  END IF;

  UPDATE public.products
  SET stock = (SELECT COALESCE(MAX(pi.stock), 0)
               FROM public.product_inventory pi
               WHERE pi.product_id = p_product_id)
  WHERE id = p_product_id;

  RETURN QUERY SELECT v_id, v_stock_prev, v_stock_new, v_es_nuevo;
END;
$function$;
