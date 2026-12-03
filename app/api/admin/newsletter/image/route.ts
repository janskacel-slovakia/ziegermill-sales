import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin, requireUser, storageName } from '@/app/lib/admin-auth';

// A picture for a designed newsletter. E-mails can only show pictures that sit at a public address, so they go into the
// public bucket 'newsletter' (pictures only, 5 MB each). POST { file_name } -> a one-time upload link for the browser
// and the address to put into the e-mail's <img src>.
export async function POST(req: NextRequest) {
  const user = await requireUser('admin');
  if (user instanceof NextResponse) return user;
  const { file_name } = await req.json().catch(() => ({}));
  if (!/\.(jpe?g|png|gif|webp)$/i.test(String(file_name || ''))) return NextResponse.json({ error: 'Obrázok musí byť JPG, PNG alebo GIF.' }, { status: 400 });
  const sb = getSupabaseAdmin();
  const { data, error } = await sb.storage.from('newsletter').createSignedUploadUrl(storageName(file_name));
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ path: data.path, token: data.token, url: sb.storage.from('newsletter').getPublicUrl(data.path).data.publicUrl });
}
