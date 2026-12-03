-- Website form: a second, optional consent - news from the construction and changes in the offer (Jano, 3 Dec 2026).
alter table public.leads add column if not exists newsletter boolean not null default false;
comment on column public.leads.newsletter is 'The visitor ticked the separate consent to receive news from the construction and changes in the offer (website form, 3 Dec 2026).';
grant insert (newsletter) on public.leads to anon;
