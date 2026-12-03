# Ziegermill website: what is still missing (audit, 2 Dec 2026)

First run checked: the code on branch `atelier-walkthrough` (commit `be0aff8`) and the live addresses `test.ziegermill.sk`,
`ziegermill.vercel.app` and `ziegermill.sk`. Not checked: speed measured in a real browser (Lighthouse), real phones,
a screen reader, the admin CRM.

Where things stand: `ziegermill.sk` shows an "Už čoskoro" page. The new site (homepage, price table, unit page, 3D page,
privacy page) is on the two test addresses.

Update, 2 Dec afternoon: the search basics were built the same day; finished lines are struck through below.

## Still missing or incomplete (Jano's list, 2 Dec, with the audit's own points)

Content and material:

| # | What | State today | Who |
|---|---|---|---|
| M1 | Technical standard document | does not exist; its button on the unit page is switched off | Jano |
| M2 | FAQ answers | done 3 Dec: 14 questions in 5 groups, all answered | - |
| M3 | 3D walks of the flats | done 3 Dec for the links (walks open inside the site's 3D page frame, Jano 3 Dec): all 37 walks are on 3d.ziegermill.sk and every row has its "3D" button (`walkthrough_url` filled for all, Jano's yes); the walks' own quality is the Studio's | Studio |
| M4 | 3D selector | not finished; inside the site it still shows its own logo and "Späť na web", and does not open at a chosen unit (3.7) | Studio |
| M5 | Floor plans | no unit has one; the unit page says "Pôdorys pripravujeme" | architect / Jano |
| M6 | Texts of every section | done 3 Dec: the review's proposal with Jano's own edits is the live Slovak text | - |
| M7 | Direct-sale contact | a made-up person, phone and e-mail | Jano |
| M8 | Privacy text | the designers' sample; company details are in, the contact e-mail and website address are still gaps (the lawyer's check was dropped by Jano, 3 Dec) | Jano |
| M9 | Pictures | older renders as stand-ins; final ones not supplied; the share picture is a stand-in too | Jano |
| M10 | English and German | working translations, not proofread; they follow the Slovak texts, so after M6 | translator |
| M11 | Price notes | done 3 Dec: under the price list and on the unit page "prices incl. VAT, informative, not a binding offer" (`offer.priceNote`); beside the gallery, the 3D page, the price list and the unit's walk button "visualisations and 3D walkthroughs are illustrative" (`offer.visualNote`). No date of the list (not asked). The walks' own pages (Studio) carry no such note yet | - |
| M12 | Parking and storage | closed 3 Dec (Jano): show no parking and no storage on the public site | - |
| M13 | Paid font PP Frama | closed 3 Dec (Jano: the designers said the fonts should be just Google Sans) | - |

Functions and technique:

