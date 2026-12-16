'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Globe, Bot, Palette, TrendingUp, X, MessageCircle, Check } from 'lucide-react';

interface ServiciosProps {
  servicioExternoId?: string | null;
  onClearExterno?: () => void;
}

const serviciosData = [
  {
    id: '01',
    titulo: 'Auditoría de Fugas de Venta',
    resumen: 'Detectamos dónde pierdes clientes antes de invertir un peso en publicidad o sistemas.',
    Icono: Search,
    detalles: [
      'Evaluación real de atención como Cliente Incógnito en WhatsApp y llamadas.',
      'Revisión de visibilidad local en Google Maps y velocidad móvil.',
      'Análisis comparativo frente a tus 3 principales competidores en Oaxaca.',
      'Reporte ejecutivo con plan de acción prioritario en 5 días hábiles.',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el servicio 01: Auditoría de Fugas de Venta.',
  },
  {
    id: '02',
    titulo: 'Sistemas Web y Comercio Electrónico',
    resumen: 'Sitios corporativos, catálogos interactivos, tiendas en línea y motores de reservas ultrarrápidos.',
    Icono: Globe,
    detalles: [
      'Sitios corporativos que proyectan autoridad ante clientes e inversionistas.',
      'Catálogos autoadministrables (Google Sheets / Supabase) con cierre por WhatsApp.',
      'Tiendas en línea de marca sin comisiones abusivas de terceros.',
      'Sistemas de reservas y mapas interactivos de lotes o sucursales.',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el servicio 02: Sistemas Web y Comercio Electrónico.',
  },
  {
    id: '03',
    titulo: 'Automatización Comercial y CRM',
    resumen: 'Organiza tus prospectos, responde 24/7 con IA y evita que se enfríen tus cotizaciones.',
    Icono: Bot,
    detalles: [
      'Asistente virtual con IA conectado a tu inventario real.',
      'Embudos de seguimiento en WhatsApp Business sin perder tu número.',
      'Captura automática de leads en base de datos y alertas por correo.',
      'Tarjetas de fidelización digital QR para negocios recurrentes.',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el servicio 03: Automatización Comercial y CRM.',
  },
  {
    id: '04',
    titulo: 'Identidad de Marca (Branding)',
    resumen: 'Construimos una imagen sólida, memorable y profesional que justifique precios más altos.',
    Icono: Palette,
    detalles: [
      'Diseño de logotipo arquitectónico, versiones responsivas y monograma.',
      'Definición de paleta de colores ejecutiva y sistema tipográfico.',
      'Manual básico de identidad y plantillas editables para redes sociales.',
      'Rediseño y rescate visual para empresas tradicionales en expansión.',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el servicio 04: Identidad de Marca (Branding).',
  },
  {
    id: '05',
    titulo: 'Estrategia Digital y Escalamiento',
    resumen: 'Acompañamiento continuo, posicionamiento en Google y campañas enfocadas en retorno real.',
    Icono: TrendingUp,
    detalles: [
      'Optimización SEO local para dominar búsquedas en tu región.',
      'Configuración y gestión de Google Perfil de Negocio (Maps).',
      'Estructura de ofertas comerciales y guiones de cierre para equipos de venta.',
      'Tableros mensuales de métricas claras sin lenguaje técnico innecesario.',
    ],
    whatsappMsg: 'Hola KAANVA, me interesa el servicio 05: Estrategia Digital y Escalamiento.',
  },
];

export default function ServiciosSection({ servicioExternoId, onClearExterno }: ServiciosProps) {
  const [modalServicio, setModalServicio] = useState<(typeof serviciosData)[0] | null>(null);

  useEffect(() => {
    if (servicioExternoId) {
      const encontrado = serviciosData.find((s) => s.id === servicioExternoId);
      if (encontrado) setModalServicio(encontrado);
      if (onClearExterno) onClearExterno();
    }
  }, [servicioExternoId, onClearExterno]);

  return (
    <section id="servicios" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">
          Portafolio de Soluciones
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-mineral-white sm:text-4xl">
          Sistemas diseñados para vender
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-silver-sheen">
          Selecciona cualquier área para conocer los entregables detallados y solicitar una propuesta a la medida.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {serviciosData.map((srv, index) => {
          const IconoComp = srv.Icono;
          return (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setModalServicio(srv)}
              className="group cursor-pointer rounded-2xl border border-[#2D3640] bg-[#1A2026] p-6 transition hover:-translate-y-1.5 hover:border-gold-sheen hover:shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-extrabold text-gold-sheen">{srv.id}</span>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2D3640] bg-[#0C0F12] text-gold-sheen transition group-hover:scale-110 group-hover:border-gold-sheen">
                  <IconoComp className="h-5 w-5" />
                </div>
              </div>
              <h3 className="mt-5 text-lg font-bold text-mineral-white group-hover:text-[#E5B869]">
                {srv.titulo}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-silver-sheen">{srv.resumen}</p>
              <div className="mt-5 text-xs font-bold text-gold-sheen">
                Ver alcance y entregables →
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal Detallado del Servicio */}
      <AnimatePresence>
        {modalServicio && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative w-full max-w-lg rounded-2xl border border-gold-sheen/50 bg-[#14191F] p-6 text-slate-100 shadow-2xl"
            >
              <button
                onClick={() => setModalServicio(null)}
                className="absolute top-4 right-4 rounded-lg p-1.5 text-silver-sheen hover:bg-[#1A2026] hover:text-mineral-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="font-mono text-xs font-bold text-gold-sheen">
                SERVICIO {modalServicio.id}
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-mineral-white">{modalServicio.titulo}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{modalServicio.resumen}</p>

              <div className="mt-5 space-y-2.5 border-t border-[#2D3640] pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E5B869]">
                  ¿Qué incluye esta solución?
                </p>
                {modalServicio.detalles.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6F5E]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href={`https://whatsapp.com{encodeURIComponent(modalServicio.whatsappMsg)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E6F5E] py-3.5 text-xs font-bold uppercase tracking-wider text-mineral-white transition hover:bg-[#255A4C]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Solicitar este servicio por WhatsApp →</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
