'use client';
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from 'react';
import { useLang } from './lang';
import { area, detailUrl, hasDetail, orientation, price, roomsOf, unitName, walkUrl, useUnits, SHOW_SOLD_PRICE, type Unit, type UnitStatus } from './offer';

type SortKey = 'name' | 'floor' | 'area' | 'exterior' | 'rooms' | 'orientation' | 'price';
type Sort = { key: SortKey; dir: 1 | -1 };
const SORT_KEYS: SortKey[] = ['name', 'floor', 'area', 'exterior', 'rooms', 'orientation', 'price'];

const sortValue: Record<SortKey, (u: Unit) => string | number> = {
  name: (u) => u.id,
  floor: (u) => u.floor_number,
  area: (u) => u.interior_area ?? 0,
  exterior: (u) => u.exterior_area ?? 0,
  rooms: (u) => roomsOf(u) ?? 0,
  orientation: (u) => u.orientation ?? '',
  price: (u) => u.price ?? 0,
};

// Figma "Status tabulka": Voľný / Rezervovaný / Predaný. The border is 1 px in the table, 2 px on the mobile cards.
export const badge: Record<UnitStatus, string> = {
  available: 'border-zm-green bg-zm-green/10 text-zm-green',
  reserved: 'border-zm-amber bg-[#feedd5] text-zm-amber',
  sold: 'border-zm-dark/10 bg-zm-dark/10 text-zm-dark',
};
const badgeBox = 'whitespace-nowrap px-[10px] py-[6px] text-[14px] font-bold leading-[1.2]';

// The table's columns (design: 200 / 80 / 130 / 100 / 100 / 100 px, 20 px apart), then the price, the status and the two buttons.
// Every track is sized without looking at its content, so the rows (one grid each) line up.
const grid =
  'grid items-center gap-x-[6px] xl:gap-x-5 grid-cols-[minmax(100px,200px)_minmax(72px,80px)_minmax(116px,130px)_minmax(70px,100px)_minmax(90px,100px)_minmax(86px,100px)_minmax(88px,1fr)_108px_114px]';

const focus = 'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black';
const select = `h-[42px] w-full cursor-pointer appearance-none rounded-none bg-white pl-3 pr-10 text-[14px] font-bold leading-[1.1] tracking-[-0.28px] text-black lg:text-[16px] lg:tracking-[-0.32px] ${focus}`;
const btn3d = 'flex h-[44px] min-w-[62px] items-center justify-center border-3 border-zm-dark px-4 text-[18px] font-bold uppercase leading-none tracking-[-0.54px] text-zm-dark transition-colors hover:bg-zm-dark hover:text-white';
// a unit whose detail page is not switched on yet: this label stands where its buttons would be (Jano, 4 Dec 2026)
const preparing = 'flex h-[44px] items-center whitespace-nowrap text-[14px] leading-none text-zm-dark/70';
const MOBILE_FIRST = 15; // the mobile design lists 15 cards, then "Načítať ďalších N"

function Toggle({ value, on, onClick, label }: { value: number; on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" aria-pressed={on} aria-label={`${label} ${value}`} onClick={onClick}
      className={`flex size-10 items-center justify-center text-[14px] font-bold leading-none tracking-[-0.42px] transition-colors lg:size-[42px] lg:text-[16px] lg:tracking-[-0.48px] ${focus} ${on ? 'bg-zm-dark text-white' : 'bg-white text-black hover:bg-white/60'}`}>
      {value}
    </button>
  );
}

function Chevron() {
  return <img src="/site/chevron-down.svg" alt="" width={24} height={24} className="pointer-events-none absolute right-3 top-[9px] size-6" />;
}

