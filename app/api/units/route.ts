import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// 13 Oct 2026: the 3D selector on 3d.ziegermill.sk (Cloudflare R2) reads the prices from here - a public, read-only list
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60, s-maxage=60',
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );

  const { data, error } = await supabase
    .from('units')
    .select('id, name, unit_type, floor_number, rooms, interior_area, exterior_area, exterior_type, orientation, price, price_per_m2, status, walkthrough_url, floor_plan_pdf_url, detail_enabled')
    .in('status', ['available', 'reserved', 'sold'])
    .order('floor_number', { ascending: false })
    .order('id');

  if (error) return NextResponse.json({ error: error.message }, { status: 500, headers: CORS });
  // A unit not switched on yet (units.detail_enabled, Jano 4 Dec 2026) has no detail page and no walkthrough: its links stay here,
  // and so does what may still change while it is being finished - areas, rooms, the price (Jano, 4 Dec: "on PRIPRAVUJEME lines
  // don't show any data about the flat that may change (especially interior size").
  const rows = (data ?? []).map((u) => (u.detail_enabled ? u : { ...u, walkthrough_url: null, floor_plan_pdf_url: null, interior_area: null, exterior_area: null, exterior_type: null, rooms: null, price: null, price_per_m2: null }));
  return NextResponse.json(rows, { headers: CORS });
}