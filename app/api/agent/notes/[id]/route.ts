import { NextRequest, NextResponse } from 'next/server';
import { agentOk, agentName, json, cors, readNote, writeNote, cleanAgentData, FLAT_OK, ID_OK } from '@/app/lib/agents';

// One note from the walk: PUT (a new note, or the same again), PATCH (edit, a reply), DELETE (the agent's own note).
// The agent's name comes in X-Agent-Name (typed once in the walk); with the shared link it is all the "login" there is.
export async function OPTIONS(req: NextRequest) { return cors(req, new NextResponse(null, { status: 204 })); }

async function change(req: NextRequest, id: string, how: 'PUT' | 'PATCH' | 'DELETE') {
  const c = await agentOk(req.headers.get('authorization'));
  if (!c) return json(req, { error: 'forbidden' }, 403);
  const flat = req.nextUrl.searchParams.get('flat') || '';
  if (!FLAT_OK.test(flat) || !c.flats[flat] || !ID_OK.test(id)) return json(req, { error: 'not on the list' }, 404);
  const name = agentName(req), had = await readNote(flat, id), now = new Date().toISOString();
  if (how === 'DELETE') {
    if (!had || had.deleted) return json(req, { ok: true });
    if (had.data?.author !== name) return json(req, { error: 'not yours' }, 400);
    await writeNote(flat, { ...had, deleted: true, updated: now });
    return json(req, { ok: true });
  }
  let body: unknown; try { body = await req.json(); } catch { return json(req, { error: 'bad body' }, 400); }
  const before = had && !had.deleted ? had.data : undefined;
  if (how === 'PATCH' && !before) return json(req, { error: 'no such note' }, 404);
  // edits of the text, marks or view: the author's; a reply (thread) anyone's
  const edits = Object.keys((body as object) || {}).some(k => !['thread', 'updated'].includes(k));
  if (before && edits && before.author !== name) return json(req, { error: 'not yours' }, 400);
  const data = cleanAgentData(body, name, before);
  data.updated = now;
  await writeNote(flat, { id, data, updated: now });
  return json(req, { ok: true });
}
export async function PUT(req: NextRequest, ctx: { params: Promise<{ id: string }> }) { return change(req, (await ctx.params).id, 'PUT'); }
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) { return change(req, (await ctx.params).id, 'PATCH'); }
export async function DELETE(req: NextRequest, ctx: { params: Promise<{ id: string }> }) { return change(req, (await ctx.params).id, 'DELETE'); }
