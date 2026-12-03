import { getSupabaseAdmin } from './admin-auth';

// Failures of the website forms (table form_errors), so we can see whether they work for visitors (Jano, 3 Dec 2026).
// No personal data: what failed, where, and the browser.
const cut = (v: unknown, n: number) => (typeof v === 'string' ? v.slice(0, n) : null);

export async function logFormError(req: Request, e: { form: string; stage: 'server' | 'client'; message?: unknown; path?: unknown; lang?: unknown }) {
  try {
    await getSupabaseAdmin().from('form_errors').insert({
      form: cut(e.form, 40) || 'lead', stage: e.stage, message: cut(e.message, 500), path: cut(e.path, 200), lang: cut(e.lang, 5),
      user_agent: cut(req.headers.get('user-agent'), 300),
    });
  } catch { /* the log must never break the form */ }
}
