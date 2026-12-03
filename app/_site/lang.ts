'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { content, type Lang } from './content';
import { proposalSK, withEdits } from './content-proposal';
import { barePath, langOfPath, pathFor, toLang } from './paths';

// The language of the public site is the page's address: "/" Slovak, "/en" English, "/de" German (paths.ts). Before
// 3 Dec 2026 it was a setting kept in the browser (and guessed from the visitor's country), which search engines could
// not see. "?lang=xx" still works - the 3D pages send visitors back with it - and moves the visitor to that address.

// The text proposal under review: only inside the frame named PROPOSAL_FRAME on /porovnanie.
export const PROPOSAL_FRAME = 'zm-navrh';
let started = false;
let proposal = false;
let proposalT = proposalSK; // the proposal with Jano's edits on top
let version = 0;
const listeners = new Set<() => void>();
function emit() { listeners.forEach((l) => l()); }

// Called by /porovnanie (and at start, from /api/texts) with all edits.
export function setProposalEdits(edits: Record<string, string>) {
  proposalT = withEdits(proposalSK, edits);
  version += 1;
  emit();
}

function start() {
  if (started) return;
  started = true;
  if (window.name !== PROPOSAL_FRAME) return;
  proposal = true;
  emit();
  (window as Window & { __zmSetEdits?: typeof setProposalEdits }).__zmSetEdits = setProposalEdits;
  fetch('/api/texts').then((r) => (r.ok ? r.json() : {})).then(setProposalEdits).catch(() => { /* the plain proposal */ });
}

function subscribe(l: () => void) {
  listeners.add(l);
  start();
  return () => { listeners.delete(l); };
}

export function useLang() {
  const pathname = usePathname();
  const router = useRouter();
  const key = useSyncExternalStore(subscribe, () => (proposal ? `P${version}` : ''), () => '');
  const lang: Lang = key ? 'SK' : langOfPath(pathname);
  // the same page in another language
  const setLang = useCallback((next: Lang) => {
    router.push(pathFor(next, barePath(pathname)) + window.location.search.replace(/([?&])lang=[^&]*&?/i, '$1').replace(/[?&]$/, '') + window.location.hash);
  }, [router, pathname]);
  // a link inside the site, in the page's language
  const href = useCallback((path: string) => pathFor(lang, path), [lang]);
  return { lang, t: key ? proposalT : content[lang], setLang, href };
}

// Once per page (in the header): the document's language, and "?lang=xx" moved to that language's address.
export function useLangSync() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const lang = langOfPath(pathname);
    document.documentElement.lang = lang.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const asked = toLang(params.get('lang'));
    if (!params.has('lang')) return;
    params.delete('lang');
    const rest = params.toString();
    router.replace(pathFor(asked ?? lang, barePath(pathname)) + (rest ? `?${rest}` : '') + window.location.hash);
  }, [pathname, router]);
}
