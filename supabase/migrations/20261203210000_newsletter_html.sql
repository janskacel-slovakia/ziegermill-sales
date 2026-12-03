-- Designed newsletters (Jano, 3 Dec 2026): the e-mail's own HTML, and a public bucket for its pictures.
alter table public.newsletters add column if not exists html text;
comment on column public.newsletters.html is 'A designed newsletter''s own HTML (tab "Novinky", mode "Dizajn"); null = the plain text in body goes out in the brand frame.';
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('newsletter', 'newsletter', true, 5242880, array['image/jpeg','image/png','image/gif','image/webp'])
on conflict (id) do nothing;
