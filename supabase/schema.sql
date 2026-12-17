-- Voomenglish Academy : table des demandes envoyées par le site, et accès administrateur.
-- À exécuter une fois dans Supabase : SQL Editor > New query > coller ce fichier > Run.

-- 1. Comptes administrateurs (identifiants des utilisateurs Supabase Auth autorisés à lire les demandes).
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
-- Aucune règle sur admins : la table n'est lisible que par la fonction is_admin() ci-dessous.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 2. Demandes : inscriptions, cours à domicile, devis entreprise, messages, tests de niveau.
create table if not exists public.demandes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('inscription', 'domicile', 'entreprise', 'contact', 'test_niveau')),
  nom text not null check (char_length(nom) between 1 and 120),
  telephone text not null check (char_length(telephone) between 6 and 20),
  email text check (email is null or (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$')),
  formation text check (formation is null or char_length(formation) <= 120),
  mode text check (mode is null or mode in ('presentiel', 'domicile', 'en_ligne', 'sur_site')),
  niveau text check (niveau is null or char_length(niveau) <= 20),
  message text check (message is null or char_length(message) <= 2000),
  details jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object' and pg_column_size(details) <= 8000),
  page text check (page is null or char_length(page) <= 300),
  langue text check (langue is null or langue in ('fr', 'en')),
  statut text not null default 'nouveau' check (statut in ('nouveau', 'en_cours', 'traite'))
);
create index if not exists demandes_created_at_idx on public.demandes (created_at desc);

alter table public.demandes enable row level security;

-- Le public peut seulement ajouter une demande. Il ne peut ni lire, ni modifier, ni choisir le statut.
revoke all on public.demandes from anon, authenticated;
grant insert (type, nom, telephone, email, formation, mode, niveau, message, details, page, langue)
  on public.demandes to anon, authenticated;
grant select, update (statut) on public.demandes to authenticated;

drop policy if exists "public_insert" on public.demandes;
create policy "public_insert" on public.demandes
  for insert to anon, authenticated
  with check (statut = 'nouveau');

drop policy if exists "admin_select" on public.demandes;
create policy "admin_select" on public.demandes
  for select to authenticated
  using ((select public.is_admin()));

drop policy if exists "admin_update" on public.demandes;
create policy "admin_update" on public.demandes
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

-- 3. Après avoir créé votre compte (Authentication > Users > Add user), donnez-lui l'accès administrateur :
-- insert into public.admins (user_id) select id from auth.users where email = 'votre-adresse@exemple.com';
