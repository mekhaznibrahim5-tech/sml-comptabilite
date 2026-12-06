-- SML Comptabilite : corriger les droits de gestion du plan comptable.
-- Cette migration ne modifie aucune ligne de public.comptes ni aucune ecriture.
begin;

grant select, insert, update on table public.comptes to authenticated;

alter table public.comptes enable row level security;

drop policy if exists "auth users read comptes" on public.comptes;
create policy "auth users read comptes"
  on public.comptes for select to authenticated
  using (true);

drop policy if exists "auth users insert comptes" on public.comptes;
create policy "auth users insert comptes"
  on public.comptes for insert to authenticated
  with check (true);

drop policy if exists "auth users update comptes" on public.comptes;
create policy "auth users update comptes"
  on public.comptes for update to authenticated
  using (true)
  with check (true);

commit;
