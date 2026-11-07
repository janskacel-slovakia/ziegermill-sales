-- Design status per unit (7 Nov 2026, Jano: "add to each flat status which I can select in drop down? Ready for construction,
-- Ready for sales, Floorplan needs adjustment"). Separate from the sales status (units.status): where the unit's design stands.
-- Server-only table (like crm_settings): the public key reads units, never this; the admin sets it, the agent sees it.
create table if not exists public.unit_design (
  unit_id    text primary key references public.units(id) on delete cascade,
  status     text not null default 'unchecked'
             check (status in ('unchecked', 'architect', 'adjust', 'sales', 'client_changes', 'construction')),
  note       text,
  updated_by text,
  updated_at timestamptz not null default now()
);
alter table public.unit_design enable row level security;
revoke all on table public.unit_design from anon, authenticated;

-- Starting point from the architect's first round (review points, 6-7 Nov); everything else "unchecked".
insert into public.unit_design (unit_id, status, note) values
  ('B01', 'adjust',    '#1 dvere 6.02 → šatník 6.04 / poloha schodiska (dealbreaker); #2 vstup na strechu; #23 sklo galérie na líce HEB (plocha)'),
  ('B02', 'adjust',    '#8 dvere D23 na západ; #12 vstupné dvere D34 +15 cm; #9 výklenok alebo väčšia kúpeľňa; #2 vstup na strechu'),
  ('B03', 'adjust',    '#13 posun okna na západnej fasáde + ďalšia izba (priorita); #2 vstup na strechu'),
  ('A14', 'adjust',    '#32 kuchyňa sa nezmestí – kúpeľňa hore? okno oproti?'),
  ('A31', 'adjust',    '#21 priečka v línii HEB / podesta – výmera galérie'),
  ('A34', 'adjust',    '#33 nový pôdorys – kde pohovka, TV, kuchyňa, stôl'),
  ('A32', 'architect', '#10 priečka a kúpeľňa na galérii nad chodbou – podľa výkresu?'),
  ('A33', 'architect', '#10 priečka a kúpeľňa na galérii nad chodbou – podľa výkresu?'),
  ('A25', 'architect', '#11 priestor nad chodbou 5.04 – pričleniť k ateliéru?'),
  ('A26', 'architect', '#11 priestor nad chodbou 5.04 – pričleniť k ateliéru?')
on conflict (unit_id) do nothing;
insert into public.unit_design (unit_id)
  select id from public.units where is_public
on conflict (unit_id) do nothing;
