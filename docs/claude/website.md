# Website (Next.js, Supabase, CRM, architect review)

Moved out of CLAUDE.md on 25 Nov 2026 (Jano: save tokens). Read this before working on the website.

## Website

- Next.js 16.1.6 (App Router), React 19, Tailwind 4, framer-motion, mapbox-gl.
- Supabase holds the flats (`units` table). Keys are in `.env.local`, never print them; see `.env.local.example`.
  - The project ref is `ghensbmcgjhxarcdwasq`. The claude.ai Supabase connector is authorised for the ProfitPort
    organization only and must stay so (Jano). For Zieger Mill there is a second, project-scoped connection
    `supabase-zieger` (`.mcp.json` + `.claude/settings.local.json`, local only, excluded from git; added 8 Oct 2026 with
    Jano's OK). It signs in once in the browser - choose the Zieger Mill organization.
  - Admin login is home-made, not Supabase Auth: `admin_users.password_hash`, the `verify_admin_login` function,
    `admin_sessions` tokens in a cookie; server code uses the service-role key (`app/lib/admin-auth.ts`).
  - 8 Oct 2026: the admin tables were readable AND writable with the public key, and the admin functions callable ->
    `20261008180000_lock_admin_tables.sql` + `20261009090000_cleanup_open_policies.sql`, applied 9 Oct.
  - Price list: `20261008180100_price_list_structure.sql` (new `units` columns: kind, rooms_count, view_type,
    gallery_area, total_area, area_with_podium, price_list, is_public, sort_order, selector_id, walkthrough_url; table
    `site_settings`; public read only; unit_type = atelier | flat, the list's Typ in `layout`; price_per_m2 is generated). Data: `python scripts\import_cennik.py "<cennik>.xlsx"` writes
    `supabase/seed/cennik.sql` (upsert of all units; keeps status and walkthrough_url). Units are A01-A34 (ateliers) and
    B01-B03 (flats, named "Byt 01"...); price_per_m2 = price / total_area ("Spolu").
- Git remote: `janskacel-slovakia/ziegermill-sales`. Vercel project `ziegermill-sales`.
- Pages:
  - `/` is the homepage in the designers' look (2 Dec 2026, Jano: "redesign of the existing app"; Figma file
    "ZIEGERMILL FINAL WEB", key `3JbDqGsovOQNIx5s72v1Vn`, frames "v3" = desktop 1440 and "HP Mobile - 402w").
    - Shared parts in `app/_site/`: `Header`, `Footer` (lead form -> `leads`, success / error overlay, direct-sale
      card), `Faq`, `Gallery`, `LocationMap` (Mapbox, beige tone, square pins), `content.ts` (all texts, SK / EN / DE),
      `lang.ts` (one language for the site: `?lang=`, then the visitor's choice, then the country guess).
    - The design's vectors (logo, bar motifs, icons) are in `public/site/`; the Figma exports, the screen map
      (`dev-obrazovky-metadata.xml`: every frame's id) and reference screenshots are in `design/figma/`.
    - Jano has free Figma: the connector's reads are limited, so read one frame per call and save what comes back.
    - Pictures: the renders already in `public/` for now (Jano supplies the final ones, floor plans too).
    - Placeholders still to replace: the FAQ answers (the design has one), the direct-sale contact
      (`directSale` in `content.ts`), the privacy text (`/ochrana-osobnych-udajov`, bracketed gaps), EN / DE
      (working translations). The large numerals are PP Frama in the design; Google Sans here (PP Frama is paid).
    - The design's success overlay promises a confirmation e-mail; none is sent yet, so the overlay thanks instead.
    - "Ponuka bývania" goes to `/cennik`, "Vstúpte do 3D modelu" to the 3D selector (`NEXT_PUBLIC_SELECTOR_URL`).
    - The lead form (`Footer.tsx`) has the designers' field states (frame "v2", 2 Dec): hover and active white, the left-out
      state with a 3 px red frame (`zm-red`) and "Toto pole je povinné vyplniť" under the field. The form checks itself
      (name, e-mail, consent; the browser's own bubbles are off). Not in the design: the wrong-e-mail text and the same red
      state on the consent box.
    - Left for the selector / engine sessions: the frames "ponuka byvania - 3D / 3D po kliku / 3D walking", "Varianty karta" =
      the selector's flat-card states, "v2" = the form inputs' states, and their mobile frames.
    - 2 Dec: Figma's free-plan read limit was reached, so Jano exported every screen of "DEV obrazovky" as a 1:1 PNG:
      `design/figma/export/` (18 pictures). Screens are measured on these (sharp from node_modules reads pixels); the
      layer names and boxes are in `dev-obrazovky-metadata.xml`.
  - Public pages, how they are put together (2 Dec 2026): every `page.tsx` is a server page with its own title, description,
    canonical address and link-preview data (`pageMeta` in `app/lib/site.ts`); the visible part is a browser component in
    `app/_site/` (`HomePage`, `OfferPage`, `Offer3dPage`, `UnitPage`). `/cennik` and `/cennik/<id>` read the price list on the
    server (`app/lib/units.ts`), so the units are in the HTML; `offer-format.ts` holds the helpers both sides use.
    - Search engines: only `ziegermill.sk` / `www.ziegermill.sk` may be indexed. On any other host (test.ziegermill.sk,
      *.vercel.app, *.workers.dev) the layout says "noindex" and `/robots.txt` disallows everything (`isProductionHost`,
      by the request's Host). `/sitemap.xml` lists the pages and every unit. `/mapper` is "noindex" too.
    - schema.org data: homepage (WebSite, ApartmentComplex), unit page (Apartment with its Offer; no offer when sold).
    - Icon `app/icon.png`, `apple-icon.png`, `favicon.ico` (the orange ZM mark from `public/site/map-pin.svg`); the sharing
      picture is `public/og.jpg` (made from `gallery-8.jpg` + the logo; replace with the designers' picture).
    - Brand in running text is "Ziegermill" (was "Zieger Mill" in six places); the company line in the footer is as the designers wrote it.
    - Production runs on Cloudflare (Jano, 2 Dec). Not done yet: one address per language, the Vercel set-up's removal.
    - Wide screens (Ivan Vajda, 2 Dec): the 1440 px design keeps its proportions up to 1920 px, beyond that the content stays
      1920 px and the sections' colours fill the sides. Done with `zoom` on `.zm-page` (`--zm-zoom`, set by a small script in
      `app/layout.tsx`); the Mapbox map steps out of the scale (`.zm-unzoom`) because it measures in screen pixels.
      Menu order (Vajda): O projekte, História, Lokalita.
    - Audit of what is still missing: `docs/website-audit-2026-12-02.md`.
  - `/cennik` is the price list in the designers' look (2 Dec 2026; frames "ponuka byvania - tabulka" 3424:5528 and
    "Mobile - ponuka byvania - tabulka" 4901:7064; measured values in `design/figma/tabulka/notes.md`).
    - `app/_site/OfferTable.tsx` (filters, the table from `lg` up, one card per unit under it), `app/_site/offer.ts`
      (`useUnits` reads `/api/units`, formatting, `selectorUrl`, `detailUrl`), texts in `content.ts` -> `offer`.
    - Jano's choices (2 Dec): floors are the database's (2-6, not the design's 1-5); "Celková plocha" is `interior_area`
      as in the design, for now. A sold unit's price: `SHOW_SOLD_PRICE` in `offer.ts` (false = no price; the design strikes
      it through) - Jano, 2 Dec: "Hide the price".
    - Not in the design, chosen here: a pressed filter button is brown with white text; the status and sort lists are the
      browser's own `<select>`; under 1280 px the table's columns narrow and long EN / DE heads are cut with "…".
    - "3D zobrazenie" goes to `/cennik/3d`. A row's "3D" opens that unit's own walkthrough (`walkthrough_url`), not the selector
      (Jano, 2 Dec); a unit without a walkthrough has no "3D" button (3 have one on 2 Dec: A25, A32, B01).
  - `/cennik/3d` is the page around the 3D (2 Dec 2026; frames "ponuka byvania - 3D" 3424:5465 and mobile 4901:7165):
    `app/cennik/3d/page.tsx` shows the selector from 3d.ziegermill.sk in an iframe (`&embed=1`, `&unit=<id>` - the selector
    reads neither yet); the head with the switch is `app/_site/OfferHead.tsx`. Jano, 2 Dec: the website builds the page
    around the 3D, the Studio keeps publishing the models and the selector. What is inside the view (unit card, hover
    label, compass, walkthrough's buttons) is for the selector / engine sessions: `docs/claude/handoff_selector_design.md`.
    Not in the design: on desktop the box is capped to the window's height (the design's 1027 px doesn't fit most screens).
      The arrow / "Detail" goes to `/cennik/<id>`.
  - `/cennik/<id>` is the unit's page (2 Dec 2026; frames "ponuka byvania - detail jednotky" 3424:5622 and its mobile
    4901:7208, built from the exported pictures): `app/cennik/[id]/page.tsx`; `Footer` takes `unit` (the form asks about
    that unit, the card reads "Alebo nás kontaktujte priamo").
    - Stand-ins to replace: the floor plan (no unit has `floor_plan_pdf_url` or a plan picture - the panel says
      "Pôdorys pripravujeme", the download button shows only with a PDF); the technical standard document (`STANDARD_URL`
      in the page, the button is switched off); the render (`STANDARD_IMAGE`); the render (see above). The icons `arrow-left.svg`, `download.svg`, `send.svg` in `public/site/` are the designers' since 2 Dec (`design/figma/icons`).
    - "Prejsť sa bytom" shows only for a unit with `walkthrough_url` (all 37 since 3 Dec, Jano's yes; before only A25, A32, B01; a new unit's link is filled by hand or by `import_cennik.py`'s WALKS) and opens it on 3d.ziegermill.sk.
      A sold unit has no price and no "Mám záujem".
    - `/api/units` also returns `walkthrough_url` and `floor_plan_pdf_url`.
    - Leads (Jano, 2 Dec): no unit column in `leads` for now - Michal Tichý will use Raynet for leads; his API access is
      requested, the form's hand-over to Raynet comes once it arrives. Prices are with VAT ("Cena s DPH" is right).
    - `design/figma/components/`: the designers' Components page exported as PNG + SVG (2 Dec).
    - The mobile cards were built from the 1:1 screenshot: Figma's free-plan read limit was reached on 2 Dec before the card
      could be read (4901:7102 free, 4901:7105 sold). Read them when the limit resets and compare.
    - The old picture floor picker (`public/selector.png`, `/floor-*.png`, framer-motion) is no longer used by this page.
  - `/mapper`.
  - `/admin`: the sales CRM (`/api/admin/*`, login), see below.
- Sales CRM in `/admin` (9 Oct 2026, Jano: "kind of CRM tool for real estate project"):
  - Migration `20261009120000_crm.sql`, applied as "crm". Data: `supabase/seed/parking.sql`.
  - Roles in `admin_users.role`:
    - `admin` (Jano) can do everything.
    - `agent` (the real estate agent) can change unit and parking status, create clients and deals, move deal
      stages, and upload templates and documents. Prices, areas, web visibility and users are admin only, so a
      discount is the admin's. The server enforces this (`requireUser`, `allowFields` in `app/lib/admin-auth.ts`),
      not the UI.
  - Tabs: Obchody, Jednotky, Parkovanie, Klienti (+ the website's `leads`), Šablóny zmlúv, Používatelia (admin), Môj účet.
  - Deals (`deals`, `deal_customers`, `deal_parking`): one unit plus clients plus parking.
    - Stages: interest → offer → reserved (RZ) → future_contract (ZOBZ) → purchase_contract (KZ) → sold, or cancelled.
      Jano, 9 Oct: a signed KZ is a sale, so the unit and its parking become sold from KZ on. The last stage `sold` is
      shown as "Odovzdané" (registered in the land register and handed over).
    - From `reserved` on, the deal holds the unit and its parking: `syncHoldings` (`app/lib/crm.ts`) sets them
      reserved/sold and frees them on cancel. A partial unique index allows one holder per unit.
    - Reservation runs 30 days by default; late ones get ⚠.
  - Parking (`parking_spaces`):
    - G01–G42 = the garage numbers in tender E.1.
    - E01–E24 are outdoor spaces from the site plan, which has no numbers. They run north street W→E (E10 accessible),
      then the west side N→S, then the south road's parallel spaces W→E.
    - Outlines are drawn on `public/parking/garaz.png` / `exterier.jpg`. Regenerate with
      `python scripts\parking_from_pdf.py` (PyMuPDF).
    - Prices are empty until Jano sets them; the parking list has a bulk price.
    - The public may read the plain columns (not notes or deals).
  - Documents live in the private Storage bucket `crm`. The browser uploads with a signed URL (`/api/admin/files`),
    which avoids Vercel's 4.5 MB request limit.
    - `doc_templates`: the generic drafts, versioned; the newest version of a kind + title is current.
    - `deal_documents`: per client. "Pridať platné šablóny" copies the current templates, the agent uploads the
      client-specific edit ("upravené pre klienta"), then the signed scan.
  - Prehľad (dashboard, the first tab; `app/admin/_ui/Dashboard.tsx`, `/api/admin/dashboard`):
    - A waterfall from 0 through Voľné (list prices) → Rezervácie → ZOBZ → KZ / predané (KZ + Odovzdané merged) to the forecast revenue
      (order set by Jano, 9 Oct),
      plus a 100 % bar and a table.
    - A unit counts at its holding deal's price plus its parking. Without a deal, a unit's hand-set status counts.
      Parking without a price is only counted (none had a price on 9 Oct).
    - The agent's commission comes from Nidal's offer (`Downloads\Cenova_ponuka_Zieger_Mill_Nidal2.pdf`): 1.25 %, or
      1.5 % for complicated cases, plus claims 0.25 %, all excl. VAT; marketing 2,500–5,000 €/month.
      - The deal's `commission_rate` stores the choice: null = standard. The agent picks it per deal (Jano, 9 Oct);
        the server accepts only the two rates in `crm_settings`.
      - Earned from `commission_due_stage` (default KZ); in process = the stages before it; potential = the free stock.
      - Base: price with VAT (`commission_base` gross). Still to confirm against the signed contract with Nidal.
    - Profit is admin only: the server leaves it out for agents.
      - Revenue excl. VAT (`vat_rate` 23 %, to confirm with the accountant) − costs − commission − claims − marketing.
      - Margin, contracted / secured excl. VAT, and how much is still to be sold to cover the costs.
      - Costs = `crm_settings.costs_total` until Jano's cost budget tracking exists; then it should feed this.
    - Settings: the server-only table `crm_settings` (`admin_only` rows hidden from agents), edited under Prehľad →
      Nastavenia. Migration `20261009170000_crm_dashboard.sql`.
  - Everything is logged in `activity_log`. Birth numbers and IBANs are logged as changed without their values.
  - Design status per unit (7 Nov 2026, Jano: "status which I can select in drop down ... it should also be in studio"), apart from
    the sales status: Nepreverené → Čaká na architekta → Pôdorys na úpravu → Pripravené na predaj → Klientske zmeny → Pripravené
    na realizáciu (`app/lib/design.ts`), plus a note. Server-only table `unit_design` (migration `20261107120000_unit_design_status.sql`,
    seeded from the architect's first round). Jednotky: a "Projekt" drop-down (admin; agents see a badge) and filter, and for the
    admin the open review points naming the unit (`unitIdsIn` reads review_points.unit). The Studio reads / sets it through
    `/api/studio/design` (Bearer REVIEW_SYNC_KEY; flat ids a14 / byt01); its drop-down is walks-engine's (asked 7 Nov).
  - Look (9 Oct, Jano: "everywhere use Zieger Mill branding"):
    - Google Sans via `next/font/google` in `app/admin/layout.tsx`.
    - Brand colours as Tailwind tokens in `globals.css` (`zm-orange`, `zm-blue`, `zm-accent`, `zm-dark`,
      `zm-neutral`, `zm-ink`, `zm-muted`, `zm-paper`, `zm-line`).
    - `/logo.svg` (`Logo`) and the bar motif (`Bars`); header Dark, login Blue, main buttons Orange.
    - Inputs set their text colour explicitly. With a dark system theme, `globals.css` makes `--foreground`
      #ededed, and that had made the typed text pale.
    - After editing `globals.css` `@theme`, the dev server kept serving the old CSS until `.next` was deleted.
  - Login page = `/admin`. Its tabs are Prihlásenie, Registrácia and Zabudnuté heslo (`app/admin/_ui/Login.tsx`).
    "Zapamätať si ma" keeps the login for 30 days; without it, the login ends when the browser closes (max 12 h).
    Jano logs in as `jan.skacel@gmail.com` (admin). Logins are lowercased.
    - Registration (`/api/admin/register`) creates an inactive agent account (`requested_at`). It appears under
      Používatelia → "Čakajúce registrácie": Schváliť (agent or admin) / Zamietnuť.
    - Forgot password (`/api/admin/password-reset`) emails a one-time link `/admin/reset?token=` that is valid
      1 h. Only its sha256 is stored, in `password_resets`; at most 3 per hour. Setting a new password ends all
      sessions. Migration `20261009150000_admin_register_reset.sql`.
    - Email (`app/lib/mail.ts`) needs env vars: `SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS` or `RESEND_API_KEY`,
      plus `MAIL_FROM`, and `SITE_URL` for the links.
      - Until they are set, production answers "obnova hesla emailom zatiaľ nie je zapnutá" (the admin sets a new
        password in Používatelia), and development prints the email to the dev-server log.
  - Local testing: `SUPABASE_SERVICE_ROLE_KEY` is in `.env.local` (Jano, 9 Oct).
    - Tested 9 Oct with a temporary admin and agent: registration → approval, role limits, deal → reservation
      holding unit + parking, documents, reset link.
    - Leftovers to delete: `supabase/run_cleanup_test.sql` (test admin disabled, hidden unit TEST1).
  - Not built yet:
    - filling the templates with the client's data (needs final templates with placeholders);
    - email sending (a mail service; the sender address is in `admin_users.email`, see Open items);
    - a reservation-expiry reminder.
- Architect review `/review` (19 Oct 2026, Jano: the architect "can open the floor plans with comments and when he clicks the
  number it will open on new tab 3D model on that particular place ... reply ... no complicated login"). For Juraj (Tesák).
  - Page: `app/review/page.tsx`. It shows the tender sheets with the Studio's numbered points. A point shows its still, its text,
    the thread, a status and a reply box (photos: paste or upload). "Otvoriť v 3D" opens the published walkthrough with
    walks-studio's `?nv=` link (`app/lib/review.ts` `walkUrl`).
  - Statuses: open → answered (architect) → agreed → done. The architect may set answered / agreed; Jano may set any.
    The architect opens on the open (orange) points, labelled "Čakajú na vás", on a sheet that has some (8 Nov, Jano); with none
    waiting, or a `?p=` link to a point that isn't open, on all. Jano opens on all. The open point stays on the sheet once answered.
  - Role `architect` (migration `20261019120000_architect_review.sql`): only `/api/review/*`. `requireUser()` refuses it
    everywhere in `/api/admin`; `requireReviewer()` lets in admin (`admin_token`) or architect (`review_token`).
  - Personal link: `/review#k=<96 hex>`, valid 90 days, no password.
    - The token is in the fragment, so it never reaches a server log. The page posts it to `/api/review/login`, which starts a
      session in cookie `review_token` (SameSite Lax).
    - Jano issues, copies or revokes it in Používatelia → the architect's row → "Osobný odkaz" (`/api/admin/users/[id]/link`).
  - Data: `review_points` (id = the Studio's point id), `review_messages` (by = user | claude | architect, `studio_key` for
    entries made in the Studio), `review_links`, private bucket `review` (stills/, sheets/, photos/).
  - Emails go through `notify()` only once mail is configured. They never carry the link.
  - Studio sync: `flats\_architect\review_sync.py`, two-way, key `REVIEW_SYNC_KEY` (`.env.local` and `flats\.review.env`;
    Vercel needs it too), endpoints `/api/review/sync` and `/sync/upload`.
    - Up: the points and their views and stills. Down: replies and statuses into `notes.json` (`thread`, `status`,
      `status_at`, `photos` in `_architect\photos\`). An architect reply on a point taken from a Studio note goes into
      that note's thread too.
  - Views: `flats\_architect\review_views.py` → `review_views.json`. A linked Studio note ("BYT 01 #45") gives the
    view; otherwise the walk grid does (camera 1.5-4 m away, clear line).
  - Stills: `review_stills.mjs [nv]` → `stills\` (headless Edge on `_export`).
  - Hall B's points (18-20 since the 20 Oct renumbering; `review_views.py` picks them by id) open the 3D selector: there is
    no published exterior view.
  - Added 28-29 Oct:
    - "Export PDF": `/review/print`, an A3 print view; save it from the print dialog.
    - The Studio's Architect tab (walks-engine) can do four things:
      - "Architect view" sets a point's view (`view_set` {flat, cam, pos, shot}, picture in `_architect\view_shots\`) or
        "No picture" (`view_set.none`);
      - "General note" adds a point with plan `general` (no page or spot; review tab "Všeobecné");
      - "! Important" sets `important` (DB column, migration `20261029100000_review_important.sql`);
      - "Sync with website" runs review_sync.py, which writes `_architect\_review_sync_status.json`.
    - Spots outside every 3D model (most of the ground floor, e.g. room 1.06) get `kind: none`: no picture, no 3D button.
    - `make_pdf.py` works again: dxfrooms.PLANS went with the engine move, so it carries its own floor-to-DXF table now.
      It ends with a "Všeobecné pripomienky" page.
    - The published walkthroughs got a page-only update so `?nv=` works: `_architect\page_update.py` stages it, then
      Jano runs `r2publish.py --src`.
  - 29 Oct: the sync goes to the Cloudflare Worker, https://ziegermill-sales.real-estate-teaser.workers.dev
    (`REVIEW_SITE` in `flats\.review.env`). Its secrets `SUPABASE_SERVICE_ROLE_KEY` and `REVIEW_SYNC_KEY` were set by Jano.
    The script sends its own User-Agent (`zm-review-sync/1.0`), because Cloudflare answers Python's default with error 1010.
    Vercel's automatic bot check had blocked this computer after a polling loop, so don't poll the site in a loop.
  - Tested 19 Oct with temporary users (zz-test-review-admin, zz-test-architect): now blocked, their messages hidden.
    To delete: `supabase/run_cleanup_review_test.sql`.
- `/api/units` is the public JSON of the units: `id, name, unit_type, floor_number, rooms, interior_area, exterior_area,
  exterior_type, orientation, price, price_per_m2, status (available|reserved|sold)`: since 9 Oct the 37 real units
  (A01-A34, B01-B03); the old placeholders 2A-6B are hidden (is_public false, status unavailable).
- Static 3D pages under `public/walk/` must be linked with the full `.../index.html` path, because Next.js does not
  serve `index.html` for a folder. Use plain `<a>` links, not `next/link`.
- Node.js 24 LTS is installed (`C:\Program Files\nodejs`). Use pnpm: `pnpm-lock.yaml` is the current lockfile,
  `package-lock.json` is stale (no framer-motion), so `npm ci` fails. pnpm isn't installed globally; run it via npx:
  `npx pnpm@10 install --frozen-lockfile`, `npx pnpm@10 dev`, `npx pnpm@10 run build`. The dev server is also in
  `.claude/launch.json` ("web", port 3000).
  - 8 Nov: with `packageManager` pnpm@10.28.0 in package.json, `npx pnpm@10` fails here ("Failed to switch pnpm"). Install with
    `npm_config_manage_package_manager_versions=false npx pnpm@10.28.0 install --frozen-lockfile`; the launch entry "web-next" runs
    Next directly.
- Dotfiles that came through the Linux file bridge can carry the Windows "hidden" flag, and Node then fails with EPERM
  when it overwrites them (seen in `node_modules\.pnpm-workspace-state-v1.json` and `.next\cache\.tsbuildinfo`).
  Clear the flag or delete the cache file.
- Viewed through the Linux file bridge, git shows every file as a mode change (644 -> 755). That is noise from the
  bridge, not a real change. On Windows `git status` is clean.

## Texts review (2 Dec 2026)

- Review of all public texts with proposals: `docs/website-texts-review-2026-12-02.md` (nothing applied until Jano approves per section).
- Jano, 2 Dec: the original building is **demolished and rebuilt** in its shape, not kept. Public texts must not say the
  project is "in the historic building" or that the original architecture is "complemented"; say built after / in the shape of.
- `/porovnanie` (noindex): the live texts (left frame) beside the proposal (right frame, named `zm-navrh`; `lang.ts` serves
  `content-proposal.ts` there). One scrollbar, sections levelled and numbered on both sides.
- Editing there (Jano, 2 Dec: "yes, build it"): signed in to the admin, "Upraviť texty" -> click a text on the right ->
  a box at the bottom; saved through `/api/texts` (GET public, PUT `requireUser`) into table `text_proposals`
  (key = path in the Content object, e.g. `hero.lead`; migration `20261202180000_text_proposals.sql`). Edits lie on top of
  the proposal and never reach `content.ts` by themselves: a section goes live only when Jano says it is final, then its
  text is moved into `content.ts` and its rows deleted. Read his edits with `select * from text_proposals`.
  Not editable there: FAQ answers that are still empty, texts with placeholders, page titles and descriptions.
- 3 Dec 2026: the texts proposal (with Jano's 28 edits from `/porovnanie`) went live in `app/_site/content.ts` (Slovak only; EN / DE still
  translate the old texts, audit M28). `content-proposal.ts` is empty again (`proposalSK = { ...content.SK }`); search titles and descriptions
  updated in `app/lib/site.ts` and the `/cennik` pages. "Ponuka" replaces "Ponuka bývania" everywhere.
- 3 Dec 2026, language addresses: Slovak at the root, English `/en/...`, German `/de/...` (`app/_site/paths.ts`). The language is read from the
  address (`useLang` in `app/_site/lang.ts`, no more localStorage / country guess); `?lang=xx` (the 3D pages' way back) is moved to that address
  by `useLangSync` in the header. The pages' code is once in `app/lib/public-pages.tsx`; `app/page.tsx`, `app/cennik/...` and `app/[lang]/...`
  are thin files. Titles and descriptions per language: `META` in `app/lib/site.ts`. Links inside the site go through `href()` from `useLang`.
- 3 Dec 2026, contact form: the browser no longer writes into `leads` itself; it posts to `/api/lead`, which updates a known e-mail's row
  (`sent_count`, `last_sent_at`, `unit`, `lang`; the newsletter consent once given stays) instead of failing on the unique e-mail - that was
  Jano's "niečo sa pokazilo". Failures go to the table `form_errors` (`app/lib/form-errors.ts`; the browser reports its own to `/api/form-error`)
  and show in the admin under "Kontakty z webu". No personal data in that log.
- 3 Dec 2026, e-mails and newsletter (Jano: "do confirmation and alert emails now. Also newsletter sending tool"): `app/lib/lead-mail.ts` holds the
  texts (SK / EN / DE) and the brand frame. `/api/lead` sends, after its answer (`after()`), the confirmation to the visitor (at most one a day
  per address: `leads.confirm_sent_at`) and the alert to sales (`LEADS_NOTIFY_TO`, comma list; else the active administrators - `email`, or the
  login name when that is an e-mail). Newsletter: admin tab "Novinky" (`app/admin/_ui/Newsletter.tsx`, `/api/admin/newsletter` and `/<id>`,
  administrator only): test copy to oneself, audience by `leads.lang`, ten e-mails per request, `newsletter_sends` keeps anyone from getting
  it twice. Unsubscribe: `/odhlasenie?t=<leads.unsub_token>` (+ `/en`, `/de`; a button posts to `/api/newsletter/unsubscribe`, which also takes
  the mail programs' one-click POST); sets `newsletter` false and `newsletter_off_at`. Migration `20261203190000_lead_mails_newsletter.sql`.
  Nothing is sent until the Worker has `RESEND_API_KEY` or `SMTP_*` (and `MAIL_FROM`); development prints the e-mails to the server log.
  Checked locally: both form e-mails in the log, the unsubscribe page end to end; the "Novinky" tab not yet seen signed in.
- 3 Dec 2026: Next 16.4.6, nodemailer 10, supabase-js 2.120 (`pnpm audit --prod` clean).
- 3 Dec 2026 (later): mail is live - Resend, domain `ziegermill.sk` verified, Worker secret `RESEND_API_KEY` set by Jano, sender `info@ziegermill.sk`
  (the code's default). Resend's "receiving" stays off (incoming mail goes through Cloudflare Email Routing). Test form on the test site: accepted,
  no `form_errors`. Test contacts in `leads`: `test-claude@example.com`, `delivered@resend.dev` (Resend's test inbox).
- Designed newsletters (Jano: "stylized emails with graphics and pictures designed probably by claude"): tab "Novinky" has "Text" and "Dizajn (HTML)".
  A design is one HTML file pasted / uploaded (`newsletters.html`); pictures go to the public Storage bucket `newsletter`
  (`/api/admin/newsletter/image`, signed upload); the preview is the server's (`preview: true`), desktop / phone width; "Vzorová šablóna" is the
  starter. `{{unsubscribe}}` in the design becomes the recipient's link, else the small print is added before `</body>` (`designedHtml`).
  Migration `20261203210000_newsletter_html.sql`. Not yet seen signed in.
- `/cennik/3d` scrolls its 3D box under the header on arrival (Jano, 3 Dec). Unit walks open inside the same page's frame (Jano, 3 Dec evening, after seeing the selector's walk there): `walkUrl` gives
  the unit's own address `/cennik/<id>/3d` (pages `app/cennik/[id]/3d`, `app/[lang]/cennik/[id]/3d`; title "Ateliér 01 – 3D prehliadka", canonical =
  the unit's page so search ranks that one; not in the sitemap; `?walk=<name>` on `/cennik/3d` still works; name from `walkthrough_url`), `walkFrameUrl` the frame's address on 3d.ziegermill.sk; the walk's own back button leads to the selector in the frame.
- 3 Dec 2026, the 3D page follows its frame (Jano via Master: "when selector opens the flat 3D walk ... same embedded window, but I want the URL
  address to change to flat 3D walk address"). Website side done (`Frame` in `app/_site/Offer3dPage.tsx`, the contract is in its comment):
  the embedded page (opened with `embed=1`) posts `{ source: 'zm-3d', type: 'view', view: 'walk', walk: 'a25' }` or `{ ..., view: 'selector' }`
  to `window.parent` once loaded, and moves between selector and walk with `location.replace()`. The site then puts `/cennik/A25/3d` or `/cennik/3d`
  into the history (pushState) and sets the tab's title; Back / Forward load the frame anew with that view; only the selector's origin counts
  (`NEXT_PUBLIC_SELECTOR_URL`). `Offer3dView` / `UnitWalkView` pass `views` (walk folder -> unit id + title) from the units.
  Tested 3 Dec with stand-in pages (a local server and a temporary `.env.development.local`, both removed): open, back button, Back, Forward,
  direct address, EN. The selector / walker side is the "3D selector and Exterior" session's (walker: Common Studio); until it is on R2 the
  frame behaves as before (walk opens in the frame, address stays).
  3 Dec, later: tested together with the selector session's local copies (`public\walk\selector`, `a01`, `a25`, patched by `update_3d.py`; the site
  pointed at `http://localhost:3000/walk/selector/index.html` for the test only): walk opened from the selector's card button -> `/cennik/A01/3d` and
  its title, one history step; the walk's back button -> `/cennik/3d`; Back / Forward reload the frame with the right page; `/en/cennik/A25/3d`
  direct, English back label. Not yet on R2 (Jano's yes to Master), so test.ziegermill.sk still shows the old behaviour.
- 3 Dec 2026, the walk's back button is a real Back (Jano via Master: opened from the price table it returns to the table, opened from the
  selector to the selector). In the site's frame the walk's button (made by `scripts/update_3d.py` `button(..., framed=...)`) reads "Späť" /
  "Back" / "Zurück" and only posts `{ source: 'zm-3d', type: 'back' }`; `Frame.goBack` in `Offer3dPage.tsx` then does `history.back()` when
  this tab has an earlier page of the site (Navigation API `currentEntry.index > 0`; else referrer / own pushes), otherwise - the walk's address
  opened directly - it shows the selector and adds `/cennik/3d` to the history. Not framed, the button still links to the selector.
  Tested locally (site + `public\walk` copies of a01, a25 re-patched with `--patch-only`): table -> walk -> button = table; selector -> walk ->
  button = selector (the walk loaded with the selector's `location.replace`, done by script); direct `/en/cennik/A25/3d` in a new tab -> button =
  selector at `/en/cennik/3d`, browser Back = the walk again. The walks on R2 get the new button on their next `r2publish` (Jano's yes to Master);
  until then the published walks' button still goes to the selector.
- 4 Dec 2026, unit page (Jano: "shouldn't the whole section be visible from the page load? I need to scroll down to see whole floor plan"): on desktop the card (floor plan + data) is never taller than the window under the header (`lg:max-h-[calc(100svh/var(--zm-zoom,1)_-_110px)]`, min 580 px) and on arrival the page scrolls it right under the header when it doesn't fit below the heading (as `/cennik/3d` does); the two buttons stand side by side. Mobile unchanged. Seen on test.ziegermill.sk/cennik/A02 at 1905x920. Commit `5d7a9ec`.
- 4 Dec 2026, detail only for finished units (Jano: "we want to show detail page only for enabled flats. Some of them need to be finished"; "1 yes 2 yes"): column `units.detail_enabled` (default off; migration `20261204120000_units_detail_enabled.sql`). Off: the unit stays in the price list with its price and "Pripravujeme" where the buttons were (`offer.preparing`), `/cennik/<id>` shows one sentence (`offer.detailSoon`, noindex), `/cennik/<id>/3d` is 404, `/api/units` and `getPublicUnits` give no `walkthrough_url` / `floor_plan_pdf_url` for it, the sitemap leaves it out. Admin, Jednotky: a tick per row (column "Detail") and in the unit's form; history in `unit_changes`. All 37 are off until Jano ticks them. Open: the Studio's Publish should tick it (needs a credential on the Studio side - not built); the 3D selector still offers "Prejsť sa bytom" from its own walks.json (selector session: hide it where `/api/units` gives no `walkthrough_url`). Admin tick not seen signed in. Commit `13dea3d`.
- 4 Dec 2026, later (Jano: "on PRIPRAVUJEME lines don't show any data about the flat that may change (especially interior size"): for a unit with `detail_enabled` false the price list shows only name, floor, orientation, price and status; `/api/units` and `getPublicUnits` give null for `interior_area`, `exterior_area`, `exterior_type`, `rooms`, `price_per_m2` (the selector session was told). Seen on test.ziegermill.sk/cennik with A01 ticked on by Jano (the admin tick works) and the others off. Commit `45ceace`.
- 4 Dec 2026, later still (Jano: "Hide it too"): a `detail_enabled` false unit shows no price either - the row is name, floor, orientation, status, "Pripravujeme"; the feed gives `price` null for it (selector session told). Commit `5f27276`.
- 4 Dec 2026, floor plan + pictures from the Studio (Jano in the Fable chat: "yes, start the website part"; contract: Fable's spec `fable_plans_visuals_publish_spec_1204.md`): `app/lib/media.ts` reads the manifest `https://3d.ziegermill.sk/media/units.json` on the server (5 min revalidate, 4 s timeout; env `MEDIA_MANIFEST_URL` for another address, locally `http://127.0.0.1:8790/media/units.json`, `?all=1` shows unticked pictures; 404 / bad JSON / no entry = nothing, the page as before; only `<FLAT>/<file>` paths are accepted). `UnitView` gives it to `UnitPage` for switched-on units only. Unit page: the plan picture in the white panel (thumb + full size by srcset, real w / h), a click opens the large view (dialog, Esc / click beside / ×), the PDF button uses `plan.pdf`, else `floor_plan_pdf_url`; second section: `visuals` cover first, the `detail` shape ones when there are any, else all, object-cover, arrows + count when more than one, no large view (Jano 3 Dec: arrows are enough); "Ilustračná vizualizácia" stays. Texts `offer.plan / planZoom / planClose`. No next/image on this site (plain img, Cloudflare Worker), so no remote pattern. Seen locally against the Studio's manifest (A01: plan, large view, the sheet's picture with `?all=1`; phone width). Found: the manifest's plan picture is the whole marketing sheet (name, logo, areas table, 3D picture), not a plan-only picture - told Fable. Manifest not on R2 yet (404), so test.ziegermill.sk shows today's look until Jano's publish.

## 5 Dec: trial "fit the screen" + "Galéria" in the menu (Jano: "let's try both, but make it easily reversible")
- Two switches in `app/_site/fit.ts`: `FIT_SCREEN` and `GALLERY_MENU`; `false` = as before. Checked against the Figma desktop
  prototype first: the design's sections are taller than a 900 px screen too, so this is a change to the design, not a bug fix.
- `FIT_SCREEN`: the zoom also follows the window's height (`min(width / 1440, height / 760)`, still 1 to 1.333; `app/layout.tsx`),
  so a wide, low window gets orange margins left and right instead of an over-tall page; home page root gets `zm-fit`, and the
  `zm-fit-*` rules at the end of `globals.css` cap hero, gallery, "37 ateliérov" box, map and 3D picture to the window height
  (desktop layout only), História's top padding 187 -> 96 px, the map's card sits higher. História's text is still longer than a screen.
- `GALLERY_MENU`: `t.nav.gallery` (Galéria / Gallery / Galerie), first in the menu, to `#galeria` (the home gallery section).

## 5 Dec: the manifest's places (Studio f5b3255; Fable's call: unit_page, home_gallery, home_hero, home_model)
- `app/lib/media.ts`: every picture carries `places`; `getSiteMedia()` reads the top-level `site` (`home_gallery` ordered,
  `home_hero`, `home_model` one each). `HomeView` passes it to `HomePage`; a place with nothing ticked keeps its own file
  (`/hero.jpg`, `GALLERY`, `/gallery-4.jpg`), so nothing changes until the manifest with `site` is on R2.
- Unit page: the slider shows the pictures ticked for `unit_page` (older manifest: the 4:3 ones, else all), first = main; its box
  is a square below 1024 px (was a 362 px strip) so the 1:1 crop holds. Home pictures keep their focal points (hero 78 % / 50 %).
- Tested with a made-up local manifest (gallery order, hero, 3D picture, unit slider "1 / 2", square at 768); not yet with real pictures.

## 5 Dec: the 3D selector stays in memory behind a walk (Jano: "Yes, build it"; computers only, phones reload as before)
- Switch `KEEP_SELECTOR` in `app/_site/fit.ts`. `Frame` in `app/_site/Offer3dPage.tsx` (contract in its comment): on a computer
  (>= 1024 px, fine pointer) the selector is loaded with `&keep=1`; on `{source:'zm-3d', type:'open', walk}` from it the walk
  goes into a second frame over the selector (selector `invisible`, told `{source:'zm-site', type:'pause'}`, on return `resume`).
- A selector that doesn't know `keep` yet still does its location.replace(): handled as before (reload on back). So the site
  part is safe to be live before the selector page's part (selector session) is published to R2.
- Tested locally with the message sent by hand from the selector's frame: open, back, Forward, Back - the selector's frame is
  never reloaded. Not yet tested with the real selector page, nor its memory use measured.
- 5 Dec later: `keep` also needs `navigator.deviceMemory >= 8` (selector session measured about 4.3 GB for the browser with the
  selector kept; Safari / Firefox report nothing and reload as before). Tested with the Studio's selector page
  (`NEXT_PUBLIC_SELECTOR_URL=http://127.0.0.1:8790/walk/selector/index.html`): A01 -> "Prejsť sa bytom" -> walk over the selector,
  address `/cennik/A01/3d`; Back -> the same selector frame at once, A01 still selected. Waits for the selector's R2 publish.

## 5 Dec: the floor plan's scale bar is drawn by the page (Fable from Jano's shot web_1205_plan_scale_bar_cut_move_to_buttons.png)
- `app/_site/PlanScale.tsx`: an SVG bar (0-1-2-... m, at most 5, as many as fit) right of the plan's buttons on desktop and
  bottom-left in the large view; length from the picture as shown (ResizeObserver) and the manifest's `plan.m_per_px`
  (metres per pixel of `plan.img` at its `w`; `PlanMedia.mPerPx`). No field = no bar. Phones: only in the large view.
- The old bar's cut numbers were in the file itself (0-5 cut by the picture's bottom edge, "m" at its right edge), not the box.
- Tested with a made-up manifest: scale taken from the picture's own bar (5 m = 1150 px of 1308) gives the same length on the
  page (265.3 px both) and 4.83 m for the atelier's inner width. To prove again with the Studio's real `m_per_px`.
- Same day: with FIT_SCREEN the home page's 3D picture no longer runs 24 px past the page's right edge (`zm-fit-edge`).

- 5 Dec (Jano): unit page, desktop: the plan's scale bar sits centred under the plan on the buttons' row (own absolutely placed box in UnitPage.tsx, PlanScale centres its SVG); the second section's heading for standard units is just "Priznaný betón a veľké okná." (SK / EN / DE).
- 5 Dec (Jano, for testing): "Stiahnuť technický štandard" on the unit page downloads the working version, public/docs/technicky-standard-pracovna-verzia.pdf (copy of design/document-format/dist/technicky-standard.pdf of 3 Dec; copy again after a rebuild). STANDARD_URL in UnitPage.tsx; null = off.
- 5 Dec (Jano): home gallery: the thumbnail strip scrolls with the picture, the shown one in the middle with its orange frame (Gallery.tsx, strip ref).
- 5 Dec (Jano): on phones (below 1024 px) a flat's 3D walk fills the screen under the header and the page does not scroll; "Späť" in the walk leads out. Offer3dPage.tsx sets html.zm-walk-full and --zm-head while a walk is shown, the rule is at the end of globals.css. The floor-plan panel and the "?" / ruler buttons are the walker's (passed to Common Studio).
- 5 Dec (Jano): the unit page is under the FIT_SCREEN trial too: the title with the card, and the second section with its picture, each fit the window under the header (classes zm-fit-unit-top / -card / zm-fit-unit / -pic / -cap, rules at the end of globals.css); the picture ends at the card's right edge. At 1905x917: card ends at 878, picture 683 px high.
- 5 Dec (Jano): under the unit page's picture: with the unit's own pictures from the Studio the note is offer.ownVisual ("Zariadenie a okolie na vizualizácii sú ilustračné a nie sú súčasťou ponuky."); "Ilustračná vizualizácia." stays only under the stand-in picture of the type.