| # | What | State today |
|---|---|---|
| M14 | Leads to Raynet, with the unit named | waits for the Raynet access; leads stay in the website's own list |
| M15 | E-mails (confirmation to the visitor, alert to sales) | built 3 Dec (`app/lib/lead-mail.ts`, `/api/lead`): confirmation in the page's language, at most one a day per address; alert to `LEADS_NOTIFY_TO` or the active administrators. Live since 3 Dec: Resend, sender `info@ziegermill.sk`, Worker secret `RESEND_API_KEY` set by Jano; test form accepted |
| M16 | Visitor statistics and the cookie notice that goes with them | chosen 3 Dec: Cloudflare Web Analytics (free, no cookies, no banner), on the production address only. Token set 3 Dec (`CF_ANALYTICS_TOKEN` in `app/lib/site.ts`, commit `1b59d8d`); starts counting once on `main`; the privacy page has its paragraph "Návštevnosť webu" (section 3, three languages) since 3 Dec |
| M17 | Homepage picture weight | 7.8 MB, slow on phones (R1) |
| M18 | Sold units' prices in the public data feed and database | to close before the first sale (R3) |
| M19 | Own addresses for English and German | done 3 Dec: `/en/...` and `/de/...`, Slovak at the root; each language is rendered on the server with its own title, description, canonical address and hreflang links; sitemap lists all three. The privacy page is translated too (a translation of the draft that still waits for the lawyer). Left: `<html lang>` is set in the browser only |
| M20 | Next.js security update | done 3 Dec: Next 16.4.6, nodemailer 10, supabase-js 2.120 and the flagged sub-packages; `pnpm audit --prod` reports nothing |
| M21 | Move to Cloudflare only, real domain switched from "Už čoskoro" | Vercel set-up and spare domains still there (5.7) |
| M22 | Search Console, Bing, Google Business Profile | not set up (2.13) |
| M23 | Homepage button "Vstúpte do 3D modelu" | done 3 Dec: opens `/cennik/3d` (the 3D inside the site) |
| M24 | Contact e-mail on the privacy page | open question kept by Jano (3 Dec evening): whether to name `info@ziegermill.sk` and `ziegermill.sk`; the page still shows "[kontaktný e-mail]" and "[webová adresa]" |
| M25 | Newsletter: a sending tool with an unsubscribe link in every e-mail | built 3 Dec: admin tab "Novinky" (administrator only; test copy to oneself, sending by language, history), every e-mail with its recipient's unsubscribe link (`/odhlasenie`, also `/en`, `/de`). Mail service is live (M15). Also a "Dizajn (HTML)" mode for designed e-mails with pictures and a preview. The tab itself not yet seen signed in |
| M27 | Sales contact on the pages | for later (Jano, 3 Dec); the pages still show the placeholder "vzorovic@ziegermill.sk" |
| M28 | English and German texts | translated on 3 Dec from the approved Slovak; still to be proofread by a native speaker |
| M29 | A further unit status, e.g. "Pripravujeme" / sale not opened yet | idea (Jano, 3 Dec): best taken straight from the Studio, shown only on units not yet marked ready for sale there; today's statuses are Voľný / Rezervovaný / Predaný |
| M30 | Unit page: each unit's own picture | the second section's text is the unit's own since 3 Dec; the picture is the type's render marked "Ilustračná vizualizácia" until a still from each unit's walk is made in the Studio (`UNIT_IMAGE` in `app/_site/UnitPage.tsx`, files in `public/units/`) |
| M26 | Contracts: free choice from the standard's variants within a deadline | missing in all three drafts of 16 Nov (only paid client changes with a fee per request); the FAQ will promise it |

## Re-run, 2 Dec evening (commit `f779ba8` on `test.ziegermill.sk` and `ziegermill.vercel.app`)

