-- 4 Dec 2026 (Jano: "we want to show detail page only for enabled flats. Some of them need to be finished"):
-- a unit's detail page and 3D walkthrough are shown on the website only when this is on. Off: the unit stays in the
-- price list with "Pripravujeme". Ticked in the admin (Jednotky); the Studio's Publish is to set it later.
alter table public.units add column if not exists detail_enabled boolean not null default false;
comment on column public.units.detail_enabled is 'website: show the unit''s detail page and 3D walkthrough (off = "Pripravujeme" in the price list)';
