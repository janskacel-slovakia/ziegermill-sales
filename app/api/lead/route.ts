import { NextResponse, after } from 'next/server';
import { getSupabaseAdmin } from '@/app/lib/admin-auth';
import { logFormError } from '@/app/lib/form-errors';
import { alertMail, alertRecipients, confirmationMail, leadLang } from '@/app/lib/lead-mail';
import { mailConfigured, sendMail, siteUrl } from '@/app/lib/mail';

// The website's contact form. Before 3 Dec 2026 the browser wrote straight into the table `leads`, and a visitor who
// sent the form a second time got "Niečo sa pokazilo" (the e-mail is unique there). Now a known e-mail updates its
// row: the newest name and phone, the newsletter consent once given stays, the date and the count of sends move on.
// Every failure is written to `form_errors`.
// After the answer two e-mails go out (once a mail service is set, app/lib/mail.ts): the confirmation to the visitor - at
// most one a day per address, so the form can't be used to flood someone - and the alert to sales.
export const dynamic = 'force-dynamic';
const text = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const where = { path: body?.path, lang: body?.lang };
  const name = text(body?.name, 200), email = text(body?.email, 200).toLowerCase(), phone = text(body?.phone, 60);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    await logFormError(req, { form: 'lead', stage: 'server', message: 'invalid input', ...where });
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }
  const extra = { unit: text(body?.unit, 60) || null, lang: text(body?.lang, 5) || null };
  const sb = getSupabaseAdmin();
  const found = await sb.from('leads').select('id, phone, newsletter, sent_count, confirm_sent_at, unsub_token').ilike('email', email.replace(/[\\%_]/g, '\\$&')).limit(1);
  const old = found.data?.[0];
  const news = !!old?.newsletter || body?.newsletter === true;
  const res = found.error ? found : old
    ? await sb.from('leads').update({ name, phone: phone || old.phone, newsletter: news, ...(news && !old.newsletter ? { newsletter_off_at: null } : {}), sent_count: (old.sent_count || 1) + 1, last_sent_at: new Date().toISOString(), ...extra }).eq('id', old.id).select('id, unsub_token').single()
    : await sb.from('leads').insert({ name, email, phone, newsletter: news, ...extra }).select('id, unsub_token').single();
  if (res.error) {
    await logFormError(req, { form: 'lead', stage: 'server', message: `${res.error.code || ''} ${res.error.message}`.trim(), ...where });
    return NextResponse.json({ error: 'failed' }, { status: 500 });
  }
  const row = res.data as { id: number; unsub_token: string | null } | null;
  const site = siteUrl(new URL(req.url).origin);
  const lead = { name, email, phone: phone || old?.phone || null, unit: extra.unit, lang: leadLang(extra.lang), newsletter: news, sent_count: (old?.sent_count || 0) + 1, unsub_token: row?.unsub_token };
  const confirm = !old?.confirm_sent_at || Date.now() - new Date(old.confirm_sent_at).getTime() > 24 * 3600e3;
  if (mailConfigured() || process.env.NODE_ENV !== 'production') after(async () => {
    const fail = (what: string) => (err: unknown) => logFormError(req, { form: 'lead', stage: 'server', message: `${what}: ${err instanceof Error ? err.message : String(err)}`, ...where });
    if (confirm) await sendMail(confirmationMail(site, lead))
      .then(() => row && sb.from('leads').update({ confirm_sent_at: new Date().toISOString() }).eq('id', row.id)).catch(fail('confirmation e-mail'));
    for (const to of await alertRecipients().catch(() => [])) await sendMail(alertMail(site, to, lead)).catch(fail('alert e-mail'));
  });
  return NextResponse.json({ ok: true });
}
