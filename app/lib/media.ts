// A unit's floor plan and pictures, as the Studio publishes them (Jano, 4 Dec 2026: "prepare process in studio to publish
// floor plans to website, which will show on detail page ... And same with flat high quality rendered visualization").
// One manifest beside the 3D on Cloudflare R2: <base>/units.json, files at <base>/<FLAT>/<file> (the contract and its
// "as built" notes: docs/claude/website.md, 4 Dec). Read on the server, kept for 5 minutes. Anything wrong with it -
// not published yet (404), not JSON, no entry for the unit - gives nothing, and the page looks as it did without it.
//
// MEDIA_MANIFEST_URL: the manifest's full address (default https://3d.ziegermill.sk/media/units.json). For a local run
// against the Studio: http://127.0.0.1:8790/media/units.json (add ?all=1 to see the pictures not ticked yet).

export type Shape = 'detail' | 'wide' | 'square' | 'portrait' | 'free';
// mPerPx: the metres one pixel of `img` stands for (manifest "m_per_px", 5 Dec 2026); without it the page draws no scale bar
export type PlanMedia = { img: string; thumb: string; pdf: string | null; w: number; h: number; mPerPx: number | null };
export type VisualMedia = { id: string; img: string; mid: string; thumb: string; w: number; h: number; shape: Shape; room: string; cover: boolean; places: string[] };
// The site's own places (5 Dec 2026, top-level "site" of the manifest): the home page's gallery (ordered), its hero and its 3D picture.
export type SiteMedia = { gallery: VisualMedia[]; hero: VisualMedia | null; model: VisualMedia | null };
export type UnitMedia = { plan: PlanMedia | null; visuals: VisualMedia[] };

const MANIFEST = process.env.MEDIA_MANIFEST_URL || 'https://3d.ziegermill.sk/media/units.json';
const FILE = /^[A-Za-z0-9_-]+\/[A-Za-z0-9_.-]+$/; // "A01/plan_a28801c70a15_1600.webp": one folder, one file, nothing else

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const size = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.round(v) : 0);
const SHAPES: Shape[] = ['detail', 'wide', 'square', 'portrait', 'free'];

async function manifest(key: 'units' | 'site' = 'units'): Promise<Record<string, unknown> | null> {
  try {
    const r = await fetch(MANIFEST, { next: { revalidate: 300 }, signal: AbortSignal.timeout(4000) });
    if (!r.ok) return null;
    const d = (await r.json()) as Record<string, unknown> | null;
    return d && typeof d[key] === 'object' && d[key] ? (d[key] as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

const url = (v: unknown) => (FILE.test(str(v)) ? new URL(str(v), MANIFEST).toString() : '');

function visual(raw: unknown): VisualMedia | null {
  const v = raw as Record<string, unknown> | null;
  const img = v && typeof v === 'object' ? url(v.img) : '';
  if (!v || !img || !size(v.w) || !size(v.h)) return null;
  return {
    id: str(v.id), img, mid: url(v.mid) || img, thumb: url(v.thumb) || url(v.mid) || img, w: size(v.w), h: size(v.h),
    shape: SHAPES.includes(v.shape as Shape) ? (v.shape as Shape) : 'free', room: str(v.room), cover: v.cover === true,
    places: Array.isArray(v.places) ? v.places.filter((p): p is string => typeof p === 'string') : [],
  };
}
const list = (v: unknown) => (Array.isArray(v) ? v : []).map(visual).filter((v): v is VisualMedia => !!v);

// The home page's pictures; an empty answer (nothing ticked, manifest missing) keeps the site's own files.
export async function getSiteMedia(): Promise<SiteMedia> {
  const s = await manifest('site');
  return { gallery: list(s?.home_gallery), hero: list(s?.home_hero)[0] ?? null, model: list(s?.home_model)[0] ?? null };
}

export async function getUnitMedia(unitId: string): Promise<UnitMedia | null> {
  const units = await manifest();
  const u = units?.[unitId.toUpperCase()] as { plan?: Record<string, unknown>; visuals?: unknown } | undefined;
  if (!u || typeof u !== 'object') return null;
  const p = u.plan && typeof u.plan === 'object' ? u.plan : null;
  const planImg = p ? url(p.img) : '';
  const plan: PlanMedia | null = p && planImg && size(p.w) && size(p.h)
    ? { img: planImg, thumb: url(p.thumb) || planImg, pdf: url(p.pdf) || null, w: size(p.w), h: size(p.h),
      mPerPx: typeof p.m_per_px === 'number' && p.m_per_px > 0 && p.m_per_px < 1 ? p.m_per_px : null } : null;

  // Jano's order from the Studio (first = the main picture); an older manifest marks it with "cover"
  const visuals = list(u.visuals);
  visuals.sort((a, b) => Number(b.cover) - Number(a.cover));
  return plan || visuals.length ? { plan, visuals } : null;
}
