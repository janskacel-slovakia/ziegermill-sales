# "Mobile - ponuka byvania - tabulka" (402, frame 4901:7064) - values read 2 Dec 2026

Read: filters 4901:7074, view switch 4901:7070, "load more" button 4901:7117. NOT read (Figma's free-plan limit was reached):
the unit card, free 4901:7102 and sold 4901:7105 - its values below are measured on `screenshot.png` (1:1).
Frame y includes the 62 px phone status bar.

- Title: 40 px, 32 under the header; 32 under it the view switch: brown, padding 10, two equal buttons, padding 16, Bold 16.
- Filters: beige, padding 20, parts 16 apart. Floor and rooms side by side (equal halves, 16 apart), label Regular 12,
  8 under it the buttons: 40 x 40, 4 apart, wrapping, Bold 14 tracking -0.42. Then "Stav" and "Zoradiť podľa": white
  42 high, px 12, Bold 14 tracking -0.28, chevron-down 24.
- Cards: 32 under the filters, 16 apart, white, 362 x 228 (sold: 204), padding 16.
  - Name Bold 18 black (not uppercase); badge at the right with a 2 px border.
  - Facts in 3 columns: label 12 (black about 70 %), 6 under it the value 14 black; rows 12 apart.
    Row 1: Podlažie, Počet izieb, Orientácia. Row 2: Celková plocha, Exteriér.
  - Bottom row: price Bold 16; "3D" (62 x 44, 3 px brown border) and "DETAIL ->" (125 x 44 brown, white Bold 16), 8 apart.
    Sold: the price struck through and grey, no buttons.
- 15 cards, then 32 under them "Načítať ďalších 22": brown 64 high, px 18, Bold 18 tracking -0.36, `arrow-down.svg` at the right.
- 92 px from the button to the footer's bar motif.

Checked on 2 Dec against the exported component (design/figma/components/BUNKA BYTU - Mobile.svg): card 362 x 227, padding 16;
head row 33; 16 under it the facts (cells 102 x 37, 12 apart both ways); 16 under them the bottom row (44). Badge border 2 px;
reserved fill is #FAA52E at 20 %.
