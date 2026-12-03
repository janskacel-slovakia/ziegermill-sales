import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser } from '@/app/lib/admin-auth';
import { newsletterMail, newsletterRecipients } from '@/app/lib/lead-mail';
import { mailConfigured, sendMail, siteUrl } from '@/app/lib/mail';

// Send the next few e-mails of a newsletter. The browser calls this until `left` is 0, so one request stays short (the
// site runs as a Cloudflare Worker) and an interrupted sending can go on later: `newsletter_sends` remembers who already
// got it, and nobody gets it twice. A failed address is not retried.
export const dynamic = 'force-dynamic';
const BATCH = 10;

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser('admin');
  if (user instanceof NextResponse) return user;
  if (!mailConfigured() && process.env.NODE_ENV === 'production') return NextResponse.json({ error: 'Posielanie e-mailov zatiaľ nie je zapnuté.' }, { status: 503 });
  const id = Number((await params).id);
  const sb = getSupabaseAdmin();
  const { data: n } = await sb.from('newsletters').select('*').eq('id', id).single();
  if (!n) return NextResponse.json({ error: 'Nenájdené' }, { status: 404 });
  const { data: done } = await sb.from('newsletter_sends').select('lead_id').eq('newsletter_id', id).limit(20000);
  const had = new Set((done || []).map((d) => d.lead_id));
  const todo = (await newsletterRecipients(n.audience)).filter((r) => !had.has(r.id));
  const site = siteUrl(req.nextUrl.origin);
  let sent = 0, failed = 0;
  for (const r of todo.slice(0, BATCH)) {
    // the row first: if two sendings ran at once, only the one that wrote it sends
    const claim = await sb.from('newsletter_sends').insert({ newsletter_id: id, lead_id: r.id, status: 'sent' });
    if (claim.error) continue;
    try { await sendMail(newsletterMail(site, n, r)); sent++; }
    catch (e) {
      failed++;
      await sb.from('newsletter_sends').update({ status: 'failed', error: String(e instanceof Error ? e.message : e).slice(0, 300) }).eq('newsletter_id', id).eq('lead_id', r.id);
    }
  }
  const left = Math.max(0, todo.length - BATCH);
  if (!left && n.status !== 'sent') await sb.from('newsletters').update({ status: 'sent', sent_at: new Date().toISOString() }).eq('id', id);
  return NextResponse.json({ sent, failed, left });
}
