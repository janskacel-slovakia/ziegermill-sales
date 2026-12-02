'use client';

import { useEffect, useState } from 'react';
import type { Content, Lang } from './content';

// the 3D selector and walkthroughs live on Cloudflare R2 (flats/r2publish.py), not in this deployment
export const SELECTOR_URL = process.env.NEXT_PUBLIC_SELECTOR_URL || 'https://3d.ziegermill.sk/walk/selector/index.html';

// Sold units keep their row; the design strikes their price through. false = no price at all for a sold unit.
export const SHOW_SOLD_PRICE = false;

export type UnitStatus = 'available' | 'reserved' | 'sold';
export type Unit = {
  id: string; name: string; unit_type: string; floor_number: number; rooms: string | null;
  interior_area: number | null; exterior_area: number | null; exterior_type: string | null; orientation: string | null;
  price: number | null; price_per_m2: number | null; status: UnitStatus;
  walkthrough_url?: string | null; floor_plan_pdf_url?: string | null;
};

// The public price list (/api/units): available, reserved and sold units.
export function useUnits() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let alive = true;
    fetch('/api/units')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (!alive) return;
        if (!Array.isArray(data)) throw new Error('units: not a list');
        setUnits(data);
        setState('ready');
      })
      .catch((e) => { console.error(e); if (alive) setState('error'); });
    return () => { alive = false; };
  }, []);

  return { units, state };
}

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

// "/walk/a25/index.html" lives beside the selector on 3d.ziegermill.sk
export function walkUrl(u: Unit, lang: Lang) {
  if (!u.walkthrough_url) return null;
  try { const url = new URL(u.walkthrough_url, SELECTOR_URL); url.searchParams.set('lang', lang.toLowerCase()); return url.toString(); } catch { return null; }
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
