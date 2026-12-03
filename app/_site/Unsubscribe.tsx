'use client';

import React, { useState } from 'react';
import { googleSans } from './font';
import Header from './Header';
import type { Lang } from './content';
import { UNSUBSCRIBE } from './unsubscribe-text';

// "/odhlasenie?t=<key>": the page behind the newsletter's unsubscribe link (3 Dec 2026). The key is the recipient's own
// (leads.unsub_token); the button posts it to /api/newsletter/unsubscribe. Only the newsletter stops, the contact stays.
const HOME: Record<Lang, string> = { SK: '/', EN: '/en', DE: '/de' };

export default function Unsubscribe({ lang, token }: { lang: Lang; token: string }) {
  const t = UNSUBSCRIBE[lang];
  const key = token;
  const [state, setState] = useState<'ask' | 'working' | 'done' | 'bad' | 'failed'>(/^[0-9a-f]{32}$/.test(token) ? 'ask' : 'bad');

  const go = async () => {
    setState('working');
    try {
      const r = await fetch('/api/newsletter/unsubscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t: key }) });
      setState(r.ok ? 'done' : r.status === 404 || r.status === 400 ? 'bad' : 'failed');
    } catch { setState('failed'); }
  };

  return (
    <div className={`${googleSans.className} zm-page min-h-screen bg-zm-orange text-black antialiased`}>
      <Header />
      <main className="mx-auto max-w-[1440px] px-5 pb-20 pt-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:px-6 lg:pt-[52px]">
        <h1 className="text-[44px] font-bold leading-none tracking-[-1.32px] lg:max-w-[565px] lg:text-[72px] lg:tracking-[-2.16px]">{t.title}</h1>
        <div className="mt-10 flex flex-col items-start gap-6 bg-white px-6 py-10 text-[18px] leading-[1.35] text-zm-dark lg:mt-0 lg:p-[52px]" aria-live="polite">
          {(state === 'ask' || state === 'working' || state === 'failed') && (
            <>
              <p>{t.text}</p>
              {state === 'failed' && <p className="font-bold text-zm-red">{t.failed}</p>}
              <button type="button" onClick={go} disabled={state === 'working'} className="bg-zm-dark px-8 py-4 text-[18px] font-bold uppercase text-white transition-colors hover:bg-black disabled:opacity-60">
                {state === 'working' ? t.working : t.button}
              </button>
            </>
          )}
          {state === 'done' && <p className="font-bold">{t.done}</p>}
          {state === 'bad' && <p>{t.bad}</p>}
          {(state === 'done' || state === 'bad') && <a href={HOME[lang]} className="font-bold underline">{t.home}</a>}
        </div>
      </main>
    </div>
  );
}
