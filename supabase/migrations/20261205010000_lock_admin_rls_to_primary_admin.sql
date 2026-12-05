-- Align all direct role='admin' RLS checks with the single-primary-admin
-- authorization function used by middleware and server-side admin routes.
-- The explicit 'operaciones' grants are preserved where they already existed.

ALTER POLICY only_admins_read_audit
  ON public.admin_audit_log
  USING (public.is_admin());

ALTER POLICY admin_only_606
  ON public.compras_606
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY "Admins full access configuracion_sistema"
  ON public.configuracion_sistema
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY disclaimer_select
  ON public.disclaimer_acceptances
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  );

ALTER POLICY only_admins_read_email_log
  ON public.email_log
  USING (public.is_admin());

ALTER POLICY admin_only_inv_log
  ON public.inventory_log
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY admin_only_ncf
  ON public.ncf_sequences
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY order_items_delete_admin
  ON public.order_items
  USING (public.is_admin());

ALTER POLICY order_items_select
  ON public.order_items
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_items.order_id
        AND (o.user_id = (SELECT auth.uid()) OR public.is_admin())
    )
  );

ALTER POLICY order_items_update_admin
  ON public.order_items
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY "Admins full access order_payments"
  ON public.order_payments
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY history_insert_admin
  ON public.order_status_history
  WITH CHECK (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  );

ALTER POLICY history_select
  ON public.order_status_history
  USING (
    EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_status_history.order_id
        AND (
          o.user_id = (SELECT auth.uid())
          OR public.is_admin()
        )
    )
  );

ALTER POLICY payment_methods_select_own
  ON public.payment_methods
  USING (user_id = (SELECT auth.uid()) OR public.is_admin());

ALTER POLICY recompra_all_admin
  ON public.recompra_notifications
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY "Admins gestionan reviews"
  ON public.reviews
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

ALTER POLICY subs_insert
  ON public.subscriptions
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR user_id IS NULL
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  );

ALTER POLICY subs_select
  ON public.subscriptions
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  );

ALTER POLICY subs_update
  ON public.subscriptions
  USING (
    user_id = (SELECT auth.uid())
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  )
  WITH CHECK (
    user_id = (SELECT auth.uid())
    OR public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = (SELECT auth.uid()) AND p.role = 'operaciones'
    )
  );

ALTER POLICY admin_read_wa_log
  ON public.wa_automation_log
  USING (public.is_admin());

ALTER POLICY admin_read_retry
  ON public.wa_retry_queue
  USING (public.is_admin());

ALTER POLICY admin_insert_whatsapp
  ON public.whatsapp_messages
  WITH CHECK (public.is_admin());

ALTER POLICY admin_read_whatsapp
  ON public.whatsapp_messages
  USING (public.is_admin());

ALTER POLICY admin_update_whatsapp
  ON public.whatsapp_messages
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
