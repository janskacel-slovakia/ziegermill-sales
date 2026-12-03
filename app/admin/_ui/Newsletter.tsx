'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { api, dateTime, Card, Th, Field, inputCls, btnPrimary, btnGrey, ErrorLine, Spinner } from './shared';

// Tab "Novinky" (administrator only, 3 Dec 2026): write a newsletter, send yourself a test copy, send it to the website's
// contacts who ticked "Chcem e-mailom dostávať novinky". Every e-mail ends with its recipient's own unsubscribe link.
// The server sends ten at a time (/api/admin/newsletter/<id>), so this page keeps calling it until nobody is left.
type Item = { id: number; created_at: string; created_by: string; subject: string; body: string; audience: string; status: string; sent_at: string | null; sent: number; failed: number };
type Data = { mail: boolean; me: string; counts: Record<string, number>; unsubscribed: number; list: Item[] };
const AUD: [string, string][] = [['all', 'Všetci'], ['SK', 'Slovensky'], ['EN', 'Anglicky'], ['DE', 'Nemecky']];
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));
const audLabel = (a: string) => AUD.find(([k]) => k === a)?.[1] ?? a;

export default function Newsletter() {
  const [d, setD] = useState<Data | null>(null);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState('all');
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(() => api<Data>('/api/admin/newsletter').then(setD).catch((e) => setErr(msg(e))), []);
  useEffect(() => { load(); }, [load]);

  const run = async (id: number, total: number) => {
    let done = 0, bad = 0;
    for (;;) {
      setBusy(`Posielam… ${done + bad} / ${total}`);
      const r = await api<{ sent: number; failed: number; left: number }>(`/api/admin/newsletter/${id}`, 'POST');
      done += r.sent; bad += r.failed;
      if (!r.left) break;
    }
    return { done, bad };
  };
  const finish = (r: { done: number; bad: number }) => setInfo(`Odoslané: ${r.done}${r.bad ? `, nepodarilo sa: ${r.bad}` : ''}.`);

  const test = async () => {
    setErr(''); setInfo(''); setBusy('Posielam skúšku…');
    try { const r = await api<{ to: string }>('/api/admin/newsletter', 'POST', { subject, body, audience, test: true }); setInfo(`Skúšobný e-mail odišiel na ${r.to}.`); }
    catch (e) { setErr(msg(e)); }
    setBusy(null);
  };
  const send = async () => {
    const n = d?.counts[audience] ?? 0;
    if (!confirm(`Poslať „${subject}“ na ${n} ${n === 1 ? 'adresu' : n < 5 ? 'adresy' : 'adries'}? Odoslané e-maily sa nedajú vziať späť.`)) return;
    setErr(''); setInfo(''); setBusy('Pripravujem…');
    try {
      const { id, total } = await api<{ id: number; total: number }>('/api/admin/newsletter', 'POST', { subject, body, audience });
      finish(await run(id, total));
      setSubject(''); setBody('');
    } catch (e) { setErr(msg(e)); }
    setBusy(null); load();
  };
  const resume = async (n: Item) => {
    setErr(''); setInfo('');
    try { finish(await run(n.id, d?.counts[n.audience] ?? 0)); } catch (e) { setErr(msg(e)); }
    setBusy(null); load();
  };

  if (!d) return <Card title="Novinky"><div className="p-6 text-sm text-zm-muted">{err ? <ErrorLine error={err} /> : <Spinner />}</div></Card>;
  const ready = !!subject.trim() && !!body.trim() && !busy && d.mail;
  return (
    <div className="space-y-4">
      <Card title="Nový e-mail s novinkami">
        <div className="p-4 sm:p-6 space-y-3">
          {!d.mail && <p className="text-sm bg-zm-orange/20 text-zm-ink px-3 py-2 rounded-lg">Posielanie e-mailov zatiaľ nie je zapnuté (chýba poštová služba). Text si môžete pripraviť, odoslať ho pôjde až potom.</p>}
          <p className="text-sm text-zm-dark">
            Súhlas s novinkami: <b>{d.counts.all}</b> kontaktov (SK {d.counts.SK}, EN {d.counts.EN}, DE {d.counts.DE}); odhlásených: {d.unsubscribed}.
            Pod každý e-mail sa sám doplní odkaz na odhlásenie a údaje spoločnosti.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Predmet" wide><input className={inputCls} value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} /></Field>
            <Field label="Text (prázdny riadok = nový odsek; adresy https://… sa stanú odkazmi)" wide>
              <textarea rows={12} className={inputCls} value={body} onChange={(e) => setBody(e.target.value)} placeholder={'Dobrý deň,\n\n…\n\nS pozdravom\ntím Ziegermill'} />
            </Field>
            <Field label="Komu (podľa jazyka, v ktorom vyplnili formulár)">
              <select className={inputCls} value={audience} onChange={(e) => setAudience(e.target.value)}>
                {AUD.map(([k, l]) => <option key={k} value={k}>{l} ({d.counts[k] ?? 0})</option>)}
              </select>
            </Field>
          </div>
          <ErrorLine error={err} />
          {info && <p className="text-sm text-green-800 bg-green-50 px-3 py-2 rounded-lg">{info}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={test} disabled={!ready} className={btnGrey}>Poslať skúšku mne ({d.me})</button>
            <button onClick={send} disabled={!ready || !(d.counts[audience] > 0)} className={btnPrimary}>Poslať ({d.counts[audience] ?? 0})</button>
            {busy && <span className="text-sm text-zm-muted"><Spinner /> {busy}</span>}
          </div>
        </div>
      </Card>

      <Card title="Odoslané">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-zm-paper border-b border-zm-neutral">{['Dátum', 'Predmet', 'Komu', 'Odoslané', 'Poslal', ''].map((h) => <Th key={h}>{h}</Th>)}</tr></thead>
            <tbody>
              {d.list.map((n) => (
                <tr key={n.id} className="border-b border-zm-line align-top">
                  <td className="py-2 px-3 text-xs text-zm-muted whitespace-nowrap">{dateTime(n.sent_at || n.created_at)}</td>
                  <td className="py-2 px-3"><details><summary className="cursor-pointer font-medium">{n.subject}</summary><p className="mt-2 whitespace-pre-wrap text-zm-dark">{n.body}</p></details></td>
                  <td className="py-2 px-3 whitespace-nowrap">{audLabel(n.audience)}</td>
                  <td className="py-2 px-3 whitespace-nowrap">{n.sent}{n.failed > 0 && <span className="ml-1 text-red-600" title="Adresy, na ktoré sa odoslanie nepodarilo">(+{n.failed} chýb)</span>}</td>
                  <td className="py-2 px-3 text-xs text-zm-muted">{n.created_by}</td>
                  <td className="py-2 px-3 text-right">{n.status !== 'sent' && <button onClick={() => resume(n)} disabled={!!busy || !d.mail} className={btnGrey} title="Odosielanie sa prerušilo; pokračuje sa len tým, ktorí e-mail ešte nedostali">Dokončiť odosielanie</button>}</td>
                </tr>
              ))}
              {d.list.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-zm-muted">Zatiaľ nič odoslané.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
