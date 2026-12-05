UPDATE public.orders o
SET es_prueba = true
WHERE COALESCE(o.es_prueba, false) = false
  AND EXISTS (
    SELECT 1
    FROM public.order_items oi
    WHERE oi.order_id = o.id
      AND lower(btrim(oi.nombre)) = 'producto de prueba'
  )
  AND EXISTS (
    SELECT 1
    FROM public.products p
    WHERE p.nombre = 'Producto de prueba'
      AND p.archivado = true
  );
