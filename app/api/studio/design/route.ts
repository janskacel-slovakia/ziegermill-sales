import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/app/lib/admin-auth';
import { syncKeyOk } from '@/app/lib/review';
import { DESIGN_STATUSES, DESIGN_LABELS } from '@/app/lib/design';

// The Studio's side of the units' design status (7 Nov 2026, Jano: "it should also be in studio"). Same key as the review
// sync (REVIEW_SYNC_KEY, Bearer). GET: every unit's status + the labels; POST {unit, status?, note?, by?}: set one.
// The admin's Jednotky tab and the Studio edit the same rows (public.unit_design).
export async function GET(req: NextRequest) {
  if (!syncKeyOk(req.headers.get('authorization'))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const sb = getSupabaseAdmin();
  const [units, design] = await Promise.all([
    sb.from('units').select('id, name, floor_number, status').eq('is_public', true).order('sort_order', { ascending: true, nullsFirst: false }).order('id'),
    sb.from('unit_design').select('unit_id, status, note, updated_by, updated_at'),
  ]);
  if (units.error || design.error) return NextResponse.json({ error: (units.error || design.error)!.message }, { status: 500 });
  const of = new Map((design.data || []).map(d => [d.unit_id, d]));
  return NextResponse.json({
    statuses: DESIGN_STATUSES.map(s => ({ key: s, ...DESIGN_LABELS[s] })),
    units: (units.data || []).map(u => {
      const d = of.get(u.id);
      return { unit: u.id, flat: u.id.replace(/^B/, 'byt').toLowerCase(), name: u.name, floor: u.floor_number, sales_status: u.status,
        status: d?.status || 'unchecked', note: d?.note || null, updated_by: d?.updated_by || null, updated_at: d?.updated_at || null };
    }),
  });
}

export async function POST(req: NextRequest) {
  if (!syncKeyOk(req.headers.get('authorization'))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const body = await req.json().catch(() => ({}));
  const unit = String(body.unit || body.flat || '').toUpperCase().replace(/^BYT/, 'B');
  if (!/^[AB]\d{2}$/.test(unit)) return NextResponse.json({ error: 'unit' }, { status: 400 });
  const row: Record<string, unknown> = { unit_id: unit, updated_by: String(body.by || 'studio').slice(0, 60), updated_at: new Date().toISOString() };
  if ('status' in body) {
    if (!DESIGN_STATUSES.includes(body.status)) return NextResponse.json({ error: 'status' }, { status: 400 });
    row.status = body.status;
  }
  if ('note' in body) row.note = body.note ? String(body.note).slice(0, 2000) : null;
  const sb = getSupabaseAdmin();
  const { data: exists } = await sb.from('units').select('id').eq('id', unit).maybeSingle();
  if (!exists) return NextResponse.json({ error: 'no such unit' }, { status: 404 });
  const { data, error } = await sb.from('unit_design').upsert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await sb.from('activity_log').insert({ actor: `studio:${row.updated_by}`, entity: 'unit', entity_id: unit, action: 'update', field: 'design_status', new_value: String(row.status ?? row.note ?? '') }).then(() => {}, () => {});
  return NextResponse.json(data);
}
