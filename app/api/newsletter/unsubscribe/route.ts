import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/app/lib/admin-auth';

// Unsubscribe from the newsletter with the personal key of the e-mail's link (leads.unsub_token). POST only, so a mail
// scanner that merely opens links can't unsubscribe anyone: the page /odhlasenie posts { t }, and mail programs' own
// "unsubscribe" button posts to ...?t= (List-Unsubscribe-Post). The contact itself stays, only the newsletter stops.
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const t = String(new URL(req.url).searchParams.get('t') || body?.t || '').trim();
  if (!/^[0-9a-f]{32}$/.test(t)) return NextResponse.json({ error: 'invalid' }, { status: 400 });
  const { data, error } = await getSupabaseAdmin().from('leads').update({ newsletter: false, newsletter_off_at: new Date().toISOString() }).eq('unsub_token', t).select('id');
  if (error) return NextResponse.json({ error: 'failed' }, { status: 500 });
  if (!data?.length) return NextResponse.json({ error: 'unknown' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
