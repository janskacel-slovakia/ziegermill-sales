import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from './admin-auth';
import { REVIEW_BUCKET } from './review';

// The real estate agents' walk review (13 Nov 2026, Jano: "one more status after ready for bake: Pripravene na finalne review
// (pre realitaka). After I select this I want this to become available for our RE agents so they can walk and put their own
// notes"; "links without password is good. There are 2 people maybe they could share 1 link? So they see each other's comments").
// No new tables: everything is small JSON files in the private bucket 'review', under agents/ (server only, service-role key):
//   agents/config.json             {flats: {a01: {title, walk, since}}, links: [{hash, label, created, revoked?}]}
//   agents/notes/<flat>/<id>.json  {id, data, updated, deleted?}   a note in walks-engine's notes format (studio/notetools.js)
// The Studio (walks-engine agentsync.py, key REVIEW_SYNC_KEY) sets the flats - those with its design status agent_review - and
// issues the one shared link; the agents' page /makler#k=<token> lists the flats, the published walk (3d.ziegermill.sk, its
// webnotes.js) reads and writes the notes through /api/agent/notes with the same token. The Studio brings the notes home.
export const ROOT = 'agents';
export type Flat = { title: string; walk: string; since: string };
export type Link = { hash: string; label: string; created: string; revoked?: string };
export type Config = { flats: Record<string, Flat>; links: Link[] };
export type Note = { id: string; data: Record<string, any>; updated: string; deleted?: boolean };

export const FLAT_OK = /^[a-z0-9_-]{1,24}$/;
export const ID_OK = /^[A-Za-z0-9_-]{1,64}$/;
const sha = (s: string) => crypto.createHash('sha256').update(s).digest('hex');

const bucket = () => getSupabaseAdmin().storage.from(REVIEW_BUCKET);
async function readJson<T>(path: string): Promise<T | null> {
  const { data, error } = await bucket().download(path);
  if (error || !data) return null;
  try { return JSON.parse(await data.text()) as T; } catch { return null; }
}
async function writeJson(path: string, obj: unknown) {
  const { error } = await bucket().upload(path, new Blob([JSON.stringify(obj)], { type: 'application/json' }), { upsert: true, contentType: 'application/json' });
  if (error) throw new Error(error.message);
}

export async function getConfig(): Promise<Config> {
  const c = await readJson<Config>(`${ROOT}/config.json`);
  return { flats: c?.flats || {}, links: c?.links || [] };
}
export const putConfig = (c: Config) => writeJson(`${ROOT}/config.json`, c);

export function newToken() { return crypto.randomBytes(32).toString('hex'); }
export const tokenHash = sha;

// The agents' token (Authorization: Bearer <64 hex>) -> the config, or null
export async function agentOk(header: string | null): Promise<Config | null> {
  const got = (header || '').replace(/^Bearer\s+/i, '').trim();
  if (!/^[0-9a-f]{64}$/.test(got)) return null;
  const c = await getConfig(); const h = sha(got);
  return c.links.some(l => !l.revoked && crypto.timingSafeEqual(Buffer.from(l.hash), Buffer.from(h))) ? c : null;
}

// The published walk lives on another address (3d.ziegermill.sk): it may call these routes from there
const ORIGINS = [/^https:\/\/3d\.ziegermill\.sk$/, /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/];
export function cors(req: Request, res: NextResponse) {
  const o = req.headers.get('origin') || '';
  if (ORIGINS.some(r => r.test(o))) {
    res.headers.set('Access-Control-Allow-Origin', o);
    res.headers.set('Vary', 'Origin');
    res.headers.set('Access-Control-Allow-Methods', 'GET, PUT, PATCH, DELETE, OPTIONS');
    res.headers.set('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-Agent-Name');
    res.headers.set('Access-Control-Max-Age', '600');
  }
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
export const json = (req: Request, body: unknown, status = 200) => cors(req, NextResponse.json(body, { status }));

// One flat's notes. rev = count + newest file time, from the listing alone, so an unchanged poll downloads nothing.
export async function listRev(flat: string) {
  const { data } = await bucket().list(`${ROOT}/notes/${flat}`, { limit: 1000 });
  const files = (data || []).filter(f => f.name.endsWith('.json'));
  const rev = `${files.length}-${files.reduce((m, f) => (String(f.updated_at || '') > m ? String(f.updated_at || '') : m), '')}`;
  return { rev, names: files.map(f => f.name) };
}
export async function readNotes(flat: string, names?: string[]) {
  names = names || (await listRev(flat)).names;
  const all = await Promise.all(names.map(n => readJson<Note>(`${ROOT}/notes/${flat}/${n}`)));
  return all.filter((n): n is Note => !!n && !!n.id);
}
export const readNote = (flat: string, id: string) => readJson<Note>(`${ROOT}/notes/${flat}/${id}.json`);
export const writeNote = (flat: string, n: Note) => writeJson(`${ROOT}/notes/${flat}/${n.id}.json`, n);

// What an agent may write into a note: the walk's own fields. The Studio's fields (Jano's status, Claude's answers) stay its own.
// The thread: entries already here stay as they are; a new one from the walk is the agent's (by 'realtor', with the name
// typed in the walk); 'user' = Jano and 'claude' come only from the Studio.
const AGENT_FIELDS = ['n', 'text', 'pos', 'group', 'shot', 'cam', 'marks', 'created', 'updated', 'edited'];
const ekey = (e: any) => `${e?.at || ''}|${e?.text || ''}`;
export function cleanAgentData(d: unknown, name: string, before?: Record<string, any>) {
  const out: Record<string, any> = { ...(before || {}) };
  if (!d || typeof d !== 'object') return out;
  for (const k of AGENT_FIELDS) if (k in (d as any)) out[k] = (d as any)[k];
  if (!before) { out.author = name; out.status = 'open'; }
  if (typeof out.text === 'string') out.text = out.text.slice(0, 8000);
  if (typeof out.shot === 'string' && (!out.shot.startsWith('data:image/jpeg;base64,') || out.shot.length > 600_000)) delete out.shot;
  if (Array.isArray((d as any).thread)) {
    const had: any[] = Array.isArray(before?.thread) ? before!.thread : [], known = new Set(had.map(ekey));
    const add = (d as any).thread.filter((e: any) => e && typeof e.text === 'string' && e.text.trim() && !known.has(ekey(e)))
      .map((e: any) => ({ by: 'realtor', name, text: String(e.text).slice(0, 8000), at: String(e.at || new Date().toISOString()), ...(Array.isArray(e.marks) ? { marks: e.marks.slice(0, 30) } : {}) }));
    out.thread = had.concat(add).slice(-200);
  }
  return out;
}
export const agentName = (req: Request) => {
  let n = ''; try { n = decodeURIComponent(req.headers.get('x-agent-name') || ''); } catch {}
  return n.replace(/\s+/g, ' ').trim().slice(0, 60) || 'Maklér';
};
