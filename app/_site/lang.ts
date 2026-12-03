'use client';

import { useSyncExternalStore } from 'react';
import { content, LANGS, type Lang } from './content';
import { proposalSK, withEdits } from './content-proposal';

// One language for the whole public site. Order: ?lang= (coming back from the 3D pages), the visitor's own
// earlier choice, then a guess from the visitor's country.
const KEY = 'zm-lang';
let current: Lang = 'SK';
let started = false;
// The text proposal under review: only inside the frame named PROPOSAL_FRAME on /porovnanie.
export const PROPOSAL_FRAME = 'zm-navrh';
let proposal = false;
let proposalT = proposalSK; // the proposal with Jano's edits on top
let version = 0;

// Called by /porovnanie (and at start, from /api/texts) with all edits.
export function setProposalEdits(edits: Record<string, string>) {
  proposalT = withEdits(proposalSK, edits);
  version += 1;
  emit();
}
const listeners = new Set<() => void>();

function emit() { listeners.forEach((l) => l()); }
function isLang(v: unknown): v is Lang { return LANGS.includes(v as Lang); }

export function setLang(lang: Lang) {
  current = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* private mode */ }
  document.documentElement.lang = lang.toLowerCase();
  emit();
}

function start() {
  if (started) return;
  started = true;
  if (window.name === PROPOSAL_FRAME) {
    proposal = true; current = 'SK'; emit();
    (window as Window & { __zmSetEdits?: typeof setProposalEdits }).__zmSetEdits = setProposalEdits;
    fetch('/api/texts').then((r) => (r.ok ? r.json() : {})).then(setProposalEdits).catch(() => { /* the plain proposal */ });
    return;
  }
  const asked = new URLSearchParams(window.location.search).get('lang')?.toUpperCase();
  if (isLang(asked)) { setLang(asked); return; }
  let stored: string | null = null;
  try { stored = localStorage.getItem(KEY); } catch { /* private mode */ }
  if (isLang(stored)) { current = stored; document.documentElement.lang = stored.toLowerCase(); emit(); return; }
  fetch('https://ipapi.co/json/')
    .then((r) => r.json())
    .then((d) => {
      const c = d?.country_code;
      const guess: Lang = ['SK', 'CZ'].includes(c) ? 'SK' : ['DE', 'AT', 'CH'].includes(c) ? 'DE' : c ? 'EN' : 'SK';
      current = guess;
      document.documentElement.lang = guess.toLowerCase();
      emit();
    })
    .catch(() => { /* stay Slovak */ });
}

function subscribe(l: () => void) {
  listeners.add(l);
  start();
  return () => { listeners.delete(l); };
}

export function useLang() {
  const key = useSyncExternalStore(subscribe, () => (proposal ? `SK+${version}` : current), () => 'SK');
  const lang = (key.startsWith('SK+') ? 'SK' : key) as Lang;
  return { lang, t: key.startsWith('SK+') ? proposalT : content[lang], setLang };
}
