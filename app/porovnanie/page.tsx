'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { googleSans } from '../_site/font';
import { PROPOSAL_FRAME } from '../_site/lang';
import { content } from '../_site/content';
import { flatten, proposalSK, withEdits } from '../_site/content-proposal';

// Internal: the live texts (left) beside the proposed ones (right, docs/website-texts-review-2026-12-02.md).
// Both frames show the real pages at the design width, scaled to fit. Neither frame scrolls on its own: each is as
// tall as its page and this page scrolls, so there is one scrollbar and the two sides cannot drift. Sections are
// padded to the taller of the two, so the same section starts at the same height on both sides.
// Each section carries a number on both sides, for talking about it ("screen 4").
// Editing (2 Dec, Jano): signed in to the admin, "Upraviť texty" makes every text of the right side clickable; the
// edit is saved in the table text_proposals (/api/texts) and shown at once. Nothing reaches the live texts from here.
// "Ponechať text z dizajnu" (3 Dec) saves the live text (the designers' wording) as the edit: his decision to keep it.
const PAGES = [['/', 'Domov'], ['/cennik', 'Cenník'], ['/cennik/A25', 'Jednotka']] as const;
const WIDTHS = { desktop: 1440, mobile: 402 } as const;
const PARTS = 'main > *, footer';
const DEV = process.env.NODE_ENV === 'development'; // on a developer's machine the editor opens without sign-in (saving still needs it)
const GUTTER = 40; // the strip left of each frame that carries the section numbers

