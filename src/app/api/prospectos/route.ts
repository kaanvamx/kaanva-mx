import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { nombre, telefono, empresa, sector, necesidad, origen } = body;

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      await fetch(`${supabaseUrl}/rest/v1/prospectos_kaanva`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          nombre,
          telefono,
          empresa,
          sector,
          necesidad: necesidad || '',
          origen: origen || 'Web KAANVA',
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error guardando prospecto en Supabase:', error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const clave = searchParams.get('clave');

  if (!clave || clave !== process.env.ADMIN_PANEL_PASSWORD) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: 'Faltan variables de Supabase' }, { status: 500 });
  }

  const res = await fetch(
    `${supabaseUrl}/rest/v1/prospectos_kaanva?select=*&order=creado_en.desc&limit=100`,
    {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      cache: 'no-store',
    }
  );

  const data = await res.json();
  return NextResponse.json({ prospectos: data });
}
