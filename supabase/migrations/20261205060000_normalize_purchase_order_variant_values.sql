CREATE OR REPLACE FUNCTION public.normalize_purchase_order_item_variant()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  NEW.color := NULLIF(initcap(btrim(NEW.color)), '');
  NEW.add_power := NULLIF(upper(btrim(NEW.add_power)), '');
  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS trg_normalize_purchase_order_item_variant ON public.purchase_order_items;
CREATE TRIGGER trg_normalize_purchase_order_item_variant
BEFORE INSERT OR UPDATE OF color, add_power
ON public.purchase_order_items
FOR EACH ROW
EXECUTE FUNCTION public.normalize_purchase_order_item_variant();
