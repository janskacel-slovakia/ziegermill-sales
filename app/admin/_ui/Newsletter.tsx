'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { api, dateTime, Card, Th, Field, inputCls, btnPrimary, btnGrey, btnSoft, ErrorLine, Spinner } from './shared';

// Tab "Novinky" (administrator only, 3 Dec 2026): write a newsletter, send yourself a test copy, send it to the website's
// contacts who ticked "Chcem e-mailom dostávať novinky". Two kinds:
//   - "Text": plain words, sent in the brand's simple frame;
//   - "Dizajn": a designed e-mail as one HTML file (made e.g. with Claude), pasted or uploaded here, with its pictures
//     uploaded to a public address and a preview of what the recipient gets.
// Every e-mail ends with its recipient's own unsubscribe link ("{{unsubscribe}}" in a design, else added by the server).
// The server sends ten at a time (/api/admin/newsletter/<id>), so this page keeps calling it until nobody is left.
type Item = { id: number; created_at: string; created_by: string; subject: string; body: string; audience: string; status: string; sent_at: string | null; sent: number; failed: number; designed?: boolean };
type Data = { mail: boolean; me: string; counts: Record<string, number>; unsubscribed: number; list: Item[] };
const AUD: [string, string][] = [['all', 'Všetci'], ['SK', 'Slovensky'], ['EN', 'Anglicky'], ['DE', 'Nemecky']];
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));
const audLabel = (a: string) => AUD.find(([k]) => k === a)?.[1] ?? a;

