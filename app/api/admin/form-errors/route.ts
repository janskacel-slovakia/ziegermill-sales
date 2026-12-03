import { NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser } from '@/app/lib/admin-auth';

// The last failures of the website forms (table form_errors), for the admin's "Kontakty z webu".
export async function GET() {
  const user = await requireUser();
  if (user instanceof NextResponse) return user;
  const { data, error } = await getSupabaseAdmin().from('form_errors').select('*').order('created_at', { ascending: false }).limit(50);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data || []);
}
