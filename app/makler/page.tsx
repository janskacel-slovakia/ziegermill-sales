'use client';
import { useEffect, useState } from 'react';

// The agents' page (13 Nov 2026, Jano: the flats "available for our RE agents so they can walk and put their own notes";
// one shared link, no password). /makler#k=<token>: the token stays in this browser (localStorage) and leaves the address bar.
// It lists the flats the Studio has put on review (design status "Pripravené na finálne review") and opens each one's
// published walk with the token in the fragment (#ak=), where the walk's notes tools turn on (walks-engine studio/webnotes.js).
type Flat = { id: string; title: string; walk: string; since: string };
const KEY = 'zm.agent.k';

export default function AgentPage() {
  const [tok, setTok] = useState<string | null>(null);
  const [flats, setFlats] = useState<Flat[] | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    const m = location.hash.match(/k=([0-9a-f]{64})/);
    let k = m ? m[1] : null;
    try { if (k) localStorage.setItem(KEY, k); else k = localStorage.getItem(KEY); } catch {}
    if (m) history.replaceState(null, '', location.pathname);
    if (!k) { setErr('Otvorte stránku cez odkaz, ktorý ste dostali.'); return; }
    setTok(k);
    fetch('/api/agent/flats', { headers: { Authorization: `Bearer ${k}` }, cache: 'no-store' })
      .then(async r => { if (r.status === 403) throw new Error('Tento odkaz už neplatí. Požiadajte o nový.'); if (!r.ok) throw new Error('Zoznam sa nenačítal. Skúste to znova.'); return r.json(); })
      .then(d => setFlats(d.flats || []))
      .catch(e => setErr(e.message));
  }, []);

  const open = (f: Flat) => {
    const u = new URL(f.walk); u.searchParams.set('lang', 'sk');
    return `${u.toString()}#ak=${tok}&api=${encodeURIComponent(location.origin)}`;
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">3D prehliadky na review</h1>
      <p className="mt-2 text-sm text-zm-muted">
        Prejdite si jednotku v 3D a pridajte poznámky: tlačidlo <b>Pridať poznámku</b>, potom kliknite na miesto, ktorého sa týka, a napíšte, čo
        by ste zmenili. Poznámky vidíte vy aj kolegovia a dostanú sa priamo k nám.
      </p>
      {err && <p className="mt-6 p-3 rounded bg-white border text-sm">{err}</p>}
      {!err && !flats && <p className="mt-6 text-sm text-zm-muted">Načítavam…</p>}
      {flats && !flats.length && <p className="mt-6 p-3 rounded bg-white border text-sm">Momentálne nie je na review žiadna jednotka.</p>}
      {flats && !!flats.length && (
        <ul className="mt-6 grid gap-2">
          {flats.map(f => (
            <li key={f.id} className="flex items-center gap-3 p-3 rounded bg-white border">
              <div className="grow">
                <div className="font-bold">{f.title}</div>
                <div className="text-xs text-zm-muted">na review od {new Date(f.since).toLocaleDateString('sk-SK')}</div>
              </div>
              <a href={open(f)} target="_blank" rel="noopener" className="px-3 py-2 rounded bg-zm-orange text-white text-sm font-bold">Otvoriť 3D</a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