// Figma "ponuka byvania - tabulka" (a table in one white card) and "Mobile - ponuka byvania - tabulka" (one card per unit).
export default function OfferTable({ initial }: { initial?: Unit[] }) {
  const { lang, t, href } = useLang();
  const { units, state } = useUnits(initial);
  const o = t.offer;

  const [floors, setFloors] = useState<number[]>([]);
  const [rooms, setRooms] = useState<number[]>([]);
  const [status, setStatus] = useState<UnitStatus | ''>('');
  const [sort, setSort] = useState<Sort>({ key: 'name', dir: 1 });
  const [all, setAll] = useState(false); // mobile: the cards after the first 15

  const floorChoices = useMemo(() => [...new Set(units.map((u) => u.floor_number))].sort((a, b) => a - b), [units]);
  const roomChoices = useMemo(() => [...new Set(units.map(roomsOf).filter((n): n is number => n !== null))].sort((a, b) => a - b), [units]);

  const rows = useMemo(() => {
    const get = sortValue[sort.key];
    return units
      .filter((u) => (!floors.length || floors.includes(u.floor_number)) && (!rooms.length || rooms.includes(roomsOf(u) ?? -1)) && (!status || u.status === status))
      .sort((a, b) => {
        const x = get(a), y = get(b);
        const c = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
        return (c || a.id.localeCompare(b.id)) * sort.dir;
      });
  }, [units, floors, rooms, status, sort]);

  const flip = (list: number[], v: number) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const filtered = floors.length > 0 || rooms.length > 0 || status !== '';
  const reset = () => { setFloors([]); setRooms([]); setStatus(''); };
  const rest = rows.length - MOBILE_FIRST;
  const moreLabel = o.more[rest === 1 ? 0 : rest < 5 ? 1 : 2].replace('{n}', String(rest));

  const head = (key: SortKey, icon = true) => {
    const active = sort.key === key;
    return (
      <div role="columnheader" aria-sort={active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
        <button type="button" onClick={() => setSort({ key, dir: active && sort.dir === 1 ? -1 : 1 })}
          className="flex max-w-full items-center gap-1 whitespace-nowrap text-[14px] font-medium capitalize text-zm-dark">
          <span className={`truncate ${active ? '' : 'opacity-70'}`}>{o.cols[key]}</span>
          {icon && <img src="/site/chevron-selector-vertical.svg" alt="" width={12} height={12} className="size-3 shrink-0" />}
        </button>
      </div>
    );
  };

  const label = 'text-[12px] leading-[1.1] text-black lg:text-[14px]';
  const group = 'flex min-w-0 flex-1 flex-col gap-2 lg:flex-none lg:gap-1';
  const soldPrice = (u: Unit) => (SHOW_SOLD_PRICE ? <s className="opacity-40">{price(u.price, lang)}</s> : null);
  const note = 'text-[16px] text-zm-dark';
  const notes = (
    <>
      {state === 'loading' && <p className={note}>{o.loading}</p>}
      {state === 'error' && <p role="alert" className={`${note} font-bold`}>{o.error}</p>}
      {state === 'ready' && rows.length === 0 && (
        <p className={note}>
          {o.empty}{' '}
          {filtered && <button type="button" onClick={reset} className="font-bold underline">{o.reset}</button>}
        </p>
      )}
    </>
  );
  const hasNote = state !== 'ready' || rows.length === 0;

  return (
    <div className="lg:bg-white">
      {/* Filters */}
      <div className="flex flex-col gap-4 bg-zm-neutral p-5 lg:flex-row lg:items-start lg:gap-16 lg:p-6">
        <div className="flex gap-4 lg:contents">
          <div className={group} role="group" aria-label={o.filterFloor}>
            <span className={label}>{o.filterFloor}</span>
            <div className="flex min-h-10 flex-wrap gap-1 lg:min-h-[42px] lg:flex-nowrap">
              {floorChoices.map((f) => <Toggle key={f} value={f} label={o.filterFloor} on={floors.includes(f)} onClick={() => setFloors((l) => flip(l, f))} />)}
            </div>
          </div>
          <div className={group} role="group" aria-label={o.filterRooms}>
            <span className={label}>{o.filterRooms}</span>
            <div className="flex min-h-10 flex-wrap gap-1 lg:min-h-[42px] lg:flex-nowrap">
              {roomChoices.map((r) => <Toggle key={r} value={r} label={o.filterRooms} on={rooms.includes(r)} onClick={() => setRooms((l) => flip(l, r))} />)}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:w-[195px] lg:gap-1">
          <label htmlFor="zm-offer-status" className={label}>{o.filterStatus}</label>
          <div className="relative">
            <select id="zm-offer-status" value={status} onChange={(e) => setStatus(e.target.value as UnitStatus | '')} className={select}>
              <option value="">{o.all}</option>
              <option value="available">{o.status.available}</option>
              <option value="reserved">{o.status.reserved}</option>
              <option value="sold">{o.status.sold}</option>
            </select>
            <Chevron />
          </div>
        </div>
        {/* Mobile only: the table's column heads do the sorting on desktop */}
        <div className="flex flex-col gap-2 lg:hidden">
          <label htmlFor="zm-offer-sort" className={label}>{o.sortBy}</label>
          <div className="relative">
            <select id="zm-offer-sort" value={sort.key} onChange={(e) => setSort({ key: e.target.value as SortKey, dir: 1 })} className={select}>
              {SORT_KEYS.map((k) => <option key={k} value={k}>{o.cols[k]}</option>)}
            </select>
            <Chevron />
          </div>
        </div>
      </div>

      {/* Desktop: the table */}
      <div className="hidden px-4 pb-[37px] pt-8 lg:block xl:px-8">
        <div role="table" aria-label={o.title} aria-busy={state === 'loading'}>
          <div role="rowgroup">
            <div role="row" className={`${grid} h-[44px] border-b-2 border-zm-dark`}>
              {head('name', false)}
              {head('floor')}
              {head('area')}
              {head('exterior')}
              {head('rooms')}
              {head('orientation')}
              {head('price')}
              <div role="columnheader"><span className="sr-only">{o.filterStatus}</span></div>
              <div role="columnheader"><span className="sr-only">{o.detail}</span></div>
            </div>
          </div>
          <div role="rowgroup">
            {rows.map((u) => {
              const sold = u.status === 'sold';
              const name = unitName(u, lang, t);
              const walk = walkUrl(u, lang); // "3D" is the unit's own walkthrough (Jano, 2 Dec); no button without one
              return (
                <div key={u.id} role="row" className={`${grid} h-[64px] border-b border-zm-dark/10 text-[16px] text-zm-dark`}>
                  <div role="cell" className="truncate font-bold uppercase">{name}</div>
                  <div role="cell">{u.floor_number}</div>
                  {/* a unit still being finished shows nothing that may change: no areas, no rooms, no price (Jano, 4 Dec 2026) */}
                  <div role="cell">{hasDetail(u) ? area(u.interior_area, lang) : ''}</div>
                  <div role="cell">{hasDetail(u) ? area(u.exterior_area, lang) : ''}</div>
                  <div role="cell">{hasDetail(u) ? roomsOf(u) ?? '-' : ''}</div>
                  <div role="cell">{orientation(u, t)}</div>
                  <div role="cell" className="whitespace-nowrap font-bold">{!hasDetail(u) ? '' : sold ? soldPrice(u) ?? '-' : price(u.price, lang)}</div>
                  <div role="cell" className="flex justify-end xl:pr-3">
                    <span className={`border ${badgeBox} ${badge[u.status] ?? badge.sold}`}>{o.status[u.status] ?? u.status}</span>
                  </div>
                  <div role="cell" className="flex justify-end gap-2">
                    {!sold && (hasDetail(u) ? (
                      <>
                        {walk && <a href={walk} aria-label={`3D – ${o.walk}: ${name}`} className={btn3d}>3D</a>}
                        <a href={href(detailUrl(u.id))} aria-label={`${o.detail}: ${name}`} className="flex size-[44px] items-center justify-center bg-zm-dark transition-colors hover:bg-black">
                          <img src="/site/arrow-right.svg" alt="" width={24} height={24} className="size-6" />
                        </a>
                      </>
                    ) : <span className={preparing}>{o.preparing}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {hasNote && <div className="py-10">{notes}</div>}
        <p className="py-6 text-[14px] leading-[1.4] text-zm-dark/80">{o.priceNote} {o.visualNote}</p>
      </div>

      {/* Mobile: one card per unit */}
      <div className="mt-8 lg:hidden">
        <ul className="flex flex-col gap-4" aria-label={o.title}>
          {(all ? rows : rows.slice(0, MOBILE_FIRST)).map((u) => {
            const sold = u.status === 'sold';
            const name = unitName(u, lang, t);
            const walk = walkUrl(u, lang);
            const facts: [string, React.ReactNode][] = hasDetail(u) ? [
              [o.cols.floor, u.floor_number], [o.cols.rooms, roomsOf(u) ?? '-'], [o.cols.orientation, orientation(u, t)],
              [o.cols.area, area(u.interior_area, lang)], [o.cols.exterior, area(u.exterior_area, lang)],
            ] : [[o.cols.floor, u.floor_number], [o.cols.orientation, orientation(u, t)]];
            return (
              <li key={u.id} className="bg-white p-4">
                <div className="flex min-h-[33px] items-center justify-between gap-3">
                  <h2 className="text-[18px] font-bold leading-[1.1] text-black">{name}</h2>
                  <span className={`border-2 ${badgeBox} ${badge[u.status] ?? badge.sold}`}>{o.status[u.status] ?? u.status}</span>
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-3">
                  {facts.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-[7px]">
                      <dt className="text-[12px] leading-[1.1] text-black/70">{k}</dt>
                      <dd className="text-[14px] leading-[1.2] text-black">{v}</dd>
                    </div>
                  ))}
                </dl>
                {sold ? (
                  SHOW_SOLD_PRICE && <p className="mt-4 text-[16px] font-bold leading-[1.25] text-black">{soldPrice(u)}</p>
                ) : (
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="whitespace-nowrap text-[16px] font-bold leading-none text-black">{hasDetail(u) ? price(u.price, lang) : ''}</p>
                    {hasDetail(u) ? (
                      <div className="flex gap-2">
                        {walk && <a href={walk} aria-label={`3D – ${o.walk}: ${name}`} className={btn3d}>3D</a>}
                        <a href={href(detailUrl(u.id))} aria-label={`${o.detail}: ${name}`}
                          className="flex h-[44px] items-center gap-[13px] bg-zm-dark px-[17px] text-[16px] font-bold uppercase leading-none text-white">
                          {o.detailShort}
                          <img src="/site/arrow-right.svg" alt="" width={24} height={24} className="size-6" />
                        </a>
                      </div>
                    ) : <span className={preparing}>{o.preparing}</span>}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {hasNote && <div className="bg-white p-4">{notes}</div>}
        {!all && rest > 0 && (
          <button type="button" onClick={() => setAll(true)}
            className={`mt-8 flex h-16 w-full items-center justify-between bg-zm-dark px-[18px] text-[18px] font-bold uppercase leading-none tracking-[-0.36px] text-white ${focus}`}>
            {moreLabel}
            <img src="/site/arrow-down.svg" alt="" width={24} height={24} className="size-6" />
          </button>
        )}
        <p className="mt-6 text-[13px] leading-[1.4] text-black/80">{o.priceNote} {o.visualNote}</p>
      </div>
    </div>
  );
}
