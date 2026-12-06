-- Cost and pricing calculator settings per product.
-- Saving these values does not change products.precio.
create table if not exists public.product_pricing_settings (
  product_id uuid primary key references public.products(id) on delete cascade,
  costo_suplidor numeric(12,2) not null default 0 check (costo_suplidor >= 0),
  costo_transportacion numeric(12,2) not null default 0 check (costo_transportacion >= 0),
  costo_transferencia numeric(12,2) not null default 0 check (costo_transferencia >= 0),
  tasa_dgii numeric(5,2) not null default 18 check (tasa_dgii >= 0 and tasa_dgii <= 100),
  margen_ganancia numeric(7,2) not null default 0 check (margen_ganancia >= 0 and margen_ganancia <= 1000),
  tasa_azul numeric(5,2) not null default 7 check (tasa_azul >= 0 and tasa_azul <= 100),
  updated_at timestamptz not null default now()
);
alter table public.product_pricing_settings enable row level security;
grant select, insert, update, delete on public.product_pricing_settings to authenticated;
drop policy if exists "Admin gestiona ajustes de precio" on public.product_pricing_settings;
create policy "Admin gestiona ajustes de precio"
on public.product_pricing_settings
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
