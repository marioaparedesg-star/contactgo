-- Scanner requests are authorized by requireAdmin() in the server route and
-- then use the service-role client. Permit that trusted server context while
-- keeping direct anon/authenticated execution revoked.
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
    AND (cyl IS NOT DISTINCT FROM p_cyl)
    AND (axis IS NOT DISTINCT FROM p_axis)
    AND (add_power IS NOT DISTINCT FROM p_add_power)
    AND (color IS NOT DISTINCT FROM p_color)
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
    v_stock_new := v_stock_prev + p_cantidad;
    UPDATE public.product_inventory
      SET stock = v_stock_new, updated_at = now()
      WHERE id = v_id;
  END IF;

  UPDATE public.products
    SET stock = (
      SELECT COALESCE(SUM(pi.stock), 0)
      FROM public.product_inventory pi
      WHERE pi.product_id = p_product_id
    )
    WHERE id = p_product_id;

  RETURN QUERY SELECT v_id, v_stock_prev, v_stock_new, v_es_nuevo;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.upsert_inventory_stock(uuid,numeric,numeric,integer,text,text,numeric,numeric,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.upsert_inventory_stock(uuid,numeric,numeric,integer,text,text,numeric,numeric,integer) TO service_role;

-- Non-prescription products (solutions/drops) have stock at product level and
-- do not have an SPH row in product_inventory.
CREATE OR REPLACE FUNCTION public.increment_product_stock(
  p_product_id uuid,
  p_cantidad integer
)
RETURNS TABLE(stock_anterior integer, stock_nuevo integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_stock integer;
BEGIN
  IF COALESCE(auth.role(), '') <> 'service_role' AND NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado: se requiere rol admin para modificar inventario.'
      USING ERRCODE = '42501';
  END IF;

  IF p_cantidad IS NULL OR p_cantidad <= 0 THEN
    RAISE EXCEPTION 'La cantidad debe ser un entero positivo.'
      USING ERRCODE = '22023';
  END IF;

  SELECT stock INTO v_stock
  FROM public.products
  WHERE id = p_product_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Producto no encontrado.'
      USING ERRCODE = 'P0002';
  END IF;

  UPDATE public.products
  SET stock = v_stock + p_cantidad
  WHERE id = p_product_id;

  RETURN QUERY SELECT v_stock, v_stock + p_cantidad;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.increment_product_stock(uuid,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_product_stock(uuid,integer) TO service_role;
