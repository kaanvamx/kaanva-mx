'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import ConsultaModal from '@/components/ConsultaModal';
import LogosMarquee from '@/components/LogosMarquee';
import ServiciosSection from '@/components/ServiciosSection';
import AuditoriaYPlanes from '@/components/AuditoriaYPlanes';
import NosotrosYContacto from '@/components/NosotrosYContacto';

const palabrasRotativas = [
  'Sitios web',
  'Catálogos automatizados',
  'Menús digitales',
  'Logos e identidad',
];

const serviciosAcceso = [
  { id: '01', titulo: 'Auditoría de Fugas de Venta' },
  { id: '02', titulo: 'Sistemas Web y Comercio Electrónico' },
  { id: '03', titulo: 'Automatización Comercial y CRM' },
  { id: '04', titulo: 'Identidad de Marca (Branding)' },
  { id: '05', titulo: 'Estrategia Digital' },
];

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [servicioActivo, setServicioActivo] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % palabrasRotativas.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const irAServicio = (id: string) => {
    setServicioActivo(id);
    const el = document.getElementById('servicios');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0C0F12] pb-20 text-slate-100">
      <Navbar onOpenModal={() => setModalOpen(true)} />
      <ConsultaModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* 1. SECCIÓN INICIO (HERO CON GRECAS ANIMADAS) */}
      <section id="inicio" className="relative overflow-hidden pt-28 pb-20 px-4 sm:px-6">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="greca" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M0 30H20V10H40V50H60" fill="none" stroke="#C8963E" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#greca)" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block rounded-full border border-[#C8963E]/40 bg-[#C8963E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#C8963E]">
              Oaxaca • Estrategia & Tecnología Comercial
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-6xl">
              Somos el elemento que transforma tu marca en{' '}
              <span className="block h-14 text-[#C8963E] sm:h-16">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                    className="inline-block"
                  >
                    {palabrasRotativas[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
              Modernizamos y automatizamos la atención con estrategia que convierte visitantes en clientes.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-xl bg-[#C8963E] px-6 py-3.5 text-sm font-bold text-[#0C0F12] shadow-lg transition hover:bg-[#d9a64c]"
              >
                Agendar consulta →
              </button>
              <a
                href="#servicios"
                className="rounded-xl border border-[#2D3640] bg-[#1A2026] px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#C8963E]"
              >
                Explorar servicios
              </a>
            </div>
          </motion.div>

          {/* 5 Botones de Acceso Rápido a Servicios */}
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {serviciosAcceso.map((srv) => (
              <button
                key={srv.id}
                onClick={() => irAServicio(srv.id)}
                className="group rounded-xl border border-[#2D3640] bg-[#1A2026]/90 p-4 text-left transition hover:-translate-y-1 hover:border-[#C8963E]"
              >
                <span className="font-mono text-xs font-bold text-[#C8963E]">{srv.id}</span>
                <p className="mt-1 text-xs font-semibold text-slate-200 group-hover:text-white">
                  {srv.titulo}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. POR QUÉ ELEGIRNOS + SEPARADOR + CINTILLA DE LOGOS */}
      <LogosMarquee onOpenModal={() => setModalOpen(true)} />

      {/* 3. NOSOTROS */}
      <NosotrosYContacto soloNosotros />

      {/* 4. PORTAFOLIO DE SERVICIOS CON MODALES */}
      <ServiciosSection
        servicioExternoId={servicioActivo}
        onClearExterno={() => setServicioActivo(null)}
      />

      {/* 5. AUDITORÍA 5 DÍAS Y PLANES ESTILO CANTERA */}
      <AuditoriaYPlanes />

      {/* 6. CONTACTO DIRECTO */}
      <NosotrosYContacto soloContacto />

      {/* PIE DE PÁGINA FIJO */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#2D3640] bg-[#0C0F12]/95 px-4 py-2.5 text-[11px] text-slate-400 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="font-medium text-slate-300">
            <strong className="text-[#C8963E]">KAANVA</strong> Consultoría Digital • Hablamos claro. Generamos resultados.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>kaanvamx@gmail.com</span>
            <span>WhatsApp: 953 128 5659</span>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#C8963E]">Instagram</a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#C8963E]">Facebook</a>
            <a href="/privacidad" className="hover:text-white">Privacidad</a>
            <a href="/terminos" className="hover:text-white">Términos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
