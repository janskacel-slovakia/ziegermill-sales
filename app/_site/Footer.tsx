'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useId, useState } from 'react';
import { company, directSale } from './content';
import { useLang } from './lang';
import { PrimaryButton, Rich } from './ui';


export const PRIVACY_URL = '/ochrana-osobnych-udajov';

// Figma "overlay - success" / "overlay - error".
function Overlay({ kind, onClose }: { kind: 'success' | 'error'; onClose: () => void }) {
  const { t } = useLang();
  const ok = kind === 'success';
  const [a, b] = ok ? t.form.okTitle : t.form.errTitle;

  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5" onClick={onClose}>
      <div role="alertdialog" aria-modal="true" aria-labelledby="zm-overlay-title" onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-[700px] flex-col items-center bg-zm-blue px-6 pb-[44px] text-center text-white">
        <button type="button" onClick={onClose} aria-label={t.form.close} className="absolute right-4 top-4 size-8 lg:right-6 lg:top-6">
          <img src="/site/close-white.svg" alt="" width={32} height={32} className="size-8" />
        </button>
        <div className="flex h-[150px] w-[110px] items-end justify-center bg-zm-dark pb-[25px] lg:h-[222px] lg:w-[163px] lg:pb-[37px]">
          <img src={ok ? '/site/success-check.svg' : '/site/error-x.svg'} alt="" className="h-[52px] w-auto lg:h-[77px]" />
        </div>
        <h2 id="zm-overlay-title" className="mt-10 text-[32px] font-bold uppercase leading-none tracking-[-0.96px] lg:mt-[52px] lg:text-[52px] lg:tracking-[-1.56px]">
          {a}<br />{b}
        </h2>
        <p className="mt-6 max-w-[512px] text-[18px] leading-[1.2] lg:text-[20px]"><Rich text={ok ? t.form.okText : t.form.errText} /></p>
        <button type="button" onClick={onClose} autoFocus className="mt-8 border-4 border-white px-5 py-[18px] text-[20px] font-bold uppercase leading-none tracking-[-0.6px] hover:bg-white hover:text-zm-blue">
          {t.form.close}
        </button>
      </div>
    </div>
  );
}

// Figma "v2" (form fields): default, hover (white), active (white, brown text), filled (black text) and
// "Zabudnuté" (3 px red frame with the reason under the field).
const field =
  'w-full bg-white/20 px-3 py-4 text-[14px] font-medium leading-[1.1] text-black caret-zm-dark transition-colors placeholder:text-zm-dark/60 hover:bg-white focus:bg-white focus:text-zm-dark lg:p-4 lg:text-[18px]';
const wrong = 'outline-3 outline-zm-red';
const reason = 'mt-2 text-[12px] font-bold leading-[1.1] text-zm-red';

type FieldName = 'name' | 'email' | 'consent';

function LeadForm({ unit }: { unit?: string }) {
  const { t, href, lang } = useLang();
  const uid = useId(); // the form is in the page twice (desktop and mobile layout)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [newsletter, setNewsletter] = useState(false); // optional: news from the construction and changes in the offer
  const [honeypot, setHoneypot] = useState(''); // hidden from people; bots fill it
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [checked, setChecked] = useState<FieldName[]>([]); // fields the visitor has left, or all after a send attempt

  const reset = () => { setName(''); setEmail(''); setPhone(''); setConsent(false); setNewsletter(false); setChecked([]); };

  const problems: Record<FieldName, string | null> = {
    name: name.trim() ? null : t.form.required,
    email: !email.trim() ? t.form.required : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? null : t.form.emailInvalid,
    consent: consent ? null : t.form.required,
  };
  const shown = (f: FieldName) => (checked.includes(f) ? problems[f] : null);
  const left = (f: FieldName) => () => setChecked((c) => (c.includes(f) ? c : [...c, f]));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) { setStatus('success'); reset(); return; }
    const first = (['name', 'email', 'consent'] as FieldName[]).find((f) => problems[f]);
    if (first) {
      setChecked(['name', 'email', 'consent']);
      e.currentTarget.querySelector<HTMLElement>(`#${CSS.escape(`${uid}-${first}`)}`)?.focus();
      return;
    }
    setStatus('loading');
    // /api/lead saves the contact (a known e-mail is updated, not refused); a failure is reported to /api/form-error
    const where = { path: window.location.pathname, lang };
    let problem: string | null = null;
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name.trim(), email: email.trim(), phone: phone.trim(), newsletter, unit, ...where }) });
      if (!res.ok) problem = `HTTP ${res.status}`;
    } catch (err) {
      problem = `no answer: ${err instanceof Error ? err.message : String(err)}`;
    }
    if (problem) {
      fetch('/api/form-error', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true, body: JSON.stringify({ form: 'lead', message: problem, ...where }) }).catch(() => { /* nothing more to do */ });
      setStatus('error');
      return;
    }
    setStatus('success');
    reset();
  };

  return (
    <>
      <form onSubmit={submit} noValidate className="flex w-full flex-col gap-6 lg:gap-8">
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>
        <div className="flex flex-col gap-3 lg:gap-4">
          <div>
            <label className="sr-only" htmlFor={`${uid}-name`}>{t.form.name}</label>
            <input id={`${uid}-name`} type="text" aria-required="true" aria-invalid={!!shown('name')} aria-describedby={shown('name') ? `${uid}-name-why` : undefined}
              autoComplete="name" placeholder={t.form.name} value={name} onChange={(e) => setName(e.target.value)} onBlur={left('name')}
              className={`${field} ${shown('name') ? wrong : 'outline-none'}`} />
            {shown('name') && <p id={`${uid}-name-why`} className={reason}>{shown('name')}</p>}
          </div>
          <div>
            <label className="sr-only" htmlFor={`${uid}-email`}>{t.form.email}</label>
            <input id={`${uid}-email`} type="email" aria-required="true" aria-invalid={!!shown('email')} aria-describedby={shown('email') ? `${uid}-email-why` : undefined}
              autoComplete="email" placeholder={t.form.email} value={email} onChange={(e) => setEmail(e.target.value)} onBlur={left('email')}
              className={`${field} ${shown('email') ? wrong : 'outline-none'}`} />
            {shown('email') && <p id={`${uid}-email-why`} className={reason}>{shown('email')}</p>}
          </div>
          <div>
            <label className="sr-only" htmlFor={`${uid}-phone`}>{t.form.phone}</label>
            <input id={`${uid}-phone`} type="tel" autoComplete="tel" placeholder={t.form.phone} value={phone} onChange={(e) => setPhone(e.target.value)} className={`${field} outline-none`} />
          </div>
        </div>
        <div>
          <div className="flex items-start gap-3 lg:gap-4">
            <span className="relative size-6 shrink-0">
              <input id={`${uid}-consent`} type="checkbox" aria-required="true" aria-invalid={!!shown('consent')} aria-describedby={shown('consent') ? `${uid}-consent-why` : undefined}
                checked={consent} onChange={(e) => { setConsent(e.target.checked); left('consent')(); }}
                className={`peer absolute inset-0 size-6 cursor-pointer appearance-none bg-white checked:bg-zm-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-zm-dark ${shown('consent') ? wrong : ''}`} />
              <img src="/site/check.svg" alt="" width={24} height={24} className="pointer-events-none absolute inset-0 hidden size-6 peer-checked:block" />
            </span>
            <label htmlFor={`${uid}-consent`} className="cursor-pointer text-[14px] font-medium leading-[1.2] text-zm-dark lg:leading-[1.1]">
              {t.form.consent}{' '}
              <a href={href(PRIVACY_URL)} target="_blank" rel="noopener noreferrer" className="underline">{t.form.consentLink}</a>
            </label>
          </div>
          {shown('consent') && <p id={`${uid}-consent-why`} className={reason}>{shown('consent')}</p>}
          <div className="mt-3 flex items-start gap-3 lg:gap-4">
            <span className="relative size-6 shrink-0">
              <input id={`${uid}-newsletter`} type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)}
                className="peer absolute inset-0 size-6 cursor-pointer appearance-none bg-white checked:bg-zm-dark focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-zm-dark" />
              <img src="/site/check.svg" alt="" width={24} height={24} className="pointer-events-none absolute inset-0 hidden size-6 peer-checked:block" />
            </span>
            <label htmlFor={`${uid}-newsletter`} className="cursor-pointer text-[14px] font-medium leading-[1.2] text-zm-dark lg:leading-[1.1]">{t.form.newsletter}</label>
          </div>
        </div>
        <PrimaryButton type="submit" disabled={status === 'loading'} className="w-full px-[18px] py-5 lg:w-[300px] lg:p-6">
          {status === 'loading' ? t.form.sending : t.form.submit}
        </PrimaryButton>
      </form>
      {(status === 'success' || status === 'error') && <Overlay kind={status} onClose={() => setStatus('idle')} />}
    </>
  );
}

// Figma "máte záujem o priamy predaj?" card.
function DirectSale({ className = '', title }: { className?: string; title: [string, string] }) {
  const rows = [
    { icon: '/site/user-01.svg', text: directSale.name },
    { icon: '/site/phone-call-01.svg', text: directSale.phone },
    { icon: '/site/mail-01.svg', text: directSale.email },
  ];
  return (
    <div className={`flex flex-col gap-6 bg-zm-dark p-5 text-zm-neutral lg:gap-[104px] lg:p-8 ${className}`}>
      <h2 className="text-[18px] font-bold uppercase leading-none tracking-[-0.54px] lg:text-[32px] lg:tracking-[-0.96px]">
        {title[0]}<br />{title[1]}
      </h2>
      <ul>
        {rows.map((r) => (
          <li key={r.icon} className="flex items-center justify-between gap-4 border-b border-zm-neutral py-3 lg:py-4">
            <img src={r.icon} alt="" width={24} height={24} className="size-5 shrink-0 lg:size-6" />
            <span className="text-right text-[14px] font-medium leading-[1.1] lg:text-[16px] lg:font-normal">{r.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Figma "FOOTER" (desktop) and "footer-mobile". On a unit's page (`unit`) the form asks about that unit and the
// contact card reads "Alebo nás kontaktujte priamo". `pad`: the space above the bar motif where a page's design differs.
export default function Footer({ unit, pad }: { unit?: { name: string; floor: number }; pad?: string }) {
  const { t, href } = useLang();
  const sale = unit ? t.contact.unitTitle : t.contact.title;
  const formHead = (
    <div className="flex flex-col gap-6 text-zm-dark">
      {unit ? (
        <h2 className="text-[40px] font-bold leading-[1.1] tracking-[-1.2px] lg:text-[52px] lg:leading-none lg:tracking-[-1.56px]">
          {t.form.unitTitle.replace('{unit}', unit.name).replace('{floor}', t.form.floorIn[unit.floor] ?? `${unit.floor}.`)}
        </h2>
      ) : (
        <h2 className="text-[40px] font-bold uppercase leading-none tracking-[-1.2px] lg:text-[52px] lg:tracking-[-1.56px]">
          {t.form.title[0]}<br />{t.form.title[1]}
        </h2>
      )}
      <p className="text-[16px] leading-[1.2] lg:text-[20px]">{unit ? t.form.unitText : t.form.text}</p>
    </div>
  );

  return (
    <footer id="kontakt" className={`scroll-mt-[70px] ${pad ?? (unit ? 'pt-[72px] lg:pt-[49px]' : 'pt-16 lg:pt-[72px]')}`}>
      <div className="mx-auto max-w-[1440px] px-[10px] lg:px-6">
        {/* Desktop: the bar motif 1392 x 1343 with both cards and the large logo */}
        <div className="relative hidden h-[1343px] lg:block">
          <img src="/site/footer-pattern.svg" alt="" className="absolute inset-0 size-full" />
          <img src="/site/footer-vector.svg" alt="" className="absolute bottom-[620px] left-[3px] right-0 h-9 w-[calc(100%-3px)]" />
          <img src="/site/footer-vector.svg" alt="" className="absolute bottom-[509px] left-[3px] right-0 h-9 w-[calc(100%-3px)]" />
          <img src="/site/footer-logo.svg" alt="Ziegermill" className="absolute inset-x-0 bottom-[57px] h-[351px] w-full" />
          <DirectSale title={sale} className="absolute left-[2.87%] top-[76px] w-[32.9%]" />
          <div className="absolute left-[48.49%] top-[76px] flex h-[740px] w-[43.89%] flex-col items-start justify-between bg-zm-neutral px-[37px] py-[52px]">
            {formHead}
            <LeadForm unit={unit?.name} />
          </div>
        </div>

        {/* Mobile: one beige card holding the form and the contact */}
        <div className="relative pb-[26px] pt-[63px] lg:hidden">
          <img src="/site/footer-pattern-m.svg" alt="" className="absolute inset-0 size-full" />
          <div className="relative flex flex-col gap-8 bg-zm-neutral px-8 py-[52px]">
            {formHead}
            <LeadForm unit={unit?.name} />
            <DirectSale title={sale} />
          </div>
          <img src="/site/footer-logo-m.svg" alt="Ziegermill" className="relative mt-[60px] block w-full" />
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 pb-[52px] pt-8 text-[16px] leading-[1.2] text-black lg:flex-row lg:items-start lg:gap-0 lg:px-[26px] lg:pb-[61px]">
        <p className="order-2 lg:order-1 lg:w-[235px]">{company.copyright}</p>
        <a href={href(PRIVACY_URL)} className="order-3 text-[14px] font-bold uppercase leading-[1.1] tracking-[-0.28px] underline lg:ml-auto">{t.footer.privacy}</a>
      </div>
    </footer>
  );
}
