import type { Content, Lang } from './content';
import { pathFor } from './paths';

// The price list's types, links and formatting. No browser code here: the server pages use it too.

// the 3D selector and walkthroughs live on Cloudflare R2 (flats/r2publish.py), not in this deployment
export const SELECTOR_URL = process.env.NEXT_PUBLIC_SELECTOR_URL || 'https://3d.ziegermill.sk/walk/selector/index.html';

// Sold units keep their row; the design strikes their price through. false = no price at all for a sold unit (Jano, 2 Dec 2026).
export const SHOW_SOLD_PRICE = false;

export type UnitStatus = 'available' | 'reserved' | 'sold';
export type Unit = {
  id: string; name: string; unit_type: string; floor_number: number; rooms: string | null;
  interior_area: number | null; exterior_area: number | null; exterior_type: string | null; orientation: string | null;
  price: number | null; price_per_m2: number | null; status: UnitStatus;
  walkthrough_url?: string | null; floor_plan_pdf_url?: string | null;
  // The unit's detail page and 3D walkthrough are shown (Jano, 4 Dec 2026: only for the flats switched on - admin,
  // Jednotky; later the Studio's Publish). Off: the unit stays in the price list with "Pripravujeme".
  detail_enabled?: boolean;
};

export const hasDetail = (u: Unit) => u.detail_enabled === true;

const LOCALE: Record<Lang, string> = { SK: 'sk-SK', EN: 'en-GB', DE: 'de-DE' };

// "2-izb." -> 2
export function roomsOf(u: Unit): number | null {
  const n = parseInt(u.rooms || '', 10);
  return Number.isFinite(n) ? n : null;
}

export function unitName(u: Unit, lang: Lang, t: Content) {
  const m = /^[A-Z](\d+)$/.exec(u.id);
  const kind = u.unit_type === 'flat' ? t.offer.kind.flat : u.unit_type === 'atelier' ? t.offer.kind.atelier : null;
  return lang === 'SK' || !m || !kind ? u.name : `${kind} ${m[1]}`;
}

export function area(v: number | null, lang: Lang) {
  return v && v > 0 ? `${v.toLocaleString(LOCALE[lang], { maximumFractionDigits: 2 })} m²` : '-';
}

export function price(v: number | null, lang: Lang) {
  return v && v > 0 ? `${Math.round(v).toLocaleString(LOCALE[lang])} €` : '-';
}

// "JV" -> "SE" / "SO"
export function orientation(u: Unit, t: Content) {
  const c = t.offer.compass as Record<string, string>;
  return u.orientation ? u.orientation.split('').map((ch) => c[ch] ?? ch).join('') : '-';
}

export function selectorUrl(lang: Lang, unitId?: string) {
  return `${SELECTOR_URL}?lang=${lang.toLowerCase()}${unitId ? `&unit=${encodeURIComponent(unitId)}` : ''}`;
}

// A unit's walkthrough ("/walk/a25/index.html", beside the selector on 3d.ziegermill.sk) opens inside the site, in the
// same frame as the selector (Jano, 3 Dec 2026: "this doesn't look bad at all ... we can do this frame"), on the unit's
// own address "/cennik/A25/3d" with its own title: walkUrl = that address, walkName = the walk's folder ("a25"),
// walkFrameUrl = what the page puts into its frame.
export const walkName = (u: Unit) => /^\/walk\/([a-z0-9_-]+)\/index\.html$/i.exec(u.walkthrough_url || '')?.[1] ?? null;
export function walkUrl(u: Unit, lang: Lang) {
  return walkName(u) ? pathFor(lang, `${detailUrl(u.id)}/3d`) : null;
}
export function walkFrameUrl(name: string, lang: Lang) {
  return /^[a-z0-9_-]+$/i.test(name) ? new URL(`/walk/${name}/index.html?lang=${lang.toLowerCase()}&embed=1`, SELECTOR_URL).toString() : null;
}

// "JZ" -> "juhozápad"
export function orientationLong(u: Unit, t: Content) {
  return u.orientation ? t.offer.compassFull[u.orientation] ?? orientation(u, t) : '-';
}

// "3-izb." -> "3-izbový"
export function layoutOf(u: Unit, t: Content) {
  const n = roomsOf(u);
  return n ? t.offer.roomsLong.replace('{n}', String(n)) : u.rooms || '-';
}

export const detailUrl = (unitId: string) => `/cennik/${encodeURIComponent(unitId)}`;
