'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, MapPin, Gauge, BarChart3, CheckCircle2, MessageCircle } from 'lucide-react';

const pilaresAuditoria = [
  {
    id: 'incognito',
    titulo: 'Cliente Incógnito',
    Icono: UserCheck,
    descripcion:
      'Evaluamos cómo responde tu equipo por WhatsApp, llamadas y redes sociales: tiempos de respuesta, claridad de precios, seguimiento y fugas reales de cierre.',
  },
  {
    id: 'maps',
    titulo: 'Google Maps Local',
    Icono: MapPin,
    descripcion:
      'Revisamos si tu empresa aparece cuando un cliente busca tus servicios en tu ciudad, calidad de fotografías, reseñas, horarios y facilidad para llegar.',
  },
  {
    id: 'velocidad',
    titulo: 'Velocidad Web',
    Icono: Gauge,
    descripcion:
      'Medimos cuánto tarda en abrir tu página actual en datos móviles, errores en celular, enlaces rotos y fricciones que hacen que el visitante abandone.',
  },
  {
    id: 'competencia',
    titulo: 'Competencia Directa',
    Icono: BarChart3,
    descripcion:
      'Comparamos tu oferta digital frente a tus 3 competidores principales para detectar ventajas rápidas y oportunidades donde puedes liderar el mercado.',
  },
];

const planes = [
  {
    nivel: 'NIVEL 01 • ENTRADA',
    nombre: 'Diagnóstico Ejecutivo',
    precio: '$3,500 MXN',
    nota: 'Pago único • 100 % bonificable en Nivel 02',
    descripcion: 'Claridad total sobre dónde estás perdiendo ventas antes de construir o invertir más.',
    beneficios: [
      'Auditoría completa de 4 pilares en 5 días hábiles',
      'Evaluación real de atención por WhatsApp',
      'Reporte visual de hallazgos y fugas detectadas',
      'Hoja de ruta priorizada con costos exactos',
    ],
    whatsappMsg: 'Hola KAANVA, quiero contratar el Nivel 01: Diagnóstico Ejecutivo ($3,500 MXN).',
    destacado: false,
  },
  {
    nivel: 'NIVEL 02 • CIMIENTOS',
    nombre: 'Sistema Digital de Ventas',
    precio: 'Desde $8,500 MXN',
    nota: 'Pago único • Sin rentas mensuales abusivas',
    descripcion: 'Tu plataforma web, catálogo o sistema automatizado listo para captar y cerrar clientes.',
    beneficios: [
      'Sitio Web Corporativo, Catálogo o Mapa Interactivo',
      'Conexión directa a WhatsApp con mensajes prellenados',
      'Panel autoadministrable (Google Sheets / Supabase)',
      'Optimización SEO local y capacitación completa',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el Nivel 02: Sistema Digital de Ventas.',
    destacado: true,
  },
  {
    nivel: 'NIVEL 03 • CRECIMIENTO',
    nombre: 'Escala y Acompañamiento',
    precio: 'Desde $6,500 MXN / mes',
    nota: 'Iguala estratégica mensual • Sin plazos forzosos',
    descripcion: 'Dirección comercial continua, automatización avanzada y expansión de mercado.',
    beneficios: [
      'Asistente Virtual con IA 24/7 y CRM comercial',
      'Gestión de posicionamiento en Google y campañas',
      'Optimización continua de conversión y métricas',
      'Soporte técnico prioritario y mejoras mensuales',
    ],
    whatsappMsg: 'Hola KAANVA, quiero información sobre el Nivel 03: Escala y Acompañamiento.',
    destacado: false,
  },
];

export default function AuditoriaYPlanes() {
  const [pilarActivo, setPilarActivo] = useState(pilaresAuditoria[0]);

  return (
    <>
      <section id="auditoria" className="border-y border-[#2D3640] bg-[#0E1216] py-20 px-4 sm:px-6">
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
                Metodología de Rescate Comercial
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
                Auditoría de Fugas en 5 Días
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Antes de rediseñar o gastar en anuncios, analizamos tu operación real desde los ojos de tu cliente. Explora los 4 pilares que revisamos:
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {pilaresAuditoria.map((pilar) => {
                  const IconoComp = pilar.Icono;
                  const activo = pilarActivo.id === pilar.id;
                  return (
                    <button
                      key={pilar.id}
                      onClick={() => setPilarActivo(pilar)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                        activo
                          ? 'border-gold-sheen bg-[#1A2026] text-mineral-white shadow-lg'
                          : 'border-[#2D3640] bg-[#14191F] text-silver-sheen hover:border-slate-500'
                      }`}
                    >
                      <IconoComp className={`h-5 w-5 ${activo ? 'text-gold-sheen' : 'text-slate-500'}`} />
                      <span className="mt-2 text-xs font-bold">{pilar.titulo}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={pilarActivo.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 rounded-2xl border border-[#2D3640] bg-[#1A2026] p-5"
              >
                <h3 className="text-sm font-bold text-[#E5B869]">{pilarActivo.titulo}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {pilarActivo.descripcion}
                </p>
              </motion.div>
            </div>

            <div className="rounded-2xl border-2 border-gold-sheen bg-gradient-to-b from-[#1A2026] to-[#12161B] p-7 shadow-2xl lg:col-span-5">
              <span className="inline-block rounded-full bg-gold-sheen/20 px-3 py-1 text-[11px] font-bold uppercase text-[#E5B869]">
                100 % Bonificable
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-mineral-white">Diagnóstico Completo</h3>
              <p className="mt-1 text-3xl font-black text-gold-sheen">$3,500 MXN</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Entrega garantizada en <strong>5 días hábiles</strong>. Si decides implementar tu sistema digital con nosotros, descontamos íntegros los $3,500 MXN de tu proyecto.
              </p>
              <a
                href={`https://whatsapp.com{encodeURIComponent(
                  'Hola KAANVA, quiero solicitar la Auditoría de 5 Días ($3,500 MXN bonificables).'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-sheen py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0C0F12] transition hover:bg-[#d9a64c]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar Auditoría de 5 Días →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="planes" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
            Esquema de Trabajo Transparente
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
            Tres niveles para escalar tu empresa
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-silver-sheen">
            Avanza a tu ritmo: desde el diagnóstico inicial hasta la construcción y operación de tu ecosistema comercial.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {planes.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col justify-between rounded-2xl border p-7 shadow-xl ${
                plan.destacado
                  ? 'border-gold-sheen bg-gradient-to-b from-[#202730] to-[#151A20]'
                  : 'border-[#2D3640] bg-[#1A2026]'
              }`}
            >
              <div>
                <span className="font-mono text-[11px] font-bold tracking-wider text-gold-sheen">
                  {plan.nivel}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-mineral-white">{plan.nombre}</h3>
                <p className="mt-3 text-2xl font-black text-mineral-white">{plan.precio}</p>
                <p className="mt-1 text-[11px] font-semibold text-[#E5B869]">{plan.nota}</p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">{plan.descripcion}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#2D3640] pt-5">
                  {plan.beneficios.map((ben, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6F5E]" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://whatsapp.com{encodeURIComponent(plan.whatsappMsg)}`}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-extrabold uppercase tracking-wider transition ${
                  plan.destacado
                    ? 'bg-gold-sheen text-[#0C0F12] hover:bg-[#d9a64c]'
                    : 'bg-[#2E6F5E] text-mineral-white hover:bg-[#255A4C]'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Elegir este nivel →</span>
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}