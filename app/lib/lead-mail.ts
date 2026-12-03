import { company } from '@/app/_site/content';
import { PREFIX, toLang } from '@/app/_site/paths';
import type { Lang } from '@/app/_site/content';
import { getSupabaseAdmin } from './admin-auth';
import { sendMail, type Mail } from './mail';

// E-mails around the website's contacts (Jano, 3 Dec 2026):
//   - the confirmation to a visitor who sent the form (in the page's language, at most one a day per address),
//   - the alert to sales (LEADS_NOTIFY_TO, a comma list; without it every active administrator),
//   - the newsletter written in the admin (tab "Novinky"), each with its recipient's own unsubscribe link.
// They go out through sendMail (app/lib/mail.ts), so nothing is sent until a mail service is set there.

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const leadLang = (v: unknown): Lang => toLang(typeof v === 'string' ? v : null) ?? 'SK';

// Plain text -> the e-mail's HTML body: blank lines part paragraphs, addresses become links.
function paragraphs(text: string) {
  return text.trim().split(/\n\s*\n/).map((p) => {
    const html = esc(p.trim()).replace(/\n/g, '<br>').replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => `<a href="${u}" style="color:#04318c">${u}</a>`);
    return `<p style="margin:0 0 16px">${html}</p>`;
  }).join('');
}

// The brand's frame around a message: dark head with the name, white body, small print under it.
function frame(body: string, small: string) {
  return `<!doctype html><html><body style="margin:0;background:#d6d9c7;font-family:Arial,Helvetica,sans-serif;color:#544740">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#d6d9c7"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%">
<tr><td style="background:#544740;padding:20px 28px;border-bottom:6px solid #ffa62b;color:#ffffff;font-size:22px;font-weight:bold;letter-spacing:1px">ZIEGERMILL</td></tr>
<tr><td style="background:#ffffff;padding:28px;font-size:16px;line-height:1.5">${body}</td></tr>
<tr><td style="padding:16px 28px;font-size:12px;line-height:1.5;color:#544740">${small}</td></tr>
</table></td></tr></table></body></html>`;
}

const SENDER = `${company.name}, ${company.address}`;

// --- the form's confirmation to the visitor ---
const CONFIRM: Record<Lang, { subject: string; hello: string; got: string; gotUnit: string; offer: string; news: string; bye: string; why: string }> = {
  SK: {
    subject: 'Ďakujeme za váš záujem o Ziegermill',
    hello: 'Dobrý deň {name},',
    got: 'ďakujeme, že ste sa nám ozvali. Váš kontakt sme prijali a čoskoro sa vám ozveme.',
    gotUnit: 'ďakujeme, že ste sa nám ozvali. Váš záujem o {unit} sme prijali a čoskoro sa vám ozveme.',
    offer: 'Aktuálnu ponuku aj 3D prehliadky nájdete tu:',
    news: 'Prihlásili ste sa aj na odber noviniek. Odhlásiť sa môžete kedykoľvek:',
    bye: 'S pozdravom\ntím Ziegermill',
    why: 'Tento e-mail ste dostali, lebo ste na stránke Ziegermill odoslali kontaktný formulár. Ak ste to neboli vy, stačí ho ignorovať.',
  },
  EN: {
    subject: 'Thank you for your interest in Ziegermill',
    hello: 'Hello {name},',
    got: 'thank you for getting in touch. We have received your details and will contact you soon.',
    gotUnit: 'thank you for getting in touch. We have received your interest in {unit} and will contact you soon.',
    offer: 'You will find the current offer and the 3D walkthroughs here:',
    news: 'You have also signed up for our news. You can unsubscribe at any time:',
    bye: 'Kind regards\nthe Ziegermill team',
    why: 'You are receiving this e-mail because the contact form on the Ziegermill website was sent with your address. If that was not you, simply ignore it.',
  },
  DE: {
    subject: 'Vielen Dank für Ihr Interesse an Ziegermill',
    hello: 'Guten Tag {name},',
    got: 'vielen Dank für Ihre Nachricht. Wir haben Ihre Kontaktdaten erhalten und melden uns in Kürze bei Ihnen.',
    gotUnit: 'vielen Dank für Ihre Nachricht. Wir haben Ihr Interesse an {unit} erhalten und melden uns in Kürze bei Ihnen.',
    offer: 'Das aktuelle Angebot und die 3D-Rundgänge finden Sie hier:',
    news: 'Sie haben sich auch für unsere Neuigkeiten angemeldet. Abmelden können Sie sich jederzeit:',
    bye: 'Mit freundlichen Grüßen\nIhr Ziegermill-Team',
    why: 'Sie erhalten diese E-Mail, weil das Kontaktformular auf der Ziegermill-Website mit Ihrer Adresse gesendet wurde. Falls Sie das nicht waren, ignorieren Sie sie einfach.',
  },
};

export const unsubscribeUrl = (site: string, lang: Lang, token: string) => `${site}${PREFIX[lang]}/odhlasenie?t=${token}`;

export function confirmationMail(site: string, l: { name: string; email: string; unit: string | null; lang: Lang; newsletter: boolean; unsub_token?: string | null }): Mail {
  const t = CONFIRM[l.lang];
  const parts = [
    t.hello.replace('{name}', l.name),
    l.unit ? t.gotUnit.replace('{unit}', l.unit) : t.got,
    `${t.offer}\n${site}${PREFIX[l.lang]}/cennik`,
    ...(l.newsletter && l.unsub_token ? [`${t.news}\n${unsubscribeUrl(site, l.lang, l.unsub_token)}`] : []),
    t.bye,
  ];
  const text = parts.join('\n\n');
  return { to: l.email, subject: t.subject, text: `${text}\n\n--\n${t.why}\n${SENDER}`, html: frame(paragraphs(text), `${esc(t.why)}<br>${esc(SENDER)}`) };
}

// --- the alert to sales ---
export async function alertRecipients(): Promise<string[]> {
  const fixed = (process.env.LEADS_NOTIFY_TO || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (fixed.length) return fixed;
  // an account's e-mail, or its login name when that is the e-mail (as the password reset does)
  const { data } = await getSupabaseAdmin().from('admin_users').select('email, username').eq('role', 'admin').eq('is_active', true);
  return [...new Set((data || []).map((u) => String(u.email || u.username || '').trim()).filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)))];
}

export function alertMail(site: string, to: string, l: { name: string; email: string; phone: string | null; unit: string | null; lang: Lang; newsletter: boolean; sent_count: number }): Mail {
  const rows: [string, string][] = [
    ['Meno', l.name], ['E-mail', l.email], ['Telefón', l.phone || '-'], ['Jednotka', l.unit || '-'], ['Jazyk', l.lang],
    ['Novinky', l.newsletter ? 'áno' : 'nie'], ['Formulár poslal', `${l.sent_count}×`],
  ];
  const text = `Nový kontakt z webu Ziegermill:\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nVšetky kontakty: ${site}/admin (Klienti → Kontakty z webu)`;
  const html = frame(
    `<p style="margin:0 0 16px"><b>Nový kontakt z webu</b></p><table cellpadding="0" cellspacing="0" style="font-size:16px">${rows.map(([k, v]) => `<tr><td style="padding:2px 16px 2px 0;color:#8a7f78">${k}</td><td style="padding:2px 0"><b>${esc(v)}</b></td></tr>`).join('')}</table>
<p style="margin:20px 0 0"><a href="${site}/admin" style="color:#04318c">Otvoriť administráciu</a> (Klienti → Kontakty z webu)</p>`,
    'Odpoveď na tento e-mail pôjde priamo záujemcovi.');
  return { to, subject: `Nový kontakt z webu: ${l.name}${l.unit ? ` – ${l.unit}` : ''}`, text, html, replyTo: l.email };
}

// --- the newsletter ---
const NEWS: Record<Lang, { why: string; off: string }> = {
  SK: { why: 'Tento e-mail dostávate, lebo ste na stránke Ziegermill súhlasili s posielaním noviniek.', off: 'Odhlásiť sa z noviniek' },
  EN: { why: 'You are receiving this e-mail because you agreed to receive news on the Ziegermill website.', off: 'Unsubscribe from the news' },
  DE: { why: 'Sie erhalten diese E-Mail, weil Sie auf der Ziegermill-Website dem Empfang von Neuigkeiten zugestimmt haben.', off: 'Von den Neuigkeiten abmelden' },
};

// A designed e-mail's HTML as it goes out. "{{unsubscribe}}" (or "{{odhlasenie}}") in the design becomes the recipient's
// own unsubscribe address; a design without it gets the standard small print added at its end, so no newsletter can
// leave without the link.
const UNSUB = /\{\{\s*(?:unsubscribe|odhlasenie)\s*\}\}/gi;
export function designedHtml(html: string, lang: Lang, off: string) {
  const t = NEWS[lang];
  if (html.search(UNSUB) >= 0) return html.replace(UNSUB, off);
  const foot = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:16px 12px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#544740">${esc(t.why)} <a href="${off}" style="color:#04318c">${esc(t.off)}</a><br>${esc(SENDER)}</td></tr></table>`;
  const end = html.search(/<\/body\s*>/i);
  return end >= 0 ? html.slice(0, end) + foot + html.slice(end) : html + foot;
}

// The words of a designed e-mail, for mail programs that show no HTML (and for the admin's history).
export function htmlToText(html: string) {
  return html.replace(/<(style|script|head)[\s\S]*?<\/\1>/gi, '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|tr|h[1-6]|li|table)>/gi, '\n')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(UNSUB, '').replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function newsletterMail(site: string, n: { subject: string; body: string; html?: string | null }, l: { email: string; lang: Lang; unsub_token: string }): Mail {
  const t = NEWS[l.lang];
  const off = unsubscribeUrl(site, l.lang, l.unsub_token);
  return {
    to: l.email,
    subject: n.subject,
    text: `${n.body.trim()}\n\n--\n${t.why}\n${t.off}: ${off}\n${SENDER}`,
    html: n.html ? designedHtml(n.html, l.lang, off) : frame(paragraphs(n.body), `${esc(t.why)} <a href="${off}" style="color:#04318c">${esc(t.off)}</a><br>${esc(SENDER)}`),
    // the mail programs' own "unsubscribe" button (one click, no page)
    headers: { 'List-Unsubscribe': `<${site}/api/newsletter/unsubscribe?t=${l.unsub_token}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
}

// Who gets a newsletter: consent given, not unsubscribed, the chosen language (a contact without one counts as Slovak).
export type Recipient = { id: number; email: string; lang: Lang; unsub_token: string };
export async function newsletterRecipients(audience: string): Promise<Recipient[]> {
  const { data, error } = await getSupabaseAdmin().from('leads').select('id, email, lang, unsub_token').eq('newsletter', true).order('id').limit(5000);
  if (error) throw new Error(error.message);
  return (data || []).map((l) => ({ id: l.id, email: l.email, lang: leadLang(l.lang), unsub_token: l.unsub_token }))
    .filter((l) => audience === 'all' || l.lang === audience);
}

export { sendMail };