type Box = { x: number; y: number; w: number; h: number };
type Hit = { key: string; box: Box };
type Live = { editing: boolean; lookup: Map<string, string[]>; edits: Record<string, string> };
// Only the running texts are drawn with bold runs; headings, buttons and the hero line show the stars as typed.
const canBold = (key: string) => /^(about\.text|history\.paragraphs|spaces\.paragraphs|model\.text|faq\.|form\.okText)/.test(key);
const clean = (key: string, text: string) => (canBold(key) ? text : text.replace(/\*\*/g, '')).trim();
const norm = (s: string | null | undefined) => (s ?? '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

export default function Compare() {
  const [path, setPath] = useState<string>('/');
  const [device, setDevice] = useState<keyof typeof WIDTHS>('desktop');
  const [colW, setColW] = useState(0);
  const [heights, setHeights] = useState([0, 0]);
  const [tops, setTops] = useState<number[]>([]); // where each numbered section starts, in page pixels
  const [signedIn, setSignedIn] = useState(false);
  const [editing, setEditing] = useState(false);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [hover, setHover] = useState<Box | null>(null);
  const [marks, setMarks] = useState<Box[]>([]);
  const [open, setOpen] = useState<{ key: string; text: string } | null>(null);
  const [saving, setSaving] = useState<'' | 'busy' | 'error'>('');
  const cols = useRef<HTMLDivElement>(null);
  const frames = useRef<(HTMLIFrameElement | null)[]>([null, null]);
  const area = useRef<HTMLTextAreaElement>(null);

  const base = useMemo(() => flatten(proposalSK), []);
  const now = useMemo(() => flatten(content.SK), []); // the live texts, as the designers wrote them (left side)
  // What is on the page -> its key. The same words in two places (menu and heading): the menu's keys start "nav.".
  const lookup = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const [key, value] of Object.entries(flatten(withEdits(proposalSK, edits)))) {
      const text = norm(value);
      if (text.length > 1) map.set(text, [...(map.get(text) ?? []), key]);
    }
    return map;
  }, [edits]);
  const live = useRef<Live>({ editing, lookup, edits });
  useEffect(() => { live.current = { editing, lookup, edits }; }, [editing, lookup, edits]);

  useEffect(() => {
    fetch('/api/admin/me').then((r) => setSignedIn(r.ok)).catch(() => setSignedIn(false));
    fetch('/api/texts').then((r) => (r.ok ? r.json() : {})).then(setEdits).catch(() => { /* none */ });
  }, []);

  useEffect(() => {
    const el = cols.current!;
    const measure = () => setColW((el.clientWidth - 8) / 2 - GUTTER);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The text under a point of the right frame: the text node itself, or the nearest element holding exactly one text.
  const hitAt = useCallback((node: Node | null): Hit | null => {
    const doc = frames.current[1]?.contentDocument;
    if (!doc || !node) return null;
    const pick = (keys: string[], el: Element | null) => {
      const inMenu = !!el?.closest('header');
      return keys.find((k) => k.startsWith('nav.') === inMenu) ?? keys[0];
    };
    const boxOf = (r: DOMRect): Box => ({ x: r.left, y: r.top, w: r.width, h: r.height });
    if (node.nodeType === Node.TEXT_NODE) {
      const keys = live.current.lookup.get(norm(node.nodeValue));
      if (keys) {
        const range = doc.createRange();
        range.selectNodeContents(node);
        return { key: pick(keys, node.parentElement), box: boxOf(range.getBoundingClientRect()) };
      }
    }
    let el = node.nodeType === Node.TEXT_NODE ? node.parentElement : (node as Element);
    for (let depth = 0; el && depth < 4; depth += 1, el = el.parentElement) {
      const keys = live.current.lookup.get(norm(el.textContent));
      if (keys) return { key: pick(keys, el), box: boxOf(el.getBoundingClientRect()) };
    }
    return null;
  }, []);

  const mark = useCallback(() => {
    const doc = frames.current[1]?.contentDocument;
    if (!doc?.body) return;
    const found = new Map<string, Box>();
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const hit = hitAt(n);
      if (hit && hit.key in live.current.edits && hit.box.w > 0 && !found.has(hit.key)) found.set(hit.key, hit.box);
    }
    setMarks([...found.values()]);
  }, [hitAt]);

  const align = useCallback(() => {
    const docs = frames.current.map((f) => { try { return f?.contentDocument ?? null; } catch { return null; } });
    if (docs.some((d) => !d?.body)) return;
    const parts = docs.map((d) => [...d!.querySelectorAll<HTMLElement>(PARTS)]);
    parts.flat().forEach((e) => { e.style.minHeight = ''; });
    if (parts[0].length === parts[1].length) {
      const natural = parts.map((list) => list.map((e) => e.getBoundingClientRect().height));
      parts[0].forEach((_, i) => {
        const h = Math.max(natural[0][i], natural[1][i]);
        if (Math.abs(natural[0][i] - natural[1][i]) > 1) parts.forEach((list) => { list[i].style.minHeight = `${h}px`; });
      });
    }
    setHeights(docs.map((d) => d!.body.scrollHeight));
    setTops(parts[0].map((e) => e.getBoundingClientRect().top + (docs[0]!.defaultView?.scrollY ?? 0)));
    mark();
  }, [mark]);

  // The pages settle after loading (fonts, pictures, the map), so the sections are measured a few times.
  useEffect(() => {
    const timers = [600, 1500, 3000, 6000].map((ms) => setTimeout(align, ms));
    return () => timers.forEach(clearTimeout);
  }, [path, device, colW, align]);

  // Edits reach the right frame at once; then the sections are levelled again.
  useEffect(() => {
    const win = frames.current[1]?.contentWindow as (Window & { __zmSetEdits?: (e: Record<string, string>) => void }) | null | undefined;
    win?.__zmSetEdits?.(edits);
    const timer = setTimeout(align, 200);
    return () => clearTimeout(timer);
  }, [edits, align]);

  // In edit mode the right frame's clicks open the editor instead of following links.
  const wire = useCallback(() => {
    const doc = frames.current[1]?.contentDocument;
    if (!doc) return;
    const at = (e: MouseEvent) => {
      const range = doc.caretRangeFromPoint?.(e.clientX, e.clientY);
      return hitAt(range?.startContainer ?? null) ?? hitAt(e.target as Node);
    };
    doc.addEventListener('mousemove', (e) => { setHover(live.current.editing ? at(e)?.box ?? null : null); });
    doc.addEventListener('mouseleave', () => setHover(null));
    doc.addEventListener('click', (e) => {
      if (!live.current.editing) return;
      e.preventDefault();
      e.stopPropagation();
      const hit = at(e);
      if (hit) { setSaving(''); setOpen({ key: hit.key, text: live.current.edits[hit.key] ?? base[hit.key] ?? '' }); }
    }, true);
  }, [hitAt, base]);

  const save = async (key: string, value: string | null) => {
    setSaving('busy');
    const same = value !== null && value === base[key];
    try {
      const res = await fetch('/api/texts', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, value: same ? null : value }) });
      if (!res.ok) throw new Error(String(res.status));
      setEdits((old) => {
        const next = { ...old };
        if (value === null || same) delete next[key]; else next[key] = value;
        return next;
      });
      setSaving('');
      setOpen(null);
    } catch {
      setSaving('error');
    }
  };

  const bold = () => {
    const el = area.current;
    if (!el || !open) return;
    const { selectionStart: a, selectionEnd: b } = el;
    if (a === b) return;
    setOpen({ ...open, text: `${open.text.slice(0, a)}**${open.text.slice(a, b)}**${open.text.slice(b)}` });
  };

  const width = WIDTHS[device];
  const scale = colW ? Math.min(1, colW / width) : 1;
  const frame = (i: number, name?: string) => (
    <div className="relative flex-1" style={{ height: Math.max(heights[i], 600) * scale }}>
      <div className="absolute inset-y-0 right-0 overflow-hidden bg-zm-neutral" style={{ left: GUTTER }}>
        <iframe ref={(el) => { frames.current[i] = el; }} name={name} key={`${path}-${device}`} src={path}
          onLoad={() => { align(); if (name) wire(); }}
          title={name ? 'Návrh' : 'Teraz'} scrolling="no" className="absolute left-1/2 top-0 origin-top border-0"
          style={{ width, height: Math.max(heights[i], 600), transform: `translateX(-50%) scale(${scale})` }} />
        {name && (
          // Drawn in the page's own pixels, over the frame: the outline under the pointer and a dot on every edited text.
          <div className="pointer-events-none absolute left-1/2 top-0 origin-top" style={{ width, height: Math.max(heights[i], 600), transform: `translateX(-50%) scale(${scale})` }}>
            {marks.map((b, n) => <span key={n} className="absolute size-4 rounded-full border-2 border-white bg-zm-accent" style={{ left: Math.max(2, b.x - 20), top: b.y + 2 }} />)}
            {editing && hover && <span className="absolute outline-3 outline-zm-accent" style={{ left: hover.x - 4, top: hover.y - 2, width: hover.w + 8, height: hover.h + 4 }} />}
          </div>
        )}
      </div>
      {tops.map((y, n) => (
        <span key={n} className="pointer-events-none absolute left-0 flex h-9 items-center justify-center bg-zm-orange text-[18px] font-bold text-black"
          style={{ top: y * scale, width: GUTTER - 4 }}>{n + 1}</span>
      ))}
    </div>
  );
  const btn = (on: boolean) => `px-3 py-[6px] text-[14px] font-bold uppercase ${on ? 'bg-zm-orange text-black' : 'text-zm-neutral hover:bg-black'}`;
  const pick = (fn: () => void) => () => { setHeights([0, 0]); setTops([]); setMarks([]); setHover(null); fn(); window.scrollTo(0, 0); };
  const edited = Object.keys(edits).length;

  return (
    <div className={`${googleSans.className} min-h-svh bg-zm-dark text-zm-neutral`}>
      <div className="sticky top-0 z-10 bg-zm-dark">
        <div className="flex flex-wrap items-center gap-2 px-3 py-2">
          <strong className="mr-2 text-[14px] uppercase">Texty: teraz a návrh</strong>
          {PAGES.map(([p, label]) => <button key={p} type="button" className={btn(path === p)} onClick={pick(() => setPath(p))}>{label}</button>)}
          <span className="mx-2 h-5 w-px bg-zm-neutral/40" />
          <button type="button" className={btn(device === 'desktop')} onClick={pick(() => setDevice('desktop'))}>Počítač</button>
          <button type="button" className={btn(device === 'mobile')} onClick={pick(() => setDevice('mobile'))}>Mobil</button>
          <span className="mx-2 h-5 w-px bg-zm-neutral/40" />
          {signedIn || DEV
            ? <button type="button" aria-pressed={editing} className={btn(editing)} onClick={() => { setEditing(!editing); setHover(null); }}>Upraviť texty</button>
            : <a href="/admin" className="text-[14px] underline">Prihlásiť sa na úpravu textov</a>}
          {editing && <span className="text-[13px]">Kliknite na text vpravo.</span>}
          {edited > 0 && <span className="ml-auto flex items-center gap-2 text-[13px]"><span className="size-3 rounded-full border-2 border-white bg-zm-accent" />upravené texty: {edited}</span>}
        </div>
        <div className="grid grid-cols-2 gap-2 pb-1 text-[13px] font-bold uppercase"><span style={{ paddingLeft: GUTTER }}>Teraz</span><span style={{ paddingLeft: GUTTER }}>Návrh</span></div>
      </div>
      <div ref={cols} className="flex items-start gap-2">
        {frame(0)}
        {frame(1, PROPOSAL_FRAME)}
      </div>

      {open && (
        <form className="fixed inset-x-0 bottom-0 z-20 border-t-4 border-zm-orange bg-zm-dark p-4 shadow-2xl" onSubmit={(e) => { e.preventDefault(); save(open.key, clean(open.key, open.text)); }}>
          <div className="mx-auto flex max-w-[900px] flex-col gap-3">
            <textarea ref={area} autoFocus value={open.text} onChange={(e) => setOpen({ ...open, text: e.target.value })}
              onKeyDown={(e) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save(open.key, clean(open.key, open.text)); }}
              rows={Math.min(8, Math.max(2, Math.ceil(open.text.length / 90)))} aria-label="Text"
              className="w-full bg-white p-3 text-[17px] leading-[1.35] text-black outline-none focus:outline-3 focus:outline-zm-orange" />
            {open.key in edits && <p className="text-[13px] leading-[1.3] opacity-80">Pôvodný návrh: {base[open.key]}</p>}
            {now[open.key] !== base[open.key] && <p className="text-[13px] leading-[1.3] opacity-80">Text z dizajnu (teraz na stránke): {now[open.key]}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <button type="submit" disabled={saving === 'busy' || !open.text.trim()} className="bg-zm-orange px-4 py-2 text-[14px] font-bold uppercase text-black disabled:opacity-50">Uložiť</button>
              <button type="button" onClick={() => setOpen(null)} className="px-3 py-2 text-[14px] font-bold uppercase hover:bg-black">Zrušiť</button>
              {canBold(open.key) && <button type="button" onClick={bold} title="Označte slová a stlačte" className="px-3 py-2 text-[14px] font-bold hover:bg-black">B tučné</button>}
              {open.key in edits && <button type="button" onClick={() => save(open.key, null)} className="px-3 py-2 text-[14px] font-bold uppercase hover:bg-black">Vrátiť pôvodný návrh</button>}
              {now[open.key] !== base[open.key] && edits[open.key] !== now[open.key] && <button type="button" disabled={saving === 'busy'} onClick={() => save(open.key, now[open.key])} title="Použije text, ktorý je na stránke teraz" className="px-3 py-2 text-[14px] font-bold uppercase hover:bg-black">Ponechať text z dizajnu</button>}
              <span className="ml-auto text-[13px] opacity-80">{saving === 'error' ? 'Uloženie zlyhalo. Ste prihlásený?' : saving === 'busy' ? 'Ukladám…' : canBold(open.key) ? 'Tučné slová sú medzi **hviezdičkami**. Enter = nový riadok, Ctrl + Enter uloží.' : 'Ctrl + Enter uloží.'}</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
