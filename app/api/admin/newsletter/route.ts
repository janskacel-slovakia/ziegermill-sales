import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser, logActivity } from '@/app/lib/admin-auth';
import { designedHtml, htmlToText, leadLang, newsletterMail, newsletterRecipients, unsubscribeUrl } from '@/app/lib/lead-mail';
import { mailConfigured, sendMail, siteUrl } from '@/app/lib/mail';

// The admin's tab "Novinky" (administrator only): the newsletters written so far, how many contacts would get one, and
// whether a mail service is set at all.
export const dynamic = 'force-dynamic';
const AUDIENCES = ['all', 'SK', 'EN', 'DE'];
const mailOn = () => mailConfigured() || process.env.NODE_ENV !== 'production'; // development prints the e-mails instead

export async function GET() {
  const user = await requireUser('admin');
  if (user instanceof NextResponse) return user;
  const sb = getSupabaseAdmin();
  const [all, list, sends, off] = await Promise.all([
    newsletterRecipients('all'),
    sb.from('newsletters').select('id, created_at, created_by, subject, body, audience, status, sent_at, html').order('id', { ascending: false }).limit(100),
    sb.from('newsletter_sends').select('newsletter_id, status').limit(20000),
    sb.from('leads').select('id', { count: 'exact', head: true }).not('newsletter_off_at', 'is', null),
  ]);
  if (list.error) return NextResponse.json({ error: list.error.message }, { status: 500 });
  const counts: Record<string, number> = { all: all.length, SK: 0, EN: 0, DE: 0 };
  for (const r of all) counts[r.lang]++;
  const tally: Record<number, { sent: number; failed: number }> = {};
  for (const s of sends.data || []) { const t = (tally[s.newsletter_id] ??= { sent: 0, failed: 0 }); if (s.status === 'sent') t.sent++; else t.failed++; }
  return NextResponse.json({
    mail: mailOn(), me: user.email || user.username, counts, unsubscribed: off.count || 0,
    list: (list.data || []).map(({ html, ...n }) => ({ ...n, designed: !!html, sent: tally[n.id]?.sent || 0, failed: tally[n.id]?.failed || 0 })),
  });
}

// { subject, body | html, audience, test, preview }: html = a designed e-mail (its text is taken from it); preview = just
// return the HTML as a recipient would get it; test = one copy to the signed-in administrator only; otherwise the newsletter is
// saved and its sending starts (the browser then calls /api/admin/newsletter/<id> until nobody is left).
export async function POST(req: NextRequest) {
  const user = await requireUser('admin');
  if (user instanceof NextResponse) return user;
  const b = await req.json().catch(() => ({}));
  const html = typeof b.html === 'string' && b.html.trim() ? b.html.trim().slice(0, 400000) : null;
  const subject = String(b.subject || '').trim().slice(0, 200), body = (html ? htmlToText(html) : String(b.body || '').trim()).slice(0, 20000);
  const audience = AUDIENCES.includes(b.audience) ? b.audience : 'all';
  const site = siteUrl(req.nextUrl.origin);
  if (b.preview) return NextResponse.json({ html: html ? designedHtml(html, leadLang(audience), unsubscribeUrl(site, leadLang(audience), '0'.repeat(32))) : '' });
  if (!subject || !(html || body)) return NextResponse.json({ error: 'Vyplňte predmet aj text.' }, { status: 400 });
  if (!mailOn()) return NextResponse.json({ error: 'Posielanie e-mailov zatiaľ nie je zapnuté.' }, { status: 503 });

  if (b.test) {
    const to = user.email || user.username;
    if (!to.includes('@')) return NextResponse.json({ error: 'Váš účet nemá e-mail (Môj účet).' }, { status: 400 });
    try {
      await sendMail(newsletterMail(site, { subject: `[skúška] ${subject}`, body, html }, { email: to, lang: leadLang(audience), unsub_token: '0'.repeat(32) }));
    } catch (e) { return NextResponse.json({ error: `Odoslanie zlyhalo: ${e instanceof Error ? e.message : e}` }, { status: 502 }); }
    return NextResponse.json({ ok: true, to });
  }

  const total = (await newsletterRecipients(audience)).length;
  if (!total) return NextResponse.json({ error: 'Nikto z kontaktov nemá súhlas s novinkami (v tomto jazyku).' }, { status: 400 });
  const { data, error } = await getSupabaseAdmin().from('newsletters').insert({ subject, body, html, audience, status: 'sending', created_by: user.username }).select('id').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await logActivity(user, { entity: 'newsletter', entity_id: String(data.id), action: 'send', note: `${subject} (${total} príjemcov)` });
  return NextResponse.json({ id: data.id, total });
}
