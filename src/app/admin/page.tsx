'use client';

import { useState } from 'react';
import { Lock, RefreshCw, MessageCircle } from 'lucide-react';

interface Prospecto {
  id: string;
  nombre: string;
  telefono: string;
  empresa: string;
  sector: string;
  necesidad: string;
  origen: string;
  creado_en: string;
}

export default function AdminProspectosPage() {
  const [clave, setClave] = useState('');
  const [autenticado, setAutenticado] = useState(false);
  const [prospectos, setProspectos] = useState<Prospecto[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const cargarProspectos = async (password: string) => {
    setCargando(true);
    setError('');
    try {
      const res = await fetch(`/api/prospectos?clave=${encodeURIComponent(password)}`);
      if (!res.ok) {
        setError('Contraseña incorrecta');
        setAutenticado(false);
        return;
      }
      const data = await res.json();
      setProspectos(data.prospectos || []);
      setAutenticado(true);
    } catch {
      setError('Error al conectar con el servidor');
    } finally {
      setCargando(false);
    }
  };

  if (!autenticado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0C0F12] px-4 text-slate-100">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            cargarProspectos(clave);
          }}
          className="w-full max-w-sm rounded-2xl border border-[#2D3640] bg-[#1A2026] p-6 shadow-2xl"
        >
          <Lock className="mx-auto h-8 w-8 text-gold-sheen" />
          <h1 className="mt-3 text-center text-lg font-extrabold text-mineral-white">Panel Privado KAANVA</h1>
          <input
            type="password"
            placeholder="Contraseña de administrador"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            className="mt-4 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2.5 text-sm text-mineral-white focus:border-gold-sheen focus:outline-none"
          />
          {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={cargando}
            className="mt-4 w-full rounded-xl bg-gold-sheen py-2.5 text-xs font-extrabold uppercase text-[#0C0F12]"
          >
            {cargando ? 'Verificando...' : 'Entrar al panel'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0C0F12] px-4 py-12 text-slate-100 sm:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-mineral-white">Prospectos Registrados ({prospectos.length})</h1>
            <p className="text-xs text-silver-sheen">Leads capturados desde KAANVA.mx</p>
          </div>
          <button
            onClick={() => cargarProspectos(clave)}
            className="flex items-center gap-2 rounded-lg border border-[#2D3640] bg-[#1A2026] px-4 py-2 text-xs font-bold text-gold-sheen"
          >
            <RefreshCw className="h-4 w-4" /> Actualizar
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#2D3640] bg-[#1A2026]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#2D3640] bg-[#14191F] text-silver-sheen">
              <tr>
                <th className="p-3.5">Fecha</th>
                <th className="p-3.5">Nombre / Empresa</th>
                <th className="p-3.5">Sector</th>
                <th className="p-3.5">Necesidad</th>
                <th className="p-3.5">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2D3640]">
              {prospectos.map((p) => (
                <tr key={p.id} className="hover:bg-[#14191F]/60">
                  <td className="p-3.5 text-silver-sheen">{new Date(p.creado_en).toLocaleDateString('es-MX')}</td>
                  <td className="p-3.5">
                    <p className="font-bold text-mineral-white">{p.nombre}</p>
                    <p className="text-[#E5B869]">{p.empresa} • {p.telefono}</p>
                  </td>
                  <td className="p-3.5 text-slate-300">{p.sector}</td>
                  <td className="p-3.5 max-w-xs text-slate-300">{p.necesidad || '—'}</td>
                  <td className="p-3.5">
                    <a
                      href={`https://api.whatsapp.com/send?phone=52${p.telefono.replace(/\D/g, '')}&text=${encodeURIComponent(`Hola ${p.nombre}, soy de KAANVA Consultoría Digital respecto a ${p.empresa}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2E6F5E] px-3 py-1.5 font-bold text-mineral-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
