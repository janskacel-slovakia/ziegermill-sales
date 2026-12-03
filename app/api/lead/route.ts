import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/app/lib/admin-auth';
import { logFormError } from '@/app/lib/form-errors';

// The website's contact form. Before 3 Dec 2026 the browser wrote straight into the table `leads`, and a visitor who
// sent the form a second time got "Niečo sa pokazilo" (the e-mail is unique there). Now a known e-mail updates its
// row: the newest name and phone, the newsletter consent once given stays, the date and the count of sends move on.
// Every failure is written to `form_errors`.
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
  const found = await sb.from('leads').select('id, phone, newsletter, sent_count').ilike('email', email.replace(/[\\%_]/g, '\\$&')).limit(1);
  const old = found.data?.[0];
  const res = found.error ? found : old
    ? await sb.from('leads').update({ name, phone: phone || old.phone, newsletter: !!old.newsletter || body?.newsletter === true, sent_count: (old.sent_count || 1) + 1, last_sent_at: new Date().toISOString(), ...extra }).eq('id', old.id)
    : await sb.from('leads').insert({ name, email, phone, newsletter: body?.newsletter === true, ...extra });
  if (res.error) {
    await logFormError(req, { form: 'lead', stage: 'server', message: `${res.error.code || ''} ${res.error.message}`.trim(), ...where });
    return NextResponse.json({ error: 'failed' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
