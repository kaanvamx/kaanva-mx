'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Wifi, Target } from 'lucide-react';

const razones = [
  {
    titulo: 'Cero tecnicismos, 100 % claridad',
    desc: 'Sabes exactamente qué construimos, cuánto cuesta y cómo recupera tu inversión.',
    Icono: Target,
  },
  {
    titulo: 'Sin rentas abusivas ni ataduras',
    desc: 'Eres dueño de tu código, tu dominio y tu base de datos desde el primer día.',
    Icono: ShieldCheck,
  },
  {
    titulo: 'Velocidad pensada para celular',
    desc: 'Sistemas ligeros que cargan al instante incluso con señal limitada en carretera o costa.',
    Icono: Wifi,
  },
  {
    titulo: 'Diagnóstico antes de gastar',
    desc: 'Auditamos tu negocio real durante 5 días antes de proponer una inversión mayor.',
    Icono: Cpu,
  },
];

const empresas = [
  { nombre: 'Punto Gráfico', logo: '/logos/punto-grafico.png', giro: 'Diseño e Impresión' },
  { nombre: 'Veeñuusavi', logo: '/logos/veenuusavi.png', giro: 'Bienes Raíces' },
  { nombre: 'Ruta de Hongos Mixteca', logo: '/logos/ruta-hongos.png', giro: 'Ecoturismo' },
  { nombre: 'Ñuu México', logo: '/logos/nuu-mexico.png', giro: 'Identidad & Cultura' },
  { nombre: 'Laboratorios de la Mixteca', logo: '/logos/laboratorios-mixteca.png', giro: 'Salud & Análisis' },
];

export default function LogosMarquee({ onOpenModal }: { onOpenModal: () => void }) {
  const filaDuplicada = [...empresas, ...empresas, ...empresas];

  return (
    <>
      <section className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
            Nuestro Diferenciador
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
            ¿Por qué deberías elegirnos?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {razones.map((r, i) => {
            const IconoComp = r.Icono;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-[#2D3640] bg-[#1A2026] p-5"
              >
                <IconoComp className="h-6 w-6 text-gold-sheen" />
                <h3 className="mt-3 text-sm font-bold text-mineral-white">{r.titulo}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silver-sheen">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-14 rounded-2xl border border-gold-sheen/50 bg-gradient-to-r from-[#1A2026] via-[#222933] to-[#1A2026] p-8 text-center shadow-2xl"
        >
          <h3 className="text-2xl font-extrabold text-mineral-white sm:text-3xl">
            Eleva tu negocio con herramientas digitales
          </h3>
          <p className="mt-2 text-sm text-[#E5B869]">
            Diseñamos experiencias que generan resultados reales
          </p>
          <button
            onClick={onOpenModal}
            className="mt-5 rounded-xl bg-gold-sheen px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0C0F12] transition hover:bg-[#d9a64c]"
          >
            Comenzar ahora →
          </button>
        </motion.div>
      </section>

      <section className="relative z-10 overflow-hidden border-y border-[#2D3640] bg-[#0E1216] py-14">
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-2xl font-extrabold text-mineral-white sm:text-3xl">
            Hemos ayudado a digitalizar a empresas
          </h2>
        </div>

        <div className="relative mt-8 flex overflow-hidden">
          <motion.div
            animate={{ x: ['-33.33%', '0%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 22 }}
            className="flex shrink-0 gap-6 pr-6"
          >
            {filaDuplicada.map((emp, idx) => (
              <div
                key={`r1-${idx}`}
                className="flex h-20 w-56 items-center gap-3 rounded-xl border border-[#2D3640] bg-[#1A2026]/80 px-4"
              >
                <img src={emp.logo} alt={emp.nombre} className="h-10 w-10 rounded object-contain bg-white/5 p-1" />
                <div>
                  <p className="text-xs font-bold text-mineral-white">{emp.nombre}</p>
                  <p className="text-[10px] text-silver-sheen">{emp.giro}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative mt-4 flex overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-33.33%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 24 }}
            className="flex shrink-0 gap-6 pr-6"
          >
            {filaDuplicada.map((emp, idx) => (
              <div
                key={`r2-${idx}`}
                className="flex h-20 w-56 items-center gap-3 rounded-xl border border-[#2D3640] bg-[#14191F] px-4"
              >
                <img src={emp.logo} alt={emp.nombre} className="h-10 w-10 rounded object-contain bg-white/5 p-1" />
                <div>
                  <p className="text-xs font-bold text-slate-200">{emp.nombre}</p>
                  <p className="text-[10px] text-gold-sheen">{emp.giro}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
