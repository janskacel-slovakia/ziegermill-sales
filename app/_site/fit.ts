// Two switches for a trial (Jano, 5 Dec 2026: "let's try both, but make it easily reversible"). Set one to false and the
// site is as it was before.
//
// FIT_SCREEN: the home page's pictures and sections are never taller than the window (class "zm-fit" + "zm-fit-*" rules in
// globals.css), and on wide but low windows the page is enlarged less (the zoom also follows the window's height, see
// app/layout.tsx), so a whole picture or heading with its text is seen without scrolling.
export const FIT_SCREEN = true;
// GALLERY_MENU: "Galéria" in the menu, scrolling to the home page's pictures.
export const GALLERY_MENU = true;
// KEEP_SELECTOR: on computers the 3D selector stays loaded behind a flat's walk (app/_site/Offer3dPage.tsx), so "back" shows
// it at once (Jano, 5 Dec 2026). false = the selector is loaded anew each time, as before.
export const KEEP_SELECTOR = true;
