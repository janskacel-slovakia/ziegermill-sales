import { createClient } from '@supabase/supabase-js';
import { SHOW_SOLD_PRICE, type Unit } from '../_site/offer-format';

// The public price list read on the server (the pages are built with it, so search engines see the units).
// Same columns and rows as /api/units.
export async function getPublicUnits(): Promise<Unit[] | undefined> {
  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const { data, error } = await supabase
      .from('units')
      .select('id, name, unit_type, floor_number, rooms, interior_area, exterior_area, exterior_type, orientation, price, price_per_m2, status, walkthrough_url, floor_plan_pdf_url, detail_enabled')
      .in('status', ['available', 'reserved', 'sold'])
      .order('floor_number', { ascending: false })
      .order('id');
    if (error) throw error;
    // A sold unit's price is not shown (Jano, 2 Dec), so it does not leave the server with the page either.
    // A unit not switched on yet (units.detail_enabled, Jano 4 Dec 2026): no walkthrough and no floor plan leave the server,
    // nor the data that may still change (areas, rooms, the price; Jano 4 Dec: "Hide it too").
    return (data as Unit[])
      .map((u) => (u.detail_enabled ? u : { ...u, walkthrough_url: null, floor_plan_pdf_url: null, interior_area: null, exterior_area: null, exterior_type: null, rooms: null, price: null, price_per_m2: null }))
      .map((u) => (u.status === 'sold' && !SHOW_SOLD_PRICE ? { ...u, price: null, price_per_m2: null } : u)) as Unit[];
  } catch (e) {
    console.error('units', e);
    return undefined; // the browser then reads /api/units itself
  }
}
