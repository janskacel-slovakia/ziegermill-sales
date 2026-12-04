'use client';

import React, { useState } from 'react';
import { DESIGN_STATUSES, DESIGN_LABELS, DesignStatus } from '@/app/lib/design';
import { Unit, User, ST_LABELS, api, eur, fmt, StatusBadge, StageBadge, Card, Th, Drawer, Field, inputCls, btnPrimary, btnSoft, btnGrey, ErrorLine, customerName, dateTime } from './shared';

type Change = { id: number; field_name: string; old_value: string; new_value: string; changed_by: string; changed_at: string };

const NUM = ['rooms_count', 'interior_area', 'gallery_area', 'exterior_area', 'total_area', 'area_with_podium', 'price', 'sort_order'];

export default function Units({ user, units, reload, openDeal }: { user: User; units: Unit[]; reload: () => void; openDeal: (id: string) => void }) {
  const [edit, setEdit] = useState<Unit | null>(null);
  const [filter, setFilter] = useState('');
  const [dfilter, setDfilter] = useState('');
  const [err, setErr] = useState('');
  const isAdmin = user.role === 'admin';
  const shown = units.filter(u => (!filter || u.status === filter) && (!dfilter || u.design?.status === dfilter));
  const dcount = (s: string) => units.filter(u => u.is_public && u.design?.status === s).length;
  const setDesign = async (u: Unit, status: string) => {
    setErr('');
    try { await api(`/api/admin/units/${u.id}/design`, 'PATCH', { status }); reload(); } catch (e: any) { setErr(e.message); }
  };
  // the unit's detail page and 3D walkthrough on the website (Jano, 4 Dec 2026): one tick per unit, straight in the list
  const setDetail = async (u: Unit, on: boolean) => {
    setErr('');
    try { await api(`/api/admin/units/${u.id}`, 'PATCH', { detail_enabled: on }); reload(); } catch (e: any) { setErr(e.message); }
  };
  const count = (s: string) => units.filter(u => u.status === s && u.is_public).length;

  return (
    <>
      <Card title={<>Jednotky <span className="text-zm-muted font-normal">({units.filter(u => u.is_public).length} na webe, {units.filter(u => u.detail_enabled).length} s detailom)</span></>}
        actions={<>
          {['', 'available', 'reserved', 'sold'].map(s => (
            <button key={s} onClick={() => setFilter(s)} className={filter === s ? btnPrimary : btnGrey}>
              {s ? `${ST_LABELS[s].label} ${count(s)}` : 'Všetky'}
            </button>
          ))}
          <select value={dfilter} onChange={e => setDfilter(e.target.value)} className={`${inputCls} !w-auto !py-1 text-xs`} title="Stav projektu">
            <option value="">Projekt: všetky</option>
            {DESIGN_STATUSES.map(s => <option key={s} value={s}>{DESIGN_LABELS[s].label} ({dcount(s)})</option>)}
          </select>
          <button onClick={reload} className={btnSoft}>↻</button>
        </>}>
        <ErrorLine error={err} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="bg-zm-paper border-b border-zm-neutral">
              {['', 'Názov', 'NP', 'Typ', 'Izby', 'Interiér', 'Galéria', 'Ext.', 'Spolu', 'Cena', '€/m²', 'Stav', 'Detail', 'Projekt', ...(isAdmin ? ['Architekt'] : []), 'Obchod'].map(h => <Th key={h}>{h}</Th>)}
            </tr></thead>
            <tbody>
              {shown.map(u => (
                <tr key={u.id} onClick={() => setEdit(u)} className={`border-b border-zm-line hover:bg-zm-paper cursor-pointer ${u.is_public ? '' : 'opacity-40'}`}>
                  <td className="py-2 px-3 font-mono font-bold text-zm-ink">{u.id}</td>
                  <td className="py-2 px-3 font-medium whitespace-nowrap">{u.name}</td>
                  <td className="py-2 px-3 text-zm-dark">{u.floor_number}</td>
                  <td className="py-2 px-3 text-zm-muted text-xs">{u.layout || u.unit_type}</td>
                  <td className="py-2 px-3">{u.rooms}</td>
                  <td className="py-2 px-3 whitespace-nowrap">{fmt(u.interior_area)}</td>
                  <td className="py-2 px-3 whitespace-nowrap text-zm-muted">{u.gallery_area ? fmt(u.gallery_area) : ''}</td>
                  <td className="py-2 px-3 whitespace-nowrap text-zm-muted">{u.exterior_area ? fmt(u.exterior_area) : ''}</td>
                  <td className="py-2 px-3 whitespace-nowrap">{fmt(u.total_area)} m²</td>
                  <td className="py-2 px-3 font-bold whitespace-nowrap">{eur(u.price)}</td>
                  <td className="py-2 px-3 text-zm-muted text-xs whitespace-nowrap">{eur(u.price_per_m2)}</td>
                  <td className="py-2 px-3"><StatusBadge status={u.status} /></td>
                  <td className="py-2 px-3" onClick={e => isAdmin && e.stopPropagation()} title="Detail a 3D prehliadka na webe">
                    <input type="checkbox" checked={!!u.detail_enabled} disabled={!isAdmin} onChange={e => setDetail(u, e.target.checked)} />
                  </td>
                  <td className="py-2 px-3" onClick={e => isAdmin && e.stopPropagation()} title={u.design?.note || DESIGN_LABELS[u.design?.status || 'unchecked'].hint}>
                    {isAdmin ? <DesignSelect value={u.design?.status || 'unchecked'} onChange={s => setDesign(u, s)} /> : <DesignBadge status={u.design?.status || 'unchecked'} />}
                  </td>
                  {isAdmin && <td className="py-2 px-3" onClick={e => e.stopPropagation()}><ReviewChips points={u.review || []} /></td>}
                  <td className="py-2 px-3">
                    <div className="flex flex-wrap gap-1">
                      {u.deals.map(d => (
                        <button key={d.id} onClick={e => { e.stopPropagation(); openDeal(d.id); }} title={d.deal_customers?.map(c => customerName(c.customers)).join(', ')}>
                          <StageBadge stage={d.stage} />
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      {edit && <UnitEditor unit={edit} isAdmin={isAdmin} onClose={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} openDeal={openDeal} />}
    </>
  );
}

function UnitEditor({ unit, isAdmin, onClose, onSaved, openDeal }: { unit: Unit; isAdmin: boolean; onClose: () => void; onSaved: () => void; openDeal: (id: string) => void }) {
  const [d, setD] = useState<Record<string, any>>({ ...unit });
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<Change[] | null>(null);
  const [design, setDesignD] = useState<{ status: DesignStatus; note: string }>({ status: unit.design?.status || 'unchecked', note: unit.design?.note || '' });
  const set = (k: string, v: any) => setD(p => ({ ...p, [k]: v }));

  const save = async () => {
    setSaving(true); setErr('');
    const fields = isAdmin ? ['name', 'rooms', 'rooms_count', 'layout', 'view_type', 'orientation', 'interior_area', 'gallery_area', 'exterior_area',
      'exterior_type', 'total_area', 'area_with_podium', 'price', 'status', 'is_public', 'detail_enabled', 'description', 'walkthrough_url', 'sort_order'] : ['status'];
    const changes: Record<string, any> = {};
    for (const f of fields) {
      let v = d[f];
      if (NUM.includes(f)) v = v === '' || v == null ? null : Number(v);
      if (String(v ?? '') !== String((unit as any)[f] ?? '')) changes[f] = v === '' ? null : v;
    }
    try {
      if (Object.keys(changes).length) await api(`/api/admin/units/${unit.id}`, 'PATCH', changes);
      if (isAdmin && (design.status !== (unit.design?.status || 'unchecked') || design.note !== (unit.design?.note || '')))
        await api(`/api/admin/units/${unit.id}/design`, 'PATCH', design);
      onSaved();
    }
    catch (e: any) { setErr(e.message); }
    setSaving(false);
  };
  const txt = (k: string, label: string, wide = false) => (
    <Field label={label} wide={wide}><input className={inputCls} disabled={!isAdmin} value={d[k] ?? ''} onChange={e => set(k, e.target.value)} /></Field>
  );
  const num = (k: string, label: string) => (
    <Field label={label}><input type="number" step="0.01" className={inputCls} disabled={!isAdmin} value={d[k] ?? ''} onChange={e => set(k, e.target.value)} /></Field>
  );

  return (
    <Drawer title={<>{unit.id} · {unit.name}</>} onClose={onClose}>
      {!isAdmin && <p className="text-xs text-zm-muted bg-white border border-zm-neutral rounded-lg p-3">Ako maklér meníte stav jednotky. Cenu a plochy mení administrátor. Rezervácie a predaj najlepšie cez <b>Obchody</b> – stav jednotky sa nastaví sám.</p>}
      <div className="grid sm:grid-cols-2 gap-3 bg-white border border-zm-neutral rounded-xl p-4">
        <Field label="Stav">
          <select className={inputCls} value={d.status} onChange={e => set('status', e.target.value)}>
            {Object.entries(ST_LABELS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </Field>
        {num('price', 'Cena s DPH (€)')}
        {txt('name', 'Názov')}
        {txt('layout', 'Typ (klasická / loft)')}
        {txt('rooms', 'Izbovosť (text)')}
        {num('rooms_count', 'Počet izieb')}
        {txt('view_type', 'Výhľad')}
        {txt('orientation', 'Orientácia')}
        {num('interior_area', 'Interiér m²')}
        {num('gallery_area', 'Galéria m²')}
        {num('exterior_area', 'Exteriér m²')}
        {txt('exterior_type', 'Typ exteriéru')}
        {num('total_area', 'Spolu m² (cena/m²)')}
        {num('area_with_podium', 'Výmera s pódiom m²')}
        {txt('walkthrough_url', '3D prehliadka (URL)', true)}
        <Field label="Popis" wide><textarea rows={3} className={inputCls} disabled={!isAdmin} value={d.description ?? ''} onChange={e => set('description', e.target.value)} /></Field>
        {isAdmin && (
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input type="checkbox" checked={!!d.is_public} onChange={e => set('is_public', e.target.checked)} /> Zobraziť na webe
          </label>
        )}
        {isAdmin && (
          <label className="flex items-center gap-2 text-sm sm:col-span-2" title="Vypnuté: jednotka je v cenníku s cenou a nápisom Pripravujeme, bez detailu a 3D prehliadky.">
            <input type="checkbox" checked={!!d.detail_enabled} onChange={e => set('detail_enabled', e.target.checked)} /> Detail a 3D prehliadka na webe (hotová jednotka)
          </label>
        )}
      </div>
      <div className="bg-white border border-zm-neutral rounded-xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-zm-muted">Projekt</h3>
        <Field label="Stav projektu">
          {isAdmin ? <DesignSelect value={design.status} onChange={s => setDesignD(p => ({ ...p, status: s }))} wide />
            : <DesignBadge status={design.status} />}
          <span className="block text-xs text-zm-muted mt-1">{DESIGN_LABELS[design.status].hint}</span>
        </Field>
        <Field label="Čo treba doriešiť">
          <textarea rows={3} className={inputCls} disabled={!isAdmin} value={design.note} onChange={e => setDesignD(p => ({ ...p, note: e.target.value }))} />
        </Field>
        {unit.design?.updated_by && <p className="text-[11px] text-zm-muted">Naposledy {unit.design.updated_by}, {dateTime(unit.design.updated_at!)}</p>}
        {(unit.review || []).length > 0 && (
          <div className="space-y-1">
            <span className="block text-[11px] font-bold text-zm-dark uppercase tracking-wider">Pripomienky architekta</span>
            {unit.review.map(p => (
              <a key={p.n} href={`/review?p=${p.n}`} target="_blank" rel="noreferrer" className="flex items-start gap-2 text-sm hover:underline">
                <ReviewChip p={p} /><span className={`${p.important ? 'font-bold' : ''} ${p.status === 'done' ? 'text-zm-muted' : ''}`}>{p.title}</span>
              </a>
            ))}
          </div>
        )}
      </div>
      <ErrorLine error={err} />
      <div className="flex gap-2">
        <button onClick={save} disabled={saving} className={btnPrimary}>{saving ? 'Ukladám…' : 'Uložiť'}</button>
        <button onClick={onClose} className={btnGrey}>Zrušiť</button>
        <button onClick={async () => setHistory((await api(`/api/admin/units/${unit.id}`)).history)} className={`${btnGrey} ml-auto`}>História zmien</button>
      </div>
      {unit.deals.length > 0 && (
        <div className="bg-white border border-zm-neutral rounded-xl p-4 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zm-muted">Obchody</h3>
          {unit.deals.map(dl => (
            <button key={dl.id} onClick={() => openDeal(dl.id)} className="flex items-center gap-2 text-sm hover:underline">
              <StageBadge stage={dl.stage} /> {dl.deal_customers?.map(c => customerName(c.customers)).join(', ') || '(bez klienta)'}
            </button>
          ))}
        </div>
      )}
      {history && (
        <div className="bg-white border border-zm-neutral rounded-xl overflow-hidden">
          {history.length === 0 ? <p className="p-4 text-sm text-zm-muted">Žiadne zmeny.</p> : (
            <table className="w-full text-sm"><tbody>
              {history.map(h => (
                <tr key={h.id} className="border-b border-zm-line">
                  <td className="px-3 py-2 text-xs text-zm-muted whitespace-nowrap">{dateTime(h.changed_at)}</td>
                  <td className="px-3 py-2 font-mono text-xs">{h.field_name}</td>
                  <td className="px-3 py-2 text-xs"><span className="text-red-600">{h.old_value || '—'}</span> → <span className="text-green-700">{h.new_value || '—'}</span></td>
                  <td className="px-3 py-2 text-xs text-zm-muted">{h.changed_by}</td>
                </tr>
              ))}
            </tbody></table>
          )}
        </div>
      )}
    </Drawer>
  );
}

// Design status (7 Nov 2026): a coloured drop-down for the admin, a badge for the agent.
function DesignSelect({ value, onChange, wide }: { value: DesignStatus; onChange: (s: DesignStatus) => void; wide?: boolean }) {
  const st = DESIGN_LABELS[value] || DESIGN_LABELS.unchecked;
  return (
    <select value={value} onChange={e => onChange(e.target.value as DesignStatus)}
      className={`${wide ? 'w-full px-3 py-2 text-sm' : 'px-2 py-0.5 text-[11px]'} rounded-full font-bold border-0 cursor-pointer`}
      style={{ background: st.bg, color: st.color }}>
      {DESIGN_STATUSES.map(s => <option key={s} value={s} style={{ color: '#231f20', background: '#fff' }}>{DESIGN_LABELS[s].label}</option>)}
    </select>
  );
}

function DesignBadge({ status }: { status: DesignStatus }) {
  const st = DESIGN_LABELS[status] || DESIGN_LABELS.unchecked;
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap" style={{ background: st.bg, color: st.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.color }} />{st.label}
    </span>
  );
}

// The architect's review points naming the unit: the not-done ones as numbers in their status colour (as on /review)
const RV: Record<string, { bg: string; fg: string; label: string }> = {
  open: { bg: '#ffa62b', fg: '#231f20', label: 'otvorené' }, answered: { bg: '#3091b2', fg: '#fff', label: 'zodpovedané' },
  agreed: { bg: '#04318c', fg: '#fff', label: 'dohodnuté' }, done: { bg: '#8a8f7c', fg: '#fff', label: 'hotové' },
};
function ReviewChip({ p }: { p: Unit['review'][number] }) {
  const c = RV[p.status] || RV.open;
  return <span className={`inline-flex items-center justify-center min-w-6 h-6 px-1 rounded-full text-[11px] shrink-0 ${p.important ? 'font-black ring-2 ring-red-600' : 'font-bold'}`}
    style={{ background: c.bg, color: c.fg }}>{p.n}{p.important ? '!' : ''}</span>;
}
function ReviewChips({ points }: { points: Unit['review'] }) {
  const live = points.filter(p => p.status !== 'done');
  return (
    <div className="flex flex-wrap gap-1">
      {live.map(p => <a key={p.n} href={`/review?p=${p.n}`} target="_blank" rel="noreferrer" title={`${p.n}. ${p.title} (${RV[p.status]?.label})`}><ReviewChip p={p} /></a>)}
    </div>
  );
}
