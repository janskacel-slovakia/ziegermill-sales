'use client';

import { useEffect, useState } from 'react';
import type { Unit } from './offer-format';

export * from './offer-format';

// The public price list: the server hands it over with the page (`initial`, see app/lib/units.ts); without it the
// browser reads /api/units.
export function useUnits(initial?: Unit[]) {
  const [units, setUnits] = useState<Unit[]>(initial ?? []);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>(initial ? 'ready' : 'loading');

  useEffect(() => {
    if (initial) return;
    let alive = true;
    fetch('/api/units')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        if (!alive) return;
        if (!Array.isArray(data)) throw new Error('units: not a list');
        setUnits(data);
        setState('ready');
      })
      .catch((e) => { console.error(e); if (alive) setState('error'); });
    return () => { alive = false; };
  }, [initial]);

  return { units, state };
}
