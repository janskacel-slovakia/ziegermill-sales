-- E-mails of the contact form and the newsletter (Jano, 3 Dec 2026).
-- leads: the personal unsubscribe link's key, when the newsletter was switched off, when the confirmation last went out.
alter table public.leads add column if not exists unsub_token text not null default replace(gen_random_uuid()::text, '-', '');
create unique index if not exists leads_unsub_token_key on public.leads (unsub_token);
alter table public.leads add column if not exists newsletter_off_at timestamptz;
alter table public.leads add column if not exists confirm_sent_at timestamptz;
comment on column public.leads.unsub_token is 'Key of the unsubscribe link in the newsletter e-mails (/odhlasenie?t=...).';
comment on column public.leads.newsletter_off_at is 'When the visitor unsubscribed from the newsletter (newsletter is false since then).';
comment on column public.leads.confirm_sent_at is 'When the form''s confirmation e-mail last went to this address (at most one a day).';

-- One row per newsletter written in the admin (tab "Novinky").
create table if not exists public.newsletters (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  created_by text not null,
  subject text not null,
  body text not null,
  audience text not null default 'all',          -- all | SK | EN | DE (leads.lang; a contact without a language counts as SK)
  status text not null default 'draft',          -- draft | sending | sent
  sent_at timestamptz
);
alter table public.newsletters enable row level security;
comment on table public.newsletters is 'Newsletters written in the admin; server-only (no policies).';

-- Who got which newsletter: makes sending resumable and keeps anyone from getting it twice.
create table if not exists public.newsletter_sends (
  newsletter_id bigint not null references public.newsletters (id) on delete cascade,
  lead_id bigint not null references public.leads (id) on delete cascade,
  status text not null,                          -- sent | failed
  error text,
  at timestamptz not null default now(),
  primary key (newsletter_id, lead_id)
);
alter table public.newsletter_sends enable row level security;
comment on table public.newsletter_sends is 'One row per recipient of a newsletter; server-only (no policies).';
