# Website session: hand-over, 3 Dec 2026

Read this first after a clear when the work is on the sales website (texts, pages, forms, SEO). Details of how things are
built are in `docs/claude/website.md`; the open list is in `docs/website-audit-2026-12-02.md` (M1-M30, R1-R7).

## Where things stand

- Branch `atelier-walkthrough`, everything pushed (see the last section for the state at the latest clear). Test site: `https://test.ziegermill.sk` (Cloudflare,
  deploys itself 2-4 minutes after a push; `ziegermill.vercel.app` too). The real domain `ziegermill.sk` still shows "Už čoskoro";
  `main` is untouched.
- Working rule from Jano (3 Dec): a website change he asked for is committed and pushed at once, no "push?" question. Only my own
  files go into a commit - never `docs/claude/pipeline.md`, `selector.md`, `open_items.md`, `scripts/update_3d.py`, `scripts/update-walks.sh`
  (other sessions' uncommitted work sits in the tree). After a push, wait for the test site and check there before saying "done".
- He writes Slovak or English; answer in the language he used. Short answers, "Questions for you:" at the end.

## Done on 2-3 Dec

- **Texts.** The review's proposal with Jano's 28 own edits is the live Slovak text (`app/_site/content.ts`); English and German were
  translated from it the same day (to be proofread). `content-proposal.ts` is empty again (`proposalSK = { ...content.SK }`).
  Copy style he wants: true but lively, general, few numbers, natural Slovak (memory `website-copy-style`).
- **`/porovnanie`** (internal): live texts left, proposal right, numbered sections, in-page editor for signed-in admins
  (`/api/texts`, table `text_proposals`). Buttons: Uložiť, Vrátiť pôvodný návrh, Ponechať text z dizajnu, B tučné; Enter = new line.
  The 28 rows of the first round are still in `text_proposals` (equal to the live texts): deleting rows through the Supabase
  connection is declined every time - don't retry; he can clear them in the editor.
- **FAQ**: 14 questions in 5 groups, all answered. Sources: contract drafts of 16 Nov 2026 in
  `G:\My Drive\Nehnutelnosti\_Matadorka\_Predaj a prenajom\Legal` (RZ, ZBKZ, KZ BYT "redline JS 26-11-16") and the 2023 permit's
  summary report (heating). Sums and dates (5 000 EUR, 20 %, mid-2029) are the drafts' bracketed values.
- **Language addresses**: Slovak at the root, `/en/...`, `/de/...` (`app/_site/paths.ts`); language = the address, read by `useLang`;
  pages' code once in `app/lib/public-pages.tsx`, thin page files in `app/` and `app/[lang]/`; `META` per language in `app/lib/site.ts`;
  canonical + hreflang on every page, sitemap in three languages; privacy page translated (`app/_site/privacy.tsx`).
  `<html lang>` is still set in the browser only.
- **Unit page**: second section is the unit's own - text from its data by type (floors 2-3 usual height, 4-5 loft with gallery,
  6 top floor; all units from floor 4 up have a gallery level), picture slot `UNIT_IMAGE` in `app/_site/UnitPage.tsx`
  (empty: the type's render shows, marked "Ilustračná vizualizácia").
- **Contact form**: posts to `/api/lead` (a known e-mail updates its row: `sent_count`, `last_sent_at`, `unit`, `lang`); second optional
  consent `leads.newsletter`; failures in table `form_errors` (`/api/form-error`, admin "Kontakty z webu"). Test rows of mine:
  lead `test-claude@example.com`, two `form_errors` rows marked test.
- **Other**: gallery without zoom; hero = the design's picture (`/hero.jpg`); "Ponuka" everywhere instead of "Ponuka bývania";
  price list columns "Interiér" / "Balkón"; company details on the privacy page (Mlyn Matadorka s. r. o., from orsr.sk);
  Cloudflare Web Analytics prepared for the production host only (`CF_ANALYTICS_TOKEN` in `app/lib/site.ts`, empty until Jano
  gives the token from the Cloudflare dashboard).

## Jano's decisions worth keeping

- The building is described as rebuilt (not "in the building of the former mill"). Handover: finished standard. Exposed concrete:
  ceilings and outer walls. Only 3 flats because the zoning plan allows no more; the difference to an atelier is the cadastre entry
  (non-residential space of the kind "ateliér"). Permanent residence in an atelier: one careful sentence stays in the FAQ.
- No cellars (the "Kobky" room of the tender's 1.PP becomes parking for the fitness). Bicycles: nowhere in the documents, question
  dropped from the FAQ. Ground floor: services (a fitness). No terraces, only balconies.
- Mortgage partner banks: being arranged, not agreed - name them only once he says so. Brick for the new facade (original or new):
  not decided - don't ask again until he raises it.
- Pictures: not to be shrunk yet ("pictures will be reviewed still"). Paragraphs stay left-aligned.
- At launch everything is assumed finished (standard document, floor plans, walks, 3D selector), so texts may promise them.

## Open (see the audit for the full list)

- Before launch (the lawyer's check of the FAQ and privacy page was dropped by Jano, 3 Dec - don't list it): sums and dates against the signed contracts; contracts lack the free choice
  of standard variants (M26); sales contact is the placeholder "vzorovic@ziegermill.sk" (M27); privacy contact e-mail (M24);
  a mail service for the e-mails and the newsletter (M15, M25: both built 3 Dec, nothing sends until `RESEND_API_KEY` or `SMTP_*`
  + `MAIL_FROM` are set on the Cloudflare Worker); technical standard document; floor plans; native proofreading of EN / DE.
- Ideas noted: unit status "Pripravujeme" taken from the Studio (M29); a still from each unit's walk for its page (M30, Studio job).
- Analytics: token set 3 Dec (counts once on `main`); the privacy page should mention the cookieless statistics.
- 3 Dec evening: all 37 units have `walkthrough_url`; Next 16.4.6 and the other packages updated (audit clean).
- Not mine: sold prices in `/api/units` and the database (selector session must confirm before closing), Next.js upgrade only on his word.

## How I check things

- Type-check `npx tsc --noEmit -p .`; lint only my files (`app/admin/_ui/Customers.tsx` and `app/lib/*` have old lint errors).
- Local preview: `preview_start` name `web-next`; the first navigate after start often fails - navigate again.
- After a push: poll `https://test.ziegermill.sk` for a string of the change (a background loop), then look at the page.
- Whole-site check: crawl of all pages in three languages, links and pictures (123 pages, 146 links, 40 files on 3 Dec, all OK).

## 3 Dec afternoon / evening session (state at the clear)

Everything is pushed to `atelier-walkthrough` (last code commit `5619e0a`, then this hand-over) and live on test.ziegermill.sk. No job, preview
server or temporary file is left running (`.env.development.local` was used for tests and removed). Details of each point: the last entries of
`docs/claude/website.md`; open list: `docs/website-audit-2026-12-02.md`.

Done:
- All 37 units have `walkthrough_url`; analytics token set (counts once on `main`); Next 16.4.6 + packages (`pnpm audit --prod` clean).
- Mail is live: Resend, domain verified, Worker secret `RESEND_API_KEY` set by Jano, sender `info@ziegermill.sk`. Form confirmation + alert
  (`app/lib/lead-mail.ts`); the alert reached his Gmail. Resend "receiving" stays off.
- Admin tab "Novinky": text and "Dizajn (HTML)" newsletters, picture upload (public bucket `newsletter`), server preview, unsubscribe page
  `/odhlasenie`. **Not yet seen signed in by anyone** - Jano will test later ("I don't want to test it now").
- Small print (`offer.priceNote`, `offer.visualNote`), homepage 3D button -> `/cennik/3d`, privacy paragraph "Návštevnosť webu",
  `/cennik/3d` scrolls to the 3D box.
- 3D inside the site: every unit's walk has its own page `/cennik/<id>/3d` (title "Ateliér 01 – 3D prehliadka", canonical = the unit's page);
  the table's "3D" and the unit page's button lead there. The page follows its frame (`Frame` in `app/_site/Offer3dPage.tsx`, contract in its
  comment): `view` messages change the address and title, `back` message = a real Back (table -> table, selector -> selector, direct landing ->
  selector). The walk's button is made by `scripts/update_3d.py` (`button(..., framed=...)`, Master gave me that file for this).

Waiting on others:
- The selector page (location.replace + announce, the selector session's) and the walks' new back button reach visitors only with an R2 publish:
  Jano's yes to Master. Until then test.ziegermill.sk shows the old behaviour in the frame. Local copies with the patches: `public\walk\selector`,
  `a01`, `a25` (gitignored). To test locally: `.env.development.local` with `NEXT_PUBLIC_SELECTOR_URL=http://localhost:3000/walk/selector/index.html`,
  preview "web-next", then delete the file. The selector's own click was flaky in the dev run (its files failed to load from the dev server);
  loading the walk with `iframe.contentWindow.location.replace(...)` tests the same path.
- Reported to Master: frame contract (both sides tested together) and the real-Back button (tested; the selector session's `embedtest.mjs`
  back cases need updating, told them).

Jano's decisions today:
- Fonts: Google Sans only; PP Frama is off the list. No parking and no storage on the public site. The lawyer's check is dropped - never list it.
- Walks open embedded in the site's 3D page (not full window). Search Console / Bing: at the production launch.
- Privacy page's contact e-mail / web address (`info@ziegermill.sk`, `ziegermill.sk`?): he keeps it as an open audit question (M24) - don't fill in.
- Never ask for the Resend key in chat; he sets secrets on the Worker himself.

Open questions for Jano (ask only when relevant): none new. He owes: a look at the "Novinky" tab; the yes for the R2 publish (to Master).

Test data left in the database: leads `test-claude@example.com` (unsubscribed in a test) and `delivered@resend.dev` (Resend's test inbox).
