'use client';

import { useState } from 'react';
import { Cpu, Sparkles } from 'lucide-react';

interface Escena3DProps {
  splineUrl?: string;
}

export default function Escena3DSpline({
  splineUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL || '',
}: Escena3DProps) {
  const [cargar3D, setCargar3D] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#141922] via-[#0E1218] to-[#090B0F] p-5 shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[11px] text-slate-300">ENTORNO INTERACTIVO • OAXACA</span>
        </div>
        <Cpu className="h-4 w-4 text-gold-sheen" />
      </div>

      <div className="relative mt-4 flex h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080A0E]">
        {splineUrl && cargar3D ? (
          <iframe
            src={splineUrl}
            frameBorder="0"
            width="100%"
            height="100%"
            className="h-full w-full"
            title="Modelo 3D Interactivo KAANVA"
          />
        ) : (
          <div className="flex flex-col items-center px-6 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-gold-sheen/40 bg-gradient-to-tr from-gold-sheen/20 to-emerald-500/20 shadow-inner">
              <Sparkles className="h-10 w-10 text-[#E5B869] animate-pulse" />
            </div>
            <p className="mt-4 text-sm font-bold text-mineral-white">Arquitectura Digital & 3D Web</p>
            <p className="mt-1 text-xs text-silver-sheen">
              Optimizado para carga ultrarrápida en datos móviles
            </p>
            {splineUrl && (
              <button
                onClick={() => setCargar3D(true)}
                className="mt-4 rounded-xl border border-gold-sheen bg-gold-sheen/15 px-4 py-2 text-xs font-bold text-[#E5B869] transition hover:bg-gold-sheen hover:text-black"
              >
                Activar Modelo 3D Interactivo
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-[11px] text-silver-sheen">Tiempo de Carga</p>
          <p className="text-lg font-black text-[#E5B869]">&lt; 1.0 seg</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-[11px] text-silver-sheen">Conversión Activa</p>
          <p className="text-lg font-black text-emerald-400">WhatsApp + IA</p>
        </div>
      </div>
    </div>
  );
}
