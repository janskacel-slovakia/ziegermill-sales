import { NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser } from '@/app/lib/admin-auth';

// Edits of the proposed website texts (page /porovnanie, table text_proposals). Anyone may read them (the page shows
// them to every visitor of the test address); only a signed-in admin user may change them. Nothing here touches
// the live texts in app/_site/content.ts.
export const dynamic = 'force-dynamic';
const NO_STORE = { 'Cache-Control': 'no-store' };

export async function GET() {
  const { data, error } = await getSupabaseAdmin().from('text_proposals').select('key, value');
  if (error) return NextResponse.json({ error: error.message }, { status: 500, headers: NO_STORE });
  return NextResponse.json(Object.fromEntries((data || []).map((r) => [r.key, r.value])), { headers: NO_STORE });
}

// { key, value }: a string saves the text, null removes the edit (back to the proposal).
export async function PUT(req: Request) {
  const user = await requireUser();
  if (user instanceof NextResponse) return user;
  const body = await req.json().catch(() => null);
  const key = typeof body?.key === 'string' ? body.key : '';
  if (!/^[a-zA-Z0-9_.]{1,120}$/.test(key)) return NextResponse.json({ error: 'key' }, { status: 400 });
  const sb = getSupabaseAdmin();
  if (body.value === null) {
    const { error } = await sb.from('text_proposals').delete().eq('key', key);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  }
  if (typeof body.value !== 'string' || body.value.length > 4000) return NextResponse.json({ error: 'value' }, { status: 400 });
  const { error } = await sb.from('text_proposals')
    .upsert({ key, value: body.value, updated_by: user.username, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
