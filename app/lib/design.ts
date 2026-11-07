// Where a unit's design stands (7 Nov 2026, Jano), apart from its sales status. Order = the usual way through.
export const DESIGN_STATUSES = ['unchecked', 'architect', 'adjust', 'sales', 'client_changes', 'construction'] as const;
export type DesignStatus = typeof DESIGN_STATUSES[number];
export const DESIGN_LABELS: Record<DesignStatus, { label: string; hint: string; color: string; bg: string }> = {
  unchecked:      { label: 'Nepreverené',              hint: 'pôdorys ešte nikto nekontroloval',                    color: '#6b7280', bg: '#f3f4f6' },
  architect:      { label: 'Čaká na architekta',       hint: 'otvorená otázka, bez odpovede sa nedá rozhodnúť',     color: '#3091b2', bg: '#e8f4f8' },
  adjust:         { label: 'Pôdorys na úpravu',        hint: 'dohodnutá alebo nutná zmena dispozície / plochy',     color: '#c2410c', bg: '#fff3e0' },
  sales:          { label: 'Pripravené na predaj',     hint: 'pôdorys, plochy a izbovosť sú konečné',              color: '#16a34a', bg: '#f0fdf4' },
  client_changes: { label: 'Klientske zmeny',          hint: 'predané, zapracúvajú sa zmeny kupujúceho',           color: '#7c3aed', bg: '#f5f3ff' },
  construction:   { label: 'Pripravené na realizáciu', hint: 'realizačný projekt jednotky je uzavretý',             color: '#04318c', bg: '#e6ebf5' },
};

// Review points name their units in free text ("BYT 01, BYT 02", "Ateliér 25, Ateliér 26", "A31"): -> unit ids (B01, A25 ...)
export function unitIdsIn(text: string | null | undefined): string[] {
  const out = new Set<string>();
  for (const m of (text || '').matchAll(/\b(byt|ateli[eé]r|a)\s*(\d{1,2})\b/gi))
    out.add((m[1].toLowerCase() === 'byt' ? 'B' : 'A') + m[2].padStart(2, '0'));
  return [...out];
}
