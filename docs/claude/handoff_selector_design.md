# Hand-over: the designers' look inside the 3D view (selector and walkthrough)

Written 2 Dec 2026 by the website session, for the Master Session to pass on (the selector to the "3D selector and
Exterior" session, the walkthrough's interface to the walks-engine session). Jano, 2 Dec: the website builds the page
around the 3D; the Studio keeps publishing the 3D models and the 3D selector as so far.

## What the website does now

- `/cennik/3d` (`app/cennik/3d/page.tsx`) is the designers' "ponuka byvania - 3D" page: site header, "PONUKA BÝVANIA",
  the "3D zobrazenie | Tabuľka" switch, footer - and the selector in an `<iframe>` in the design's box
  (desktop 1391 x 1027 px, capped to the window's height; mobile full width x 627 px).
- The frame's address: `https://3d.ziegermill.sk/walk/selector/index.html?lang=<sk|en|de>&embed=1`, plus
  `&unit=<id>` (A01-A34, B01-B03, the price list's ids) when the visitor pressed "3D" on a unit in the table.
- The unit's own page is `/cennik/<id>` on the website (e.g. `https://test.ziegermill.sk/cennik/A25`).

## What is asked of the selector (in the order that matters)

1. `embed=1`: no own logo and no "Späť na web" button (the website's header is above the frame); the canvas must fill
   the frame at any size (on 2 Dec, while loading in a 1376 x 1027 frame, the picture covered only the top-left part).
2. `unit=<id>`: open with that unit selected and its card shown.
3. The designers' look for what is inside the view (pictures below): hover label, selected unit, unit card, compass.
4. The card's "Detail jednotky" / "Detail bytu" button -> the website's `/cennik/<id>`, opened in the top window
   (`target="_top"`), with `?lang=`.

## Pictures (1:1 PNG exports, in this repo)

| Picture | Shows |
|---|---|
| `design/figma/export/ponuka byvania - 3D.png` | desktop, nothing selected: the building in colour on a pale city, the round compass bottom left |
| `design/figma/export/ponuka byvania - 3D - po kliku.png` | desktop, hover label + selected unit (orange box) + the unit card at the right |
| `design/figma/export/Varianty karta.png` | the unit card's states: desktop (top row) and mobile (bottom row), free / reserved / sold |
| `design/figma/export/Mobile - ponuka byvania - 3D-1.png` | mobile, nothing selected |
| `design/figma/export/Mobile - ponuka byvania - 3D.png` | mobile, a unit selected: the card is a sheet over the lower part of the view |
| `design/figma/export/výber bytu - 3D walking.png` | walkthrough, desktop |
| `design/figma/export/Mobile - ponuka byvania - 3D detail.png` | walkthrough, mobile |
| `design/figma/components/*.png, *.svg` | the designers' components (buttons, status badge, logo ...) |

Layer names and boxes of every screen: `design/figma/dev-obrazovky-metadata.xml` (frames 3424:5465, 3424:5475,
4901:7120, 4901:7165, 4901:7177, 3424:5674, 4905:10188). Figma itself can't be read for now (free plan's limit), so
sizes not listed here are measured on the pictures.

## The design in words

Colours: orange `#ffa62b`, brown `#554840`, beige `#d6d9c7`, blue `#3091b2`; status: free `#34873b`, reserved `#a76100`
on `#feedd5`, sold brown at 10 %. Font: Google Sans (regular / medium / bold).

- **View**: the city around is pale (washed out, almost white), only Ziegermill is in full colour.
- **Hover label** (desktop): brown box at the cursor: "Ateliér 23" bold white + "5 podlažie" regular, under it the status badge.
- **Selected unit**: a translucent orange box over the unit.
- **Unit card, desktop** (about 328 px wide, brown, at the view's right edge; black 52 px close square with a white cross at
  its top right corner): status badge; floor plan picture on white with a zoom mark; name bold uppercase white;
  "3. PODLAŽIE • ATELIÉR S GALÉRIOU" small uppercase; price bold orange; four rows (Plocha, Dispozícia, Orientácia,
  Exteriér: label left, value right, beige text); "PREJSŤ SA BYTOM" (orange, black text) and "DETAIL JEDNOTKY" (white
  3 px outline, white text).
- **Unit card, mobile** (a brown sheet, full width): name, floor / type, price, badge at the left, the plan at the right;
  the four rows; the two buttons ("DETAIL BYTU" there); "Zavrieť" underlined link under them.
- **Sold**: the design strikes the price through and leaves out both buttons. Jano decided on 2 Dec that sold units show
  **no price at all** on the website - do the same here.
- **Compass** ("smer", 164 px, bottom left): a pale round pad with four small arrows and a white disc with "N".
- **Walkthrough, desktop**: "← SPÄŤ NA VÝBER" top left; the logo, the unit's name and floor top right; the floor plan
  thumbnail "PÔDORYS" with a hide mark bottom left; room buttons bottom centre (brown strip; the current room orange).
- **Walkthrough, mobile**: "← SPÄŤ", logo and name top; three square buttons at the right (help, measure, light); the
  plan thumbnail at the left; an orange joystick disc bottom left; the room buttons bottom.

## Open points

- "Prejsť sa bytom": only A25, A32 and Byt 01 have a walkthrough address in the price list today.
- No unit has a floor plan picture yet (the website shows "Pôdorys pripravujeme").
