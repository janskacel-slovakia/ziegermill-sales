-- A returning visitor may send the form again: the row is updated, not rejected (was: unique e-mail -> error 409).
alter table public.leads add column if not exists last_sent_at timestamptz not null default now();
alter table public.leads add column if not exists sent_count integer not null default 1;
alter table public.leads add column if not exists unit text;
alter table public.leads add column if not exists lang text;
update public.leads set last_sent_at = created_at where sent_count = 1;
comment on column public.leads.last_sent_at is 'When the form was last sent with this e-mail.';
comment on column public.leads.sent_count is 'How many times the form was sent with this e-mail.';
comment on column public.leads.unit is 'The unit whose page the form was last sent from, if any.';

-- Failures of the website forms, so we can see whether they work for visitors. No personal data.
create table if not exists public.form_errors (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  form text not null,
  stage text not null,
  message text,
  path text,
  lang text,
  user_agent text
);
alter table public.form_errors enable row level security;
comment on table public.form_errors is 'Failures of the website forms (stage: server = our code or database, client = the visitor''s browser could not reach us). Written by /api/lead and /api/form-error; no personal data.';
