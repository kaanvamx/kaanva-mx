'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

interface Proyecto {
  id: string;
  titulo: string;
  categoria: string;
  descripcion: string;
  url_demo: string;
  resultado_metrica: string;
}

const proyectosRespaldo: Proyecto[] = [
  {
    id: '1',
    titulo: 'Veeñuusavi Bienes Raíces',
    categoria: 'Catálogo Inmobiliario + Automatización',
    descripcion: 'Portafolio digital de propiedades y terrenos en Oaxaca con fichas compartibles y cierre directo por WhatsApp.',
    url_demo: 'https://veenuusavi.com',
    resultado_metrica: 'Inventario autoadministrable 24/7',
  },
  {
    id: '2',
    titulo: 'Ruta de Hongos Mixteca',
    categoria: 'Web Editorial & Turismo Regenerativo',
    descripcion: 'Plataforma cultural y de expediciones micológicas en la Mixteca Alta con identidad territorial y tienda de marca.',
    url_demo: 'https://rutadehongosmixteca.com.mx',
    resultado_metrica: 'Posicionamiento turístico nacional e internacional',
  },
  {
    id: '3',
    titulo: 'Punto Gráfico Oaxaca',
    categoria: 'Identidad & Presencia Digital',
    descripcion: 'Modernización visual y estructura comercial para soluciones de impresión y diseño publicitario.',
    url_demo: 'https://vercel.app',
    resultado_metrica: 'Optimización de atención y cotización rápida',
  },
];

export default function ProyectosCarrusel() {
  const [proyectos, setProyectos] = useState<Proyecto[]>(proyectosRespaldo);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const cargarProyectos = async () => {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (!url || !key) return;

      const supabase = createClient(url, key);
      const { data } = await supabase
        .from('proyectos_kaanva')
        .select('*')
        .eq('activo', true)
        .order('orden', { ascending: true });

      if (data && data.length > 0) setProyectos(data);
    };
    cargarProyectos();
  }, []);

  const siguiente = () => setIndice((prev) => (prev + 1) % proyectos.length);
  const anterior = () => setIndice((prev) => (prev - 1 + proyectos.length) % proyectos.length);

  const actual = proyectos[indice];

  return (
    <section id="proyectos" className="border-y border-white/10 bg-[#0A0D12] py-20 px-4 sm:px-6">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
              Casos Reales en Operación
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
              Proyectos construidos por KAANVA
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={anterior}
              aria-label="Proyecto anterior"
              className="rounded-xl border border-white/15 bg-white/5 p-3 text-mineral-white transition hover:border-gold-sheen hover:text-gold-sheen"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={siguiente}
              aria-label="Siguiente proyecto"
              className="rounded-xl border border-white/15 bg-white/5 p-3 text-mineral-white transition hover:border-gold-sheen hover:text-gold-sheen"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tarjeta Principal con Vista Previa en Vivo */}
        <motion.div
          key={actual.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-10 grid grid-cols-1 gap-8 rounded-3xl border border-white/15 bg-obsidian-card p-6 shadow-2xl lg:grid-cols-12 lg:p-8"
        >
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-gold-sheen/15 px-3 py-1 text-xs font-bold text-[#E5B869]">
                {actual.categoria}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold text-mineral-white">{actual.titulo}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{actual.descripcion}</p>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-300">
                <Award className="h-4 w-4 shrink-0 text-cyber-jade" />
                <span>{actual.resultado_metrica}</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-mono text-xs text-silver-sheen">
                0{indice + 1} / 0{proyectos.length}
              </span>
              <a
                href={actual.url_demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-sheen px-5 py-3 text-xs font-extrabold text-black transition hover:bg-[#dfa94b]"
              >
                <span>Visitar Sitio en Vivo</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Marco de Vista Previa Interactiva */}
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-obsidian-void lg:col-span-7">
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0D1117] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              <span className="ml-2 truncate font-mono text-[11px] text-silver-sheen">
                {actual.url_demo}
              </span>
            </div>
            <div className="relative h-[300px] w-full bg-slate-900">
              <iframe
                src={actual.url_demo}
                title={actual.titulo}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
