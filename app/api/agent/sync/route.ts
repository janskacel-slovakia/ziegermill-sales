import { NextRequest, NextResponse } from 'next/server';
import { syncKeyOk } from '@/app/lib/review';
import { getConfig, putConfig, readNotes, readNote, writeNote, newToken, tokenHash, FLAT_OK, ID_OK, Flat } from '@/app/lib/agents';

// The Studio's side (walks-engine agentsync.py, Authorization: Bearer REVIEW_SYNC_KEY).
//   GET  -> {flats, links: [{label, created, revoked}], notes: {flat: [{id, data, updated, deleted}]}}  (every listed flat's notes, deleted too)
//   POST {flats?: {a01: {title, walk}}  the whole list (a flat left out leaves it; its notes stay),
//         notes?: [{flat, id, status?, thread?: [entries by 'user' | 'claude']}]  Jano's status and answers into the agents' notes,
//         link?: {label}  -> a new shared link token (given once; the older ones are revoked), revoke?: true}
//       -> {ok, token?}
const bad = () => NextResponse.json({ error: 'forbidden' }, { status: 403 });

export async function GET(req: NextRequest) {
  if (!syncKeyOk(req.headers.get('authorization'))) return bad();
  const c = await getConfig(); const notes: Record<string, unknown[]> = {};
  for (const f of Object.keys(c.flats)) notes[f] = await readNotes(f);
  return NextResponse.json({ flats: c.flats, links: c.links.map(({ hash, ...l }) => l), notes }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  if (!syncKeyOk(req.headers.get('authorization'))) return bad();
  let b: any; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad body' }, { status: 400 }); }
  const c = await getConfig(); const now = new Date().toISOString(); let token: string | undefined; let dirty = false;
  if (b.flats && typeof b.flats === 'object') {
    const next: Record<string, Flat> = {};
    for (const [id, f] of Object.entries<any>(b.flats)) {
      if (!FLAT_OK.test(id) || !/^https:\/\/3d\.ziegermill\.sk\//.test(String(f?.walk || ''))) continue;
      next[id] = { title: String(f.title || id.toUpperCase()).slice(0, 80), walk: String(f.walk), since: c.flats[id]?.since || now };
    }
    c.flats = next; dirty = true;
  }
  if (b.revoke || b.link) { c.links = c.links.map(l => (l.revoked ? l : { ...l, revoked: now })); dirty = true; }
  if (b.link) { token = newToken(); c.links.push({ hash: tokenHash(token), label: String(b.link.label || 'Makléri').slice(0, 60), created: now }); }
  if (dirty) await putConfig(c);
  for (const n of Array.isArray(b.notes) ? b.notes : []) {
    if (!FLAT_OK.test(n?.flat || '') || !ID_OK.test(n?.id || '')) continue;
    const had = await readNote(n.flat, n.id); if (!had || had.deleted) continue;
    const d: Record<string, any> = { ...had.data }; let ch = false;
    if (['open', 'done'].includes(n.status) && d.status !== n.status) { d.status = n.status; ch = true; }
    if (Array.isArray(n.thread)) {
      const t: any[] = Array.isArray(d.thread) ? d.thread.slice() : [];
      const known = new Set(t.map(e => `${e.by}|${e.at}|${e.text}`));
      for (const e of n.thread) if (e && ['user', 'claude'].includes(e.by) && typeof e.text === 'string' && !known.has(`${e.by}|${e.at}|${e.text}`)) {
        t.push({ by: e.by, text: e.text.slice(0, 8000), at: String(e.at || now) }); ch = true;
      }
      t.sort((x, y) => String(x.at || '').localeCompare(String(y.at || ''))); d.thread = t;
    }
    if (ch) { d.updated = now; await writeNote(n.flat, { ...had, data: d, updated: now }); }
  }
  return NextResponse.json({ ok: true, ...(token ? { token } : {}) });
}
