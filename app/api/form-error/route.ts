import { NextResponse } from 'next/server';
import { logFormError } from '@/app/lib/form-errors';

// The browser's own report that a form could not be sent (no answer from /api/lead, or an answer that was not OK).
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'body' }, { status: 400 });
  await logFormError(req, { form: typeof body.form === 'string' ? body.form : 'lead', stage: 'client', message: body.message, path: body.path, lang: body.lang });
  return NextResponse.json({ ok: true });
}
