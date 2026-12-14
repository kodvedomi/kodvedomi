-- Kód Vědomí – doplněk pro platby přes Stripe (spustit jednou v Supabase → SQL Editor).
-- Lze spustit opakovaně, nic nesmaže.

alter table public.orders add column if not exists payment text;
alter table public.orders add column if not exists stripe_session text;
alter table public.orders add column if not exists stripe_payment text;
create index if not exists orders_stripe_session on public.orders (stripe_session);

-- Soukromé úložiště e-knih (PDF). Nikdo k nim nemá přímý přístup,
-- zákazník po zaplacení dostane dočasný odkaz (platí 7 dní).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('downloads', 'downloads', false, 104857600, array['application/pdf', 'application/zip', 'audio/mpeg'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "downloads admin all" on storage.objects;
create policy "downloads admin all" on storage.objects for all to authenticated
  using (bucket_id = 'downloads' and public.is_admin()) with check (bucket_id = 'downloads' and public.is_admin());

-- Oprávnění pro serverové funkce (nové projekty Supabase je roli service_role nedávají automaticky)
grant usage on schema public to service_role;
grant select on public.content to service_role;
grant select, insert, update on public.orders to service_role;
