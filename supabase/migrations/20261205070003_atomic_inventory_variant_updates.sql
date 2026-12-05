CREATE OR REPLACE FUNCTION public.update_inventory_variant_stocks(p_updates jsonb)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_item jsonb;
  v_id uuid;
  v_stock integer;
  v_updated integer := 0;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para modificar inventario.' USING ERRCODE = '42501';
  END IF;
  IF p_updates IS NULL OR jsonb_typeof(p_updates) <> 'array' THEN
    RAISE EXCEPTION 'La lista de cambios no es válida.' USING ERRCODE = '22023';
  END IF;

  FOR v_item IN SELECT value FROM jsonb_array_elements(p_updates) AS changes(value) LOOP
    v_id := NULLIF(v_item->>'id', '')::uuid;
    v_stock := NULLIF(v_item->>'stock', '')::integer;
    IF v_id IS NULL OR v_stock IS NULL OR v_stock < 0 OR v_stock > 100000 THEN
      RAISE EXCEPTION 'Cada variante requiere ID y stock entero entre 0 y 100,000.' USING ERRCODE = '22023';
    END IF;

    UPDATE public.product_inventory
    SET stock = v_stock, updated_at = now()
    WHERE id = v_id;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'No se encontró una variante de inventario: %', v_id USING ERRCODE = 'P0002';
    END IF;
    v_updated := v_updated + 1;
  END LOOP;

  RETURN v_updated;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.update_inventory_variant_stocks(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.update_inventory_variant_stocks(jsonb) TO authenticated, service_role;
