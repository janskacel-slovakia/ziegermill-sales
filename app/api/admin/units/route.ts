import { NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser } from '@/app/lib/admin-auth';
import { unitIdsIn } from '@/app/lib/design';

// All units with the deal that holds each one (reserved or further), the design status, and (admin) the architect's
// review points that name the unit.
export async function GET() {
  const user = await requireUser();
  if (user instanceof NextResponse) return user;

  const sb = getSupabaseAdmin();
  const [units, deals, design, points] = await Promise.all([
    sb.from('units').select('*').order('sort_order', { ascending: true, nullsFirst: false }).order('id'),
    sb.from('deals').select('id, unit_id, stage, deal_customers(customers(first_name, last_name, company_name))')
      .neq('stage', 'cancelled'),
    sb.from('unit_design').select('unit_id, status, note, updated_by, updated_at'),
    user.role === 'admin'
      ? sb.from('review_points').select('n, unit, title, status, important').is('deleted_at', null).order('n')
      : Promise.resolve({ data: [] as any[] }),
  ]);
  if (units.error) return NextResponse.json({ error: units.error.message }, { status: 500 });

  const byUnit: Record<string, any[]> = {};
  for (const d of deals.data || []) (byUnit[d.unit_id] ||= []).push(d);
  const designOf = new Map((design.data || []).map(d => [d.unit_id, d]));
  const pointsOf: Record<string, any[]> = {};
  for (const p of points.data || []) for (const id of unitIdsIn(p.unit)) (pointsOf[id] ||= []).push({ n: p.n, title: p.title, status: p.status, important: p.important });
  return NextResponse.json((units.data || []).map(u => ({
    ...u, deals: byUnit[u.id] || [],
    design: designOf.get(u.id) || { status: 'unchecked', note: null },
    review: pointsOf[u.id] || [],
  })));
}
