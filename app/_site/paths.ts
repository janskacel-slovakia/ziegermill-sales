import { LANGS, type Lang } from './content';

// One address per language (Jano, 3 Dec 2026): Slovak at the root ("/cennik"), English under "/en", German under "/de"
// ("/en/cennik"). The language of a page is read from its address - on the server and in the browser alike - so search
// engines get each language as its own page.
export const PREFIX: Record<Lang, string> = { SK: '', EN: '/en', DE: '/de' };

export function toLang(v: string | null | undefined): Lang | null {
  const up = (v || '').toUpperCase();
  return (LANGS as string[]).includes(up) ? (up as Lang) : null;
}

export function langOfPath(pathname: string | null | undefined): Lang {
  const first = (pathname || '/').split('/')[1]?.toLowerCase();
  return first === 'en' ? 'EN' : first === 'de' ? 'DE' : 'SK';
}

// "/en/cennik/A25" -> "/cennik/A25"
export function barePath(pathname: string | null | undefined): string {
  const p = pathname || '/';
  const rest = langOfPath(p) === 'SK' ? p : p.slice(3);
  return rest === '' ? '/' : rest;
}

// The same page in another language. `path` is a bare one ("/", "/cennik", "/#projekt", "#kontakt").
export function pathFor(lang: Lang, path: string): string {
  if (!path.startsWith('/')) return path; // an anchor on this page, or a full address
  if (LOCAL_ONLY.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}#`))) return path;
  const joined = `${PREFIX[lang]}${path}`;
  return joined.length > 1 && joined.endsWith('/') ? joined.slice(0, -1) : joined.replace(/^(\/(?:en|de))\/(#|\?)/, '$1$2');
}

// Pages that exist in Slovak only.
const LOCAL_ONLY = ['/ochrana-osobnych-udajov', '/porovnanie', '/admin', '/review', '/makler', '/mapper'];
