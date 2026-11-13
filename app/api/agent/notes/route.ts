import { NextRequest, NextResponse } from 'next/server';
import { agentOk, json, cors, listRev, readNotes, FLAT_OK } from '@/app/lib/agents';

// The published walk's notes for the agents (studio/webnotes.js on 3d.ziegermill.sk): GET ?flat=&since=<rev>
// -> {rev, unchanged} | {rev, notes: [{id, data}]}; only flats the Studio has put on the agents' list (app/lib/agents.ts).
export async function OPTIONS(req: NextRequest) { return cors(req, new NextResponse(null, { status: 204 })); }

export async function GET(req: NextRequest) {
  const c = await agentOk(req.headers.get('authorization'));
  if (!c) return json(req, { error: 'forbidden' }, 403);
  const flat = req.nextUrl.searchParams.get('flat') || '';
  if (!FLAT_OK.test(flat) || !c.flats[flat]) return json(req, { error: 'not on the list' }, 404);
  const { rev, names } = await listRev(flat);
  if (req.nextUrl.searchParams.get('since') === rev) return json(req, { rev, unchanged: true });
  const notes = (await readNotes(flat, names)).filter(n => !n.deleted).map(n => ({ id: n.id, data: n.data }));
  return json(req, { rev, notes });
}
