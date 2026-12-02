# "ponuka byvania - tabulka" (desktop 1440, frame 3424:5528) - values read 2 Dec 2026

The frame is too large for one read; these parts were read: filters 3424:5595, header row 3424:5533, row "Voľný" 3424:5558,
row "Predaný" 3424:5561, view switch 3424:5618. `screenshot.png` is the whole frame at 1:1.

- Page: orange `#ffa62b`; title "PONUKA BÝVANIA" at x 25, y 122, 72 px (the site's `h2`).
- View switch (x 1094, y 119, 322 x 76): brown `#554840` box, padding 10; two buttons px 16 / py 18, Google Sans Bold 20,
  tracking -0.6, uppercase; active = white with black text, other = white text on brown. "3D zobrazenie" | "Tabuľka".
- Card: white, x 28, y 246, 1388 wide. Filters strip on top: beige `#d6d9c7`, padding 24, groups 64 apart.
  - Group label: Regular 14, line 1.1, black; 4 px under it the controls.
  - Number buttons: 42 x 42 white, 4 apart, Bold 16, tracking -0.48. "Podlažie" 1-5, "Počet izieb" 1-4.
  - "Stav": white 195 x 42, px 12, Bold 16 tracking -0.32, "Všetky", chevron-down 24 at the right.
- Table: x 60 (32 inside the card), 32 under the strip, 1324 wide, 37 px to the card's bottom.
  - Header row: 44 high, bottom border 2 px brown; Medium 14, brown at 70 %, capitalised; sort icon 12 px, 4 after the text
    (`chevron-selector-vertical.svg`). Columns, 20 apart: name 200, floor 80, area 130, exterior 100, rooms 100,
    orientation 100, price 120.
  - Row: 64 high (py 10), bottom border 1 px brown 10 %; text 16 brown; name Bold uppercase; price Bold.
    Right side, 32 apart: status badge, then buttons 8 apart: "3D" (44 high, 3 px brown border, px 16, Bold 18 tracking -0.54)
    and the arrow (brown 44 x 44, white `arrow-right.svg` 24).
  - Status badge: px 10 / py 6, 1 px border, Bold 14 line 1.2.
    Voľný: `#34873b` text and border, fill the same at 10 % on white.
    Predaný: brown text, border and fill brown at 10 %; the price struck through at 40 %; no buttons.
    Rezervovaný (not read, sampled from the screenshots): text and border `#a76100`, fill `#feedd5`.
- Footer: the shared FOOTER, 206 px under the card.
