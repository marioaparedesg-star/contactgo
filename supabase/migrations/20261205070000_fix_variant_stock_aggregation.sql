-- Product stock is a summary of the most available variant, not the sum
-- of every possible prescription combination (many are 999/9999 placeholders).
CREATE OR REPLACE FUNCTION public.sync_product_stock()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public', 'pg_catalog'
AS $function$
DECLARE
  v_pid uuid;
  v_total integer;
BEGIN
  IF TG_OP = 'DELETE' THEN
    v_pid := OLD.product_id;
  ELSE
    v_pid := NEW.product_id;
  END IF;
  SELECT COALESCE(MAX(stock), 0) INTO v_total
  FROM public.product_inventory WHERE product_id = v_pid;
  UPDATE public.products SET stock = v_total WHERE id = v_pid;
  IF TG_OP = 'UPDATE' AND OLD.product_id IS DISTINCT FROM NEW.product_id THEN
    SELECT COALESCE(MAX(stock), 0) INTO v_total
    FROM public.product_inventory WHERE product_id = OLD.product_id;
    UPDATE public.products SET stock = v_total WHERE id = OLD.product_id;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$function$;

-- Repair only product totals that match the previous sum of synthetic variant
-- availability values (within five units) and are over ten times the maximum.
WITH variant_stats AS (
  SELECT product_id, SUM(stock)::bigint AS stock_sum, MAX(stock) AS stock_max
  FROM public.product_inventory GROUP BY product_id
)
UPDATE public.products p
SET stock = vs.stock_max
FROM variant_stats vs
WHERE p.id = vs.product_id
  AND p.stock > vs.stock_max * 10
  AND p.stock BETWEEN vs.stock_sum - 5 AND vs.stock_sum + 5;
