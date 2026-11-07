import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser, logActivity } from '@/app/lib/admin-auth';
import { DESIGN_STATUSES } from '@/app/lib/design';

// The unit's design status (7 Nov 2026): admin only; the agent sees it in the list.
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser('admin');
  if (user instanceof NextResponse) return user;
  const { id } = await params;
  const body = await req.json();
  const sb = getSupabaseAdmin();

  const { data: before } = await sb.from('unit_design').select('*').eq('unit_id', id).maybeSingle();
  const row: Record<string, unknown> = { unit_id: id, updated_by: user.username, updated_at: new Date().toISOString() };
  if ('status' in body) {
    if (!DESIGN_STATUSES.includes(body.status)) return NextResponse.json({ error: 'Neznámy stav projektu' }, { status: 400 });
    row.status = body.status;
  }
  if ('note' in body) row.note = body.note ? String(body.note).slice(0, 2000) : null;

  const { data, error } = await sb.from('unit_design').upsert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await logActivity(user, ['status', 'note'].filter(k => k in row && String(before?.[k] ?? '') !== String(row[k] ?? ''))
    .map(k => ({ entity: 'unit', entity_id: id, action: 'update', field: `design_${k}`, old_value: before?.[k] ?? null, new_value: row[k] })));
  return NextResponse.json(data);
}
