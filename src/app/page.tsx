'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  Layers,
  MapPin,
  QrCode,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import QuantumOS from '@/components/QuantumOS';
import QuantumCoreHero from '@/components/QuantumCoreHero';
import ConsultaModal from '@/components/ConsultaModal';
import Escena3DSpline from '@/components/Escena3DSpline';
import ProyectosCarrusel from '@/components/ProyectosCarrusel';
import ServiciosSection from '@/components/ServiciosSection';
import AuditoriaYPlanes from '@/components/AuditoriaYPlanes';

export default function HomeInteractivo() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [giroSeleccionado, setGiroSeleccionado] = useState('Inmobiliaria / Terrenos');
  const [extras, setExtras] = useState<string[]>(['Catálogo / Web Dinámica']);

  const toggleExtra = (item: string) => {
    setExtras((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const generarMensajeCotizacion = () => {
    const texto = `Hola KAANVA, probé su cotizador interactivo.\n• Giro: ${giroSeleccionado}\n• Módulos de interés: ${extras.join(', ')}\nMe gustaría recibir una propuesta.`;
    return `https://whatsapp.com{encodeURIComponent(texto)}`;
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent relative pb-24 text-slate-100 selection:bg-gold-sheen selection:text-black">
      <Navbar onOpenModal={() => setModalAbierto(true)} />
      <QuantumOS onOpenModal={() => setModalAbierto(true)} />
      <ConsultaModal isOpen={modalAbierto} onClose={() => setModalAbierto(false)} />

      {/* 1. HERO INTERACTIVO CON ESCENARIO 3D */}
      <section className="relative z-10 relative px-4 pt-28 pb-20 sm:px-6 lg:pt-36">
        <div className="pointer-events-none absolute top-20 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#2E6F5E]/25 via-gold-sheen/15 to-transparent blur-3xl" />

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyber-jade/35 bg-navajas-deep/80 text-cyber-jade px-4 py-1.5 text-xs font-semibold text-[#E5B869]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ingeniería Comercial & Sistemas Web Interactivos</span>
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-mineral-white sm:text-6xl">
              Transformamos empresas en{' '}
              <span className="bg-gradient-to-r from-[#E5B869] via-mineral-white to-cyber-jade bg-clip-text text-transparent">
                máquinas digitales de venta.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-silver-sheen">
              Olvídate de páginas estáticas que nadie lee. Construimos plataformas dinámicas, mapas interactivos, catálogos conectados a WhatsApp y automatización con IA en Oaxaca.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setModalAbierto(true)}
                className="group flex items-center gap-2 rounded-xl bg-gold-sheen px-6 py-4 text-sm font-extrabold text-[#07090D] shadow-lg shadow-gold-sheen/20 transition hover:scale-105 hover:bg-[#dfa94b]"
              >
                <span>Agendar Diagnóstico</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#proyectos"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-bold text-mineral-white backdrop-blur-md transition hover:border-gold-sheen/60 hover:bg-white/10"
              >
                Ver Proyectos en Vivo
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <QuantumCoreHero />
          </div>
        </div>
      </section>

      {/* 2. BENTO GRID INTERACTIVO */}
      <section id="ecosistema" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
            Ecosistema Modular
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
            Tecnología interactiva adaptada a tu negocio
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border obsidian-card hover:border-cyber-jade/50 hover:shadow-glow-jade p-8 md:col-span-7"
          >
            <MapPin className="h-8 w-8 text-gold-sheen" />
            <h3 className="mt-4 text-2xl font-bold text-mineral-white">
              Mapas Interactivos de Lotes & Catálogos en Vivo
            </h3>
            <p className="mt-2 text-sm text-silver-sheen">
              Tus clientes tocan cada terreno en vista satelital, ven medidas y precios actualizados desde Google Sheets o Supabase y apartan por WhatsApp al instante.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-navajas-deep/80 border border-cyber-jade/30 px-3 py-1 text-xs font-bold text-cyber-jade">● Disponible</span>
              <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-400">● Apartado</span>
              <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-400">● Vendido</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#161D29] to-[#0F131A] p-8 md:col-span-5"
          >
            <QrCode className="h-8 w-8 text-cyber-jade" />
            <h3 className="mt-4 text-xl font-bold text-mineral-white">
              Tarjetas de Fidelización Digital QR
            </h3>
            <p className="mt-2 text-sm text-silver-sheen">
              Sistema propio sin rentas mensuales para cafeterías, pizzerías y comercios. Escanea desde el celular del cajero y suma sellos al instante.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border obsidian-card hover:border-cyber-jade/50 hover:shadow-glow-jade p-8 md:col-span-5"
          >
            <MessageSquare className="h-8 w-8 text-[#E5B869]" />
            <h3 className="mt-4 text-xl font-bold text-mineral-white">
              Asistente Virtual con IA 24/7
            </h3>
            <p className="mt-2 text-sm text-silver-sheen">
              Responde precios, disponibilidad y dudas frecuentes conectado directamente a tu inventario real antes de transferir el cierre a tu WhatsApp.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-tr from-[#11161F] via-[#15221E] to-[#11161F] p-8 md:col-span-7"
          >
            <Layers className="h-8 w-8 text-cyber-jade" />
            <h3 className="mt-4 text-2xl font-bold text-mineral-white">
              Sitios Web Corporativos & Tiendas de Alta Velocidad
            </h3>
            <p className="mt-2 text-sm text-silver-sheen">
              Diseño editorial personalizado, animaciones fluidas, pasarelas de pago (Mercado Pago / Stripe) y posicionamiento SEO local en Google.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3. CARRUSEL DINÁMICO DE PROYECTOS (SUPABASE) */}
      <ProyectosCarrusel />

      {/* 4. SERVICIOS Y AUDITORÍA / PLANES */}
      <ServiciosSection />
      <AuditoriaYPlanes />

      {/* 5. COTIZADOR INTERACTIVO EN TIEMPO REAL */}
      <section id="cotizador" className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-gold-sheen/40 bg-obsidian-card p-8 shadow-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
            Configurador Rápido
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-mineral-white sm:text-3xl">
            Arma tu solución digital en 15 segundos
          </h2>

          <p className="mt-6 text-xs font-bold uppercase text-silver-sheen">1. Selecciona tu giro:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              'Inmobiliaria / Terrenos',
              'Comercio / Restaurante',
              'Hotel / Turismo',
              'Empresa / Servicios',
            ].map((giro) => (
              <button
                key={giro}
                onClick={() => setGiroSeleccionado(giro)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                  giroSeleccionado === giro
                    ? 'border-gold-sheen bg-gold-sheen text-black'
                    : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                }`}
              >
                {giro}
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs font-bold uppercase text-silver-sheen">
            2. Elige los módulos que necesitas:
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[
              'Catálogo / Web Dinámica',
              'Mapa Interactivo de Lotes',
              'Tarjeta de Fidelización QR',
              'Asistente Virtual con IA',
              'Pasarela de Pagos en Línea',
              'Auditoría de Fugas (5 Días)',
            ].map((mod) => {
              const activo = extras.includes(mod);
              return (
                <button
                  key={mod}
                  onClick={() => toggleExtra(mod)}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-left text-xs font-semibold transition ${
                    activo
                      ? 'border-emerald-500 bg-emerald-500/15 text-mineral-white'
                      : 'border-white/10 bg-white/5 text-silver-sheen hover:border-white/25'
                  }`}
                >
                  <span>{mod}</span>
                  <CheckCircle2
                    className={`h-4 w-4 ${activo ? 'text-cyber-jade' : 'text-slate-600'}`}
                  />
                </button>
              );
            })}
          </div>

          <a
            href={generarMensajeCotizacion()}
            target="_blank"
            rel="noreferrer"
            className="mt-8 flex w-full items-center justify-center rounded-xl bg-emerald-600 py-4 text-sm font-extrabold text-mineral-white transition hover:bg-emerald-500"
          >
            Recibir Cotización Personalizada por WhatsApp →
          </a>
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="relative z-10 border-t border-white/10 bg-[#05070A] px-6 py-10 text-center text-xs text-silver-sheen">
        <p className="font-semibold text-slate-300">
          KAANVA Consultoría Digital • Hablamos claro. Generamos resultados.
        </p>
        <div className="mt-3 flex justify-center gap-6">
          <a href="/privacidad" className="hover:text-gold-sheen">Aviso de Privacidad</a>
          <a href="/terminos" className="hover:text-gold-sheen">Términos y Condiciones</a>
          <a href="/admin" className="hover:text-gold-sheen">Acceso Admin</a>
        </div>
      </footer>
    </div>
  );
}
