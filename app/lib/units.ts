import { createClient } from '@supabase/supabase-js';
import type { Unit } from '../_site/offer-format';

// The public price list read on the server (the pages are built with it, so search engines see the units).
// Same columns and rows as /api/units.
export async function getPublicUnits(): Promise<Unit[] | undefined> {
  try {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
    const { data, error } = await supabase
      .from('units')
      .select('id, name, unit_type, floor_number, rooms, interior_area, exterior_area, exterior_type, orientation, price, price_per_m2, status, walkthrough_url, floor_plan_pdf_url')
      .in('status', ['available', 'reserved', 'sold'])
      .order('floor_number', { ascending: false })
      .order('id');
    if (error) throw error;
    return data as Unit[];
  } catch (e) {
    console.error('units', e);
    return undefined; // the browser then reads /api/units itself
  }
}
