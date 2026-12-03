import { content, type Content } from './content';

// Proposed Slovak texts for the right-hand frame of /porovnanie (see lang.ts). The first round (review of 2 Dec 2026,
// docs/website-texts-review-2026-12-02.md) went live on 3 Dec: it is in content.ts now, so the proposal starts again
// equal to the live texts. A new proposal = overrides here, or Jano's edits on the page (table text_proposals).
export const proposalSK: Content = { ...content.SK };

// --- Jano's own edits on top of the proposal (page /porovnanie, table text_proposals) ---
// A text's key is its path in the Content object: "hero.lead", "history.paragraphs.1", "walk.places.3.name".

export function flatten(obj: unknown, prefix = '', out: Record<string, string> = {}): Record<string, string> {
  if (typeof obj === 'string') out[prefix] = obj;
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

export function withEdits(base: Content, edits: Record<string, string>): Content {
  const copy = structuredClone(base) as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(edits)) {
    const path = key.split('.');
    let at: Record<string, unknown> | undefined = copy;
    for (const step of path.slice(0, -1)) at = at?.[step] as Record<string, unknown> | undefined;
    const last = path[path.length - 1];
    if (at && typeof at[last] === 'string') at[last] = value; // only texts that exist; an old key is ignored
  }
  return copy as unknown as Content;
}