// The starting point of a designed e-mail: tables and inline styles only, because mail programs (Outlook above all)
// ignore most modern CSS. 600 px wide, the brand's colours, one picture, one button.
const starter = (site: string) => `<!doctype html>
<html lang="sk">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ziegermill</title></head>
<body style="margin:0;padding:0;background:#d6d9c7;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#d6d9c7;">
<tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;font-family:Arial,Helvetica,sans-serif;color:#544740;">
    <tr><td style="background:#ffa62b;padding:22px 28px;font-size:24px;font-weight:bold;letter-spacing:1px;color:#000000;">ZIEGERMILL</td></tr>
    <tr><td><img src="${site}/og.jpg" width="600" alt="Ziegermill" style="display:block;width:100%;height:auto;border:0;"></td></tr>
    <tr><td style="background:#ffffff;padding:32px 28px 8px;font-size:28px;line-height:1.15;font-weight:bold;color:#000000;">Nadpis noviniek</td></tr>
    <tr><td style="background:#ffffff;padding:8px 28px 24px;font-size:16px;line-height:1.5;">
      Dobrý deň,<br><br>sem príde text noviniek. Odseky oddeľte dvoma značkami &lt;br&gt;.
    </td></tr>
    <tr><td style="background:#ffffff;padding:0 28px 36px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#3091b2;">
        <a href="${site}/cennik" style="display:inline-block;padding:14px 26px;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;text-transform:uppercase;">Pozrieť ponuku</a>
      </td></tr></table>
    </td></tr>
    <tr><td style="background:#544740;padding:20px 28px;font-size:12px;line-height:1.5;color:#d6d9c7;">
      Tento e-mail dostávate, lebo ste na stránke Ziegermill súhlasili s posielaním noviniek.
      <a href="{{unsubscribe}}" style="color:#ffa62b;">Odhlásiť sa z noviniek</a><br>
      Mlyn Matadorka s. r. o., Bajkalská 9, 831 04 Bratislava
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

export default function Newsletter() {
  const [d, setD] = useState<Data | null>(null);
  const [mode, setMode] = useState<'text' | 'design'>('text');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [html, setHtml] = useState('');
  const [audience, setAudience] = useState('all');
  const [preview, setPreview] = useState('');
  const [phone, setPhone] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);

  const load = useCallback(() => api<Data>('/api/admin/newsletter').then(setD).catch((e) => setErr(msg(e))), []);
  useEffect(() => { load(); }, [load]);

  // the preview is made by the server, so it is exactly what goes out (unsubscribe link filled in or added)
  useEffect(() => {
    if (mode !== 'design') return;
    const t = setTimeout(() => {
      api<{ html: string }>('/api/admin/newsletter', 'POST', { preview: true, html, audience }).then((r) => setPreview(r.html)).catch(() => {});
    }, 400);
    return () => clearTimeout(t);
  }, [mode, html, audience]);

  const content = mode === 'design' ? { html } : { body };
  const filled = mode === 'design' ? !!html.trim() : !!body.trim();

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
    try { const r = await api<{ to: string }>('/api/admin/newsletter', 'POST', { subject, audience, test: true, ...content }); setInfo(`Skúšobný e-mail odišiel na ${r.to}.`); }
    catch (e) { setErr(msg(e)); }
    setBusy(null);
  };
  const send = async () => {
    const n = d?.counts[audience] ?? 0;
    if (!confirm(`Poslať „${subject}“ na ${n} ${n === 1 ? 'adresu' : n < 5 ? 'adresy' : 'adries'}? Odoslané e-maily sa nedajú vziať späť.`)) return;
    setErr(''); setInfo(''); setBusy('Pripravujem…');
    try {
      const { id, total } = await api<{ id: number; total: number }>('/api/admin/newsletter', 'POST', { subject, audience, ...content });
      finish(await run(id, total));
      setSubject(''); setBody(''); setHtml('');
    } catch (e) { setErr(msg(e)); }
    setBusy(null); load();
  };
  const resume = async (n: Item) => {
    setErr(''); setInfo('');
    try { finish(await run(n.id, d?.counts[n.audience] ?? 0)); } catch (e) { setErr(msg(e)); }
    setBusy(null); load();
  };

  const readFile = async (f?: File) => { if (f) setHtml(await f.text()); };
  // a picture goes to the public store; its address is put at the cursor and kept in the list below
  const addImage = async (f?: File) => {
    if (!f) return;
    setErr(''); setBusy('Nahrávam obrázok…');
    try {
      const { path, token, url } = await api<{ path: string; token: string; url: string }>('/api/admin/newsletter/image', 'POST', { file_name: f.name });
      const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
      const up = await sb.storage.from('newsletter').uploadToSignedUrl(path, token, f, { contentType: f.type || undefined });
      if (up.error) throw new Error(`Nahrávanie zlyhalo: ${up.error.message}`);
      setImages((l) => [url, ...l]);
      const at = area.current?.selectionStart ?? html.length;
      setHtml((h) => `${h.slice(0, at)}<img src="${url}" width="600" alt="" style="display:block;width:100%;height:auto;border:0;">${h.slice(at)}`);
    } catch (e) { setErr(msg(e)); }
    setBusy(null);
  };
  const pick = (accept: string, then: (f?: File) => void) => () => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => then(i.files?.[0]); i.click();
  };

  if (!d) return <Card title="Novinky"><div className="p-6 text-sm text-zm-muted">{err ? <ErrorLine error={err} /> : <Spinner />}</div></Card>;
  const ready = !!subject.trim() && filled && !busy && d.mail;
  return (
    <div className="space-y-4">
      <Card title="Nový e-mail s novinkami" actions={<>
          <button onClick={() => setMode('text')} className={mode === 'text' ? btnPrimary : btnGrey}>Text</button>
          <button onClick={() => setMode('design')} className={mode === 'design' ? btnPrimary : btnGrey}>Dizajn (HTML)</button>
        </>}>
        <div className="p-4 sm:p-6 space-y-3">
          {!d.mail && <p className="text-sm bg-zm-orange/20 text-zm-ink px-3 py-2 rounded-lg">Posielanie e-mailov zatiaľ nie je zapnuté (chýba poštová služba). Text si môžete pripraviť, odoslať ho pôjde až potom.</p>}
          <p className="text-sm text-zm-dark">
            Súhlas s novinkami: <b>{d.counts.all}</b> kontaktov (SK {d.counts.SK}, EN {d.counts.EN}, DE {d.counts.DE}); odhlásených: {d.unsubscribed}.
            {mode === 'text'
              ? ' Pod každý e-mail sa sám doplní odkaz na odhlásenie a údaje spoločnosti.'
              : ' V dizajne napíšte na mieste odkazu na odhlásenie {{unsubscribe}}; ak tam nebude, odkaz a údaje spoločnosti sa doplnia na koniec.'}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Predmet"><input className={inputCls} value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} /></Field>
            <Field label="Komu (podľa jazyka, v ktorom vyplnili formulár)">
              <select className={inputCls} value={audience} onChange={(e) => setAudience(e.target.value)}>
                {AUD.map(([k, l]) => <option key={k} value={k}>{l} ({d.counts[k] ?? 0})</option>)}
              </select>
            </Field>
            {mode === 'text' && (
              <Field label="Text (prázdny riadok = nový odsek; adresy https://… sa stanú odkazmi)" wide>
                <textarea rows={12} className={inputCls} value={body} onChange={(e) => setBody(e.target.value)} placeholder={'Dobrý deň,\n\n…\n\nS pozdravom\ntím Ziegermill'} />
              </Field>
            )}
          </div>

          {mode === 'design' && (
            <div className="grid lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <button onClick={pick('.html,.htm,text/html', readFile)} className={btnSoft}>Nahrať súbor .html</button>
                  <button onClick={pick('image/jpeg,image/png,image/gif', addImage)} className={btnSoft} title="Obrázok sa uloží na verejnú adresu a vloží sa na miesto kurzora">Vložiť obrázok</button>
                  <button onClick={() => { if (!html.trim() || confirm('Nahradiť terajší obsah vzorovou šablónou?')) setHtml(starter(window.location.origin)); }} className={btnGrey}>Vzorová šablóna</button>
                </div>
                <textarea ref={area} rows={22} spellCheck={false} className={`${inputCls} font-mono text-xs leading-snug`} value={html} onChange={(e) => setHtml(e.target.value)}
                  placeholder="Sem vložte HTML e-mailu (celý súbor od <!doctype html> po </html>), nahrajte ho ako súbor, alebo začnite vzorovou šablónou." />
                {images.length > 0 && (
                  <div className="text-xs text-zm-dark space-y-1">
                    <div className="font-bold">Nahrané obrázky (adresy do &lt;img src&gt;):</div>
                    {images.map((u) => (
                      <div key={u} className="flex items-center gap-2"><img src={u} alt="" className="h-8 w-12 object-cover border border-zm-neutral" /><code className="truncate flex-1">{u}</code>
                        <button onClick={() => navigator.clipboard.writeText(u)} className={btnGrey}>Kopírovať</button></div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-zm-muted">
                  E-mailové programy rozumejú len jednoduchému HTML: tabuľky, štýly priamo v značkách, šírka 600 px, obrázky JPG / PNG z verejnej adresy. Bez skriptov, bez webových písiem.
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zm-dark">Náhľad</span>
                  <button onClick={() => setPhone(false)} className={!phone ? btnPrimary : btnGrey}>Počítač</button>
                  <button onClick={() => setPhone(true)} className={phone ? btnPrimary : btnGrey}>Telefón</button>
                </div>
                <div className="border border-zm-neutral rounded-lg bg-zm-paper overflow-auto flex justify-center">
                  <iframe title="Náhľad e-mailu" sandbox="" srcDoc={preview || '<p style="font:14px Arial;color:#888;padding:24px">Náhľad sa zobrazí po vložení HTML.</p>'}
                    className="bg-white" style={{ width: phone ? 375 : '100%', height: 620, border: 0 }} />
                </div>
              </div>
            </div>
          )}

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
                  <td className="py-2 px-3"><details><summary className="cursor-pointer font-medium">{n.subject}{n.designed && <span className="ml-2 text-[10px] font-bold uppercase bg-zm-blue/15 text-zm-accent rounded px-1">dizajn</span>}</summary><p className="mt-2 whitespace-pre-wrap text-zm-dark">{n.body}</p></details></td>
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
