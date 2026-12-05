CREATE OR REPLACE FUNCTION public.create_expense_with_cash(
  p_categoria text,
  p_subcategoria text,
  p_descripcion text,
  p_monto numeric,
  p_moneda text DEFAULT 'DOP',
  p_fecha date DEFAULT CURRENT_DATE,
  p_recurrente boolean DEFAULT false,
  p_frecuencia text DEFAULT NULL,
  p_canal_mkt text DEFAULT NULL,
  p_notas text DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_expense_id uuid;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'No autorizado para registrar gastos.' USING ERRCODE = '42501';
  END IF;
  IF p_descripcion IS NULL OR btrim(p_descripcion) = '' THEN
    RAISE EXCEPTION 'La descripción del gasto es obligatoria.' USING ERRCODE = '22023';
  END IF;
  IF p_monto IS NULL OR p_monto <= 0 THEN
    RAISE EXCEPTION 'El monto debe ser mayor que cero.' USING ERRCODE = '22023';
  END IF;
  IF COALESCE(p_moneda, 'DOP') <> 'DOP' THEN
    RAISE EXCEPTION 'La caja registra DOP. Los gastos deben convertirse a DOP antes de registrarse.' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.expenses (
    categoria, subcategoria, descripcion, monto, moneda, fecha,
    recurrente, frecuencia, canal_mkt, notas
  ) VALUES (
    p_categoria, p_subcategoria, btrim(p_descripcion), p_monto, 'DOP',
    COALESCE(p_fecha, CURRENT_DATE), COALESCE(p_recurrente, false),
    p_frecuencia, p_canal_mkt, p_notas
  ) RETURNING id INTO v_expense_id;

  INSERT INTO public.cash_movements (
    tipo, categoria, descripcion, monto, metodo, fecha, expense_id, notas
  ) VALUES (
    'egreso', 'gasto_operativo',
    COALESCE(p_categoria, 'otro') || ': ' || btrim(p_descripcion),
    p_monto, 'transferencia', COALESCE(p_fecha, CURRENT_DATE),
    v_expense_id, p_notas
  );

  RETURN v_expense_id;
END;
$function$;

REVOKE EXECUTE ON FUNCTION public.create_expense_with_cash(text,text,text,numeric,text,date,boolean,text,text,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_expense_with_cash(text,text,text,numeric,text,date,boolean,text,text,text) TO authenticated, service_role;
