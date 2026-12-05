-- Link legacy cash movements to the payment rows that created them.
WITH pay AS (
  SELECT op.id, op.order_id, op.monto, op.metodo, op.created_at,
         row_number() OVER (
           PARTITION BY op.order_id, op.monto, op.metodo, op.created_at::date
           ORDER BY op.created_at, op.id
         ) AS rn
  FROM public.order_payments op
),
cash AS (
  SELECT cm.id, cm.order_id, cm.monto, cm.metodo, cm.fecha,
         row_number() OVER (
           PARTITION BY cm.order_id, cm.monto, cm.metodo, cm.fecha
           ORDER BY cm.created_at, cm.id
         ) AS rn
  FROM public.cash_movements cm
  WHERE cm.tipo = 'ingreso'
    AND cm.order_id IS NOT NULL
    AND cm.order_payment_id IS NULL
),
matches AS (
  SELECT p.id AS payment_id, c.id AS movement_id
  FROM pay p
  JOIN cash c
    ON c.order_id = p.order_id
   AND c.monto = p.monto
   AND c.metodo = p.metodo
   AND c.fecha = p.created_at::date
   AND c.rn = p.rn
)
UPDATE public.cash_movements cm
SET order_payment_id = matches.payment_id
FROM matches
WHERE cm.id = matches.movement_id;

-- Insert only payment rows that still have no linked or matching cash movement.
INSERT INTO public.cash_movements (
  tipo, categoria, descripcion, monto, metodo, referencia,
  order_id, order_payment_id, fecha, notas
)
SELECT
  'ingreso',
  'venta',
  'Venta ' || COALESCE(o.numero_orden, '') ||
    CASE WHEN op.nota IS NOT NULL AND btrim(op.nota) <> '' THEN ' — ' || op.nota ELSE '' END,
  op.monto,
  op.metodo,
  o.numero_orden,
  op.order_id,
  op.id,
  op.created_at::date,
  op.nota
FROM public.order_payments op
JOIN public.orders o ON o.id = op.order_id
WHERE NOT EXISTS (
  SELECT 1 FROM public.cash_movements cm
  WHERE cm.order_payment_id = op.id
)
AND NOT EXISTS (
  SELECT 1 FROM public.cash_movements cm
  WHERE cm.tipo = 'ingreso'
    AND cm.order_id = op.order_id
    AND cm.monto = op.monto
    AND cm.metodo IS NOT DISTINCT FROM op.metodo
    AND cm.fecha = op.created_at::date
    AND cm.order_payment_id IS NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_cash_movements_order_payment_id
  ON public.cash_movements(order_payment_id)
  WHERE order_payment_id IS NOT NULL;
