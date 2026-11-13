import { NextRequest, NextResponse } from 'next/server';
import { agentOk, json, cors } from '@/app/lib/agents';

// The agents' page (/makler): the flats on their list, with the walk's address
export async function OPTIONS(req: NextRequest) { return cors(req, new NextResponse(null, { status: 204 })); }
export async function GET(req: NextRequest) {
  const c = await agentOk(req.headers.get('authorization'));
  if (!c) return json(req, { error: 'forbidden' }, 403);
  const flats = Object.entries(c.flats).map(([id, f]) => ({ id, ...f })).sort((a, b) => a.id.localeCompare(b.id));
  return json(req, { flats });
}
