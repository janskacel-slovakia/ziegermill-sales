-- Jano's edits of the proposed website texts (page /porovnanie). One row per text; the key is its path in
-- app/_site/content.ts (e.g. hero.lead). Read and written only through /api/texts with the service key.
create table if not exists public.text_proposals (
  key text primary key,
  value text not null,
  updated_by text,
  updated_at timestamptz not null default now()
);
alter table public.text_proposals enable row level security;