Measured with Lighthouse (Google's page test) on the Cloudflare test address, six runs. Scores out of 100.

| Page | Speed | Accessibility | Good practice | Main picture or text visible after | Page weight |
|---|---|---|---|---|---|
| Homepage, phone | **77** | 96 | 100 | **6.2 s** | 7.8 MB |
| Homepage, desktop | 96 | 96 | 100 | 1.4 s | 7.8 MB |
| Price table, phone | 99 | 97 | 100 | 1.1 s | 0.4 MB |
| Price table, desktop | 100 | 97 | 100 | 0.3 s | 0.4 MB |
| Unit page, phone | 99 | 97 | 100 | 0.9 s | 1.2 MB |
| Privacy page, phone | 100 | 96 | 100 | 1.0 s | 0.4 MB |

The test's search score is 58-69 only because the test address is closed to search engines on purpose.

Confirmed working on both test addresses: own titles and descriptions, canonical address, "noindex", robots file, sitemap
(41 addresses), share picture, icon, "page not found" page, the price table and unit pages arriving with their data,
company details on the privacy page, the four internal pages closed to search engines. Leads cannot be read by the public
(the database allows only adding); only public units can be read.

New or sharper findings:

| # | Finding | Priority |
|---|---|---|
| R1 | Homepage on a phone is slow: the first picture shows after 6.2 s and the page weighs 7.8 MB, of which about 5.7 MB is avoidable picture weight. This is 5.1, now measured; it is the one thing holding the speed score down. | A |
| R2 | Pictures are sent with "do not keep" (`max-age=0`) on Cloudflare, so a returning visitor's browser asks for each picture again. Needs a caching rule for pictures and icons. | B |
| R3 | A sold unit's price is hidden on the pages, and since this re-run it no longer travels with the page data. It is still given out by `/api/units` (which the 3D selector reads) and by the database itself to anyone who asks. No unit is sold today (36 free, 1 reserved). To close: the selector's session confirms it does not need the figure, then the interface and the database stop giving it. | A before the first sale |
| R4 | Contrast, measured: white text on the blue buttons is 3.6 : 1, the grey second line in the table and the green "Voľný" badge are 3.96 : 1; the recommended minimum is 4.5 : 1. It is the designers' palette (6.1). | B |
| R5 | The lead form writes from the browser straight into the database: no check on the server, no limit on how many can be sent (3.5). Goes away when leads move to a server step for Raynet (3.1). | A with 3.1 |
| R6 | The database's own check lists 5 functions with a loose setting ("search path"), among them the admin login ones. Low risk, a short technical fix. | B |
| R7 | On a unit page the description reaches ordinary browsers a moment late (inside the page, not its head). Search engines get it in the head; no action unless a sharing tool shows it missing. | C |

Fixed during the re-run (not yet pushed): the structured data named the company as the brand, now "Ziegermill"; the "3D"
button's spoken label now starts with "3D"; sold prices are stripped from the page data (R3, first half).

Still not checked: real phones, a screen reader, the admin CRM, the real domain `ziegermill.sk` (it still shows "Už čoskoro").

Priority: **A** = needed before the site goes public, **B** = soon after, **C** = nice to have.

## 1. Content that is still a stand-in

| # | What | Where | Priority | Who |
|---|---|---|---|---|
| 1.1 | Direct-sale contact is a made-up person ("Peter Vzorovič", phone, e-mail) | footer card on every page | A | Jano |
| 1.2 | Privacy text has 14 bracketed gaps ("[názov spoločnosti]" ...) and is the designers' sample | `/ochrana-osobnych-udajov` | A | lawyer |
| 1.3 | 9 of 10 FAQ answers are missing ("Odpoveď pripravujeme.") | homepage | A | Jano |
| 1.4 | Floor plans: no unit has one; the unit page says "Pôdorys pripravujeme" | `/cennik/<unit>` | A | architect / Jano |
| 1.5 | Technical standard document does not exist; its button is switched off | unit page | A | Jano |
| 1.6 | Pictures are older renders; the designers' final ones are not supplied | homepage, unit page | B | Jano |
| 1.7 | English and German are working translations, not proofread | whole site | B | translator |
| 1.8 | 3D walks: 3 of 37 units have one (Ateliér 25, Ateliér 32, Byt 01) | price table, unit page | B | Studio |
| 1.9 | Large numerals use Google Sans; the design uses PP Frama (paid font) | homepage | C | Jano (licence) |
| 1.10 | The form's thank-you says nothing about an e-mail, because none is sent | lead form | B | see 3.2 |

## 2. Search engines (SEO)

| # | Finding | Priority |
|---|---|---|
| 2.1 | ~~Every page has the same title "Zieger Mill" and the same one-line description. Each page needs its own (homepage, offer, each unit, 3D, privacy).~~ **Done 2 Dec.** | A |
| 2.2 | ~~The brand is written "Zieger Mill" in the title, the footer and the consent text, but the identity says "Ziegermill". One spelling everywhere.~~ **Done 2 Dec in the texts; the footer's company line waits for 4.4.** | A |
| 2.3 | ~~No sitemap (`/sitemap.xml` returns 404).~~ **Done 2 Dec.** | A |
| 2.4 | ~~No picture and title for sharing (Facebook, WhatsApp, LinkedIn previews are blank).~~ **Done 2 Dec with a stand-in picture (a render + logo).** | A |
| 2.5 | ~~The test addresses are open to Google. `ziegermill.vercel.app` has no rule against indexing; `test.ziegermill.sk` has Cloudflare's default file. Both should carry "noindex", or the test copy can outrank or duplicate the real site.~~ **Done 2 Dec: only ziegermill.sk can be indexed.** | A |
| 2.6 | ~~No canonical address on any page (the same site answers on three domains).~~ **Done 2 Dec.** | A |
| 2.7 | ~~Unit pages are filled in by the browser after loading. Google sees an empty "Ateliér" page with the generic title. They should be built on the server with the unit's name, area and price in the title and text. Same for the price table.~~ **Done 2 Dec.** | A |
| 2.8 | One address serves three languages (the visitor's choice is remembered in the browser). Google can only ever index the Slovak version. Proper EN / DE need their own addresses (`/en/...`, `/de/...`) and language links between them. | B |
| 2.9 | ~~No structured data (schema.org: the project as a residential development, units as offers with price and availability, the company, FAQ). This is what produces rich results.~~ **Started 2 Dec: project and units; FAQ and company still to add.** | B |
| 2.10 | ~~Homepage's main heading is only "Ziegermill", hidden from view; the visible headings carry no location words ("byty", "ateliéry", "Petržalka", "Bratislava").~~ **Done 2 Dec (the hidden main heading now names the location).** | B |
| 2.11 | ~~62 of 70 pictures on the homepage have no description. Decorative bars are right to have none; the renders and the map should have one.~~ **Done 2 Dec for the renders; the map has none.** | B |
| 2.12 | ~~The site's icon in the browser tab is the framework's default, not the Ziegermill mark.~~ **Done 2 Dec.** | A |
| 2.13 | No Google Search Console / Bing set-up, no Google Business Profile for the sales office. | B |
| 2.14 | ~~Internal pages `/mapper`, `/makler`, `/review`, `/admin` answer publicly with no "noindex" checked here. `/mapper` is a leftover tool and can go.~~ **Done 2 Dec: all four say noindex; /mapper is still there.** | A |

## 3. Functions that are missing or half done

| # | What | Priority |
|---|---|---|
| 3.1 | Leads are saved only in the website's own list. Raynet hand-over waits for Michal Tichý's API access. A lead from a unit's page does not say which unit. | A |
| 3.2 | No e-mail goes out: not to the visitor (confirmation), not to sales (new lead alert). | A |
| 3.3 | No visitor statistics at all (no Google Analytics, Plausible or similar), so no way to see which units and pages people look at or where leads come from. | A |
| 3.4 | No cookie notice. Needed as soon as statistics or advertising pixels are added; also the site already calls two outside services (see 4.1). | A with 3.3 |
| 3.5 | No protection of the form against robots beyond a hidden field; no limit on how often it can be sent. | B |
| 3.6 | ~~No own "page not found" page (a wrong address shows the framework's plain 404; a wrong unit shows a small note).~~ **Done 2 Dec.** | B |
| 3.7 | The 3D page shows the selector with its own logo and "Späť na web" button inside the frame, and it does not open at a chosen unit. Handed over to the selector's session. | B |
| 3.8 | Homepage button "Vstúpte do 3D modelu" still leaves the site for 3d.ziegermill.sk instead of opening `/cennik/3d`. | B |
| 3.9 | Unit page: no way to step to the next / previous unit, no similar units, no print or PDF sheet of the unit. | C |
| 3.10 | No parking / storage offer on the public site (the admin has parking). | C |

## 4. Privacy, security, legal

| # | Finding | Priority |
|---|---|---|
| 4.1 | On first visit the site sends the visitor's address to `ipapi.co` to guess the language, and loads the map from Mapbox. Neither is named in the privacy text, and `ipapi.co`'s free plan has a daily limit. The browser's own language setting does the same job without an outside call. | A |
| 4.2 | Next.js 16.4.3 reports a known security vulnerability on every build and recommends upgrading. You asked not to upgrade without your word; it should be done before going public. | A |
| 4.3 | No security headers set by the site (no content-security policy, no frame rule) - checked on the test address. | B |
| 4.4 | ~~Footer company name and address.~~ **Done 2 Dec: Mlyn Matadorka s. r. o., seat, IČO and register entry (from orsr.sk) are on the privacy page; the footer keeps only the copyright line (Jano).** | A |
| 4.5 | Prices: add the usual notes (prices with VAT, the list is informative, not a binding offer; date of the list). | A |
| 4.6 | Consent wording covers "contacting about the project". If leads go to Raynet and newsletters follow, the wording and the privacy text must say so. | A |

## 5. Speed and technique

| # | Finding | Priority |
|---|---|---|
| 5.1 | **Measured 2 Dec, see R1.** Pictures are plain JPGs of 0.5-0.9 MB each, served at one size to phones and desktops (about 8 MB for the gallery). Modern formats and sizes per screen would cut this by two thirds or more. | A |
| 5.2 | The layout still loads two fonts the new design does not use (Lato, Playfair Display). | B |
| 5.3 | Unused leftovers in the project: `framer-motion`, old pictures (`selector.png`, `hero.jpg`, `feature-*.jpg`, `icon-*.png`, `map.jpg`), the framework's sample icons. | C |
| 5.4 | Whole pages are browser-rendered components. Fine for the look, but it is the cause of 2.7 and makes first load heavier than needed. | with 2.7 |
| 5.5 | Dark-mode leftovers in the base style (a dark background rule) that the design does not have. | C |
| 5.6 | No automatic tests; each change is checked by hand in the browser. | C |
| 5.7 | The same site is set up for both Vercel and Cloudflare. **Decided 2 Dec: Cloudflare.** Still to do: remove the Vercel set-up, redirect the spare domains. | A |

## 6. Accessibility

| # | Finding | Priority |
|---|---|---|
| 6.1 | **Measured 2 Dec, see R4.** White text on the orange and on the blue buttons, and the grey placeholder text in the form, are likely below the recommended contrast. To be measured; it is the designers' palette. | B |
| 6.2 | The pop-up dialogs (thank-you, menu, gallery) do not keep keyboard focus inside while open. | B |
| 6.3 | The page's language tag stays "sk" until the browser switches it; fine for Slovak, wrong for a first paint in EN / DE (goes away with 2.8). | C |
| 6.4 | Not tested with a screen reader or keyboard only from start to end. | B |

## 7. Further ideas

- **"Hlídací pes"**: let a visitor ask to be told when a unit's status or price changes, or when sales start.
- **Compare units**: tick two or three units in the table and see them side by side.
- **Mortgage calculator** on the unit page (monthly payment from price, own funds, rate, years).
- **Favourites**: a heart on a unit, kept in the browser, and a shareable list for a partner.
- **Book a viewing / call**: a calendar of free slots instead of only "leave your contact".
- **Construction diary**: dated photos and short notes; gives a reason to come back and is good for search.
- **Neighbourhood page**: the location map as a page of its own with travel times, schools, shops (search traffic for "byty Petržalka").
- **Standards and materials page** with the technical standard as readable content, not only a PDF.
- **Downloads**: one PDF sheet per unit (plan, areas, price, QR to the 3D walk) made from the price list.
- **WhatsApp / phone button** fixed on mobile.
- **Unit status in real time** from Raynet once it is connected, so the table never disagrees with sales.

## Suggested order

1. Decisions and material from you: 1.1-1.5, 4.4, 5.7 (where production runs).
2. Search basics in one go: 2.1-2.7, 2.12, 2.14 (about a day of work).
3. Leads: 3.1-3.4 once Raynet access arrives, with the privacy text (1.2, 4.1, 4.6) written to match.
4. Next.js upgrade (4.2) and pictures (5.1) before the switch from "Už čoskoro".
5. Languages with their own addresses (2.8) and structured data (2.9).
