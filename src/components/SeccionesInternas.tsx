"use client";
import React, { useState } from "react";
import { SITE_CONFIG, SeccionId } from "./config/site";

export const SERVICIOS_DATA = [
  {
    id: "diagnostico",
    titulo: "Diagnóstico de Fugas de Venta",
    icono: "/brand/srv-estrategia-rayo.png",
    resumen: "Auditoría ejecutiva en 5 días para detectar dónde pierdes clientes hoy.",
    detalle: "Diagnóstico ejecutivo en 5 días donde evaluamos tu atención al cliente, visibilidad en Google Maps, velocidad web y competencia para entregarte un plan exacto de mejora.",
    subitems: [
      "Prueba real de cliente incógnito en WhatsApp y redes",
      "Radiografía completa de posicionamiento en Google Maps",
      "Medición de velocidad móvil y fugas de conversión",
    ],
    waMensaje: "Hola KAANVA, me interesa cotizar el servicio de Auditoría de Fugas de Venta para mi marca.",
  },
  {
    id: "sistemas-web",
    titulo: "Sistemas Web y Comercio Electrónico",
    icono: "/brand/srv-capas-web.png",
    resumen: "Sitios funcionales, estéticos y diseñados a la medida para vender.",
    detalle: "Sitios funcionales, estéticos y diseñados a la medida de tu negocio, que convierten visitantes en clientes.",
    subitems: [
      "Sitios corporativos: Presencia digital profesional que proyecta autoridad y capta prospectos 24/7.",
      "Tiendas en línea de marca: Catálogos autoadministrables con carrito y cobro seguro con tarjeta o SPEI.",
      "Marketplaces: Plataformas multi-vendedor para conectar comercios o productores en un mismo ecosistema.",
      "Sistemas de reservas: Agendamiento en tiempo real para hoteles, cabañas o tours sin pagar altas comisiones.",
    ],
    waMensaje: "Hola KAANVA, me interesa cotizar el servicio de Sitio Web para mi marca.",
  },
  {
    id: "automatizacion",
    titulo: "Automatización Comercial y CRM",
    icono: "/brand/srv-comunidad-crm.png",
    resumen: "WhatsApp Business profesional, embudos y seguimiento automático.",
    detalle: "Implementación de WhatsApp Business profesional, embudos de seguimiento (CRM) y respuestas rápidas para aprovechar cada oportunidad de venta.",
    subitems: [
      "Configuración profesional de WhatsApp Business API / Multiagente",
      "Embudos visuales de ventas para no perder ningún prospecto",
      "Respuestas automáticas inteligentes y catálogos interactivos",
    ],
    waMensaje: "Hola KAANVA, me interesa cotizar el servicio de Automatización Comercial para mi marca.",
  },
  {
    id: "branding",
    titulo: "Identidad de Marca (Branding)",
    icono: "/brand/srv-identidad-marca.png",
    resumen: "Logotipos, papelería y guías visuales que proyectan confianza.",
    detalle: "Diseño y rediseño de logotipos, papelería y lineamientos visuales sobrios que proyectan confianza ante turistas, inversionistas y compradores exigentes, creando una guía sólida que fortalecerá la percepción de tu marca en cualquier medio.",
    subitems: [
      "Diseño o rediseño de logotipo vectorial escalable",
      "Manual de identidad visual, paleta cromática y tipografía",
      "Kit gráfico listo para redes sociales, papelería y señalética",
    ],
    waMensaje: "Hola KAANVA, me interesa cotizar el servicio de Branding o Logotipo para mi marca.",
  },
  {
    id: "estrategia",
    titulo: "Estrategia Digital",
    icono: "/brand/srv-chat-atencion.png",
    resumen: "Posicionamiento, análisis de competencia y universo verbal único.",
    detalle: "Diseñamos estrategias digitales que transforman tus metas en resultados tangibles y conectan auténticamente con tu público. Analizamos tus objetivos, contexto y competencia para definir la personalidad, tono y universo verbal único de tu marca.",
    subitems: [
      "Investigación profunda de mercado, competencia y cliente ideal",
      "Definición de tono de comunicación y universo verbal",
      "Plan de acción comercial orientado a retorno de inversión",
    ],
    waMensaje: "Hola KAANVA, me interesa cotizar el servicio de Estrategia Digital para mi marca.",
  },
];
const AUDITORIA_PILARES = [
  { id: "incognito", titulo: "Cliente Incógnito", subtitulo: "Prueba real en WhatsApp y Redes", descripcion: "Escribimos y llamamos pidiendo informes como un cliente real. Medimos tiempos de respuesta, calidad de atención y seguimiento para detectar prospectos perdidos." },
  { id: "maps", titulo: "Google Maps", subtitulo: "Radiografía en Google y Mapas", descripcion: "Evaluamos cómo apareces cuando un turista, inversionista o comprador busca tu giro: reseñas, horarios, fotografías vigentes y enlaces directos." },
  { id: "velocidad", titulo: "Velocidad Web", subtitulo: "Análisis de Velocidad y Conversión", descripcion: "Revisamos tu sitio o redes desde celular con datos móviles: velocidad de carga, claridad de oferta y dependencia de comisiones a plataformas de terceros." },
  { id: "competencia", titulo: "Competencia", subtitulo: "Comparativa contra 2 Competidores", descripcion: "Contrastamos tu tiempo de respuesta, facilidad de reserva/cotización y presentación visual frente a 2 negocios similares de tu región." },
];

interface Props {
  seccionActiva: SeccionId;
  servicioDetalle: (typeof SERVICIOS_DATA)[0] | null;
  setServicioDetalle: (s: (typeof SERVICIOS_DATA)[0] | null) => void;
}

export default function SeccionesInternas({ seccionActiva, servicioDetalle, setServicioDetalle }: Props) {
  const [pilarActivo, setPilarActivo] = useState(AUDITORIA_PILARES[0]);
  const [cNombre, setCNombre] = useState("");
  const [cTel, setCTel] = useState("");
  const [cEmpresa, setCEmpresa] = useState("");
  const [cSector, setCSector] = useState(SITE_CONFIG.sectoresFormulario[0]);
  const [cNecesidad, setCNecesidad] = useState("");
  const [cEnviado, setCEnviado] = useState(false);

  const enviarFormContacto = (e: React.FormEvent) => {
    e.preventDefault();
    setCEnviado(true);
    const msg = `Hola KAANVA, solicito diagnóstico comercial:\n• Nombre: ${cNombre}\n• WhatsApp: ${cTel}\n• Empresa: ${cEmpresa}\n• Sector: ${cSector}\n• Necesidad: ${cNecesidad || "Diagnóstico integral"}`;
    setTimeout(() => {
      window.open(SITE_CONFIG.waLink(msg), "_blank", "noopener,noreferrer");
      setCEnviado(false);
    }, 900);
  };

  return (
    <>
      {seccionActiva === "servicios" && (
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#D8B46C]">PORTAFOLIO DE SOLUCIONES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Sistemas diseñados para vender</h2>
            <p className="text-sm sm:text-base text-[#A3A8BD] max-w-2xl">Selecciona cualquier área para conocer los entregables detallados y solicitar una propuesta a la medida.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICIOS_DATA.map((srv) => (
              <button key={srv.id} onClick={() => setServicioDetalle(srv)} className="group text-left p-6 rounded-3xl bg-[#0B0F1F]/90 hover:bg-[#131936] border border-[#D8B46C]/35 hover:border-[#1ED796] transition-all hover:-translate-y-1.5 shadow-xl flex flex-col justify-between gap-5 cursor-pointer">
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#05060E] border border-[#1ED796]/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <img src={srv.icono} alt={srv.titulo} className="w-11 h-11 object-contain animate-float-slow" />
                  </div>
                  <h3 className="text-xl font-bold text-[#F4F5F4] group-hover:text-[#1ED796] transition">{srv.titulo}</h3>
                  <p className="text-sm text-[#A3A8BD] leading-relaxed">{srv.resumen}</p>
                </div>
                <span className="text-xs font-mono font-bold text-[#D8B46C] group-hover:text-[#1ED796]">Abrir ficha detallada →</span>
              </button>
            ))}
          </div>
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#131936] to-[#0B0F1F] border border-[#1ED796]/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-[#F4F5F4]">¿No sabes por dónde empezar?</h3>
              <p className="text-sm text-[#A3A8BD] max-w-xl">Comienza con el diagnóstico de 5 días. Detectamos dónde se escapan tus clientes hoy y trazamos una hoja de ruta clara sin compromisos forzosos.</p>
            </div>
            <a href={SITE_CONFIG.waLink("Hola KAANVA, quiero platicar sobre mi negocio para saber por dónde empezar.")} target="_blank" rel="noopener noreferrer" className="shrink-0 px-6 py-3.5 rounded-2xl bg-[#1ED796] text-[#05060E] font-extrabold text-xs sm:text-sm shadow-[0_0_20px_rgba(30,215,150,0.35)] hover:scale-105 transition">
              Hablemos de tu negocio →
            </a>
          </div>
        </section>
      )}
      {seccionActiva === "auditoria" && (
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#131936] border border-[#1ED796] text-xs font-mono font-bold text-[#1ED796] animate-pulse">PRIMER PASO RECOMENDADO • 5 DÍAS HÁBILES</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Auditoría de Fugas de Venta y Presencia Digital</h2>
            <p className="text-sm sm:text-base text-[#A3A8BD] max-w-3xl">Antes de invertir en publicidad o rediseños costosos, revisamos tu operación comercial como un comprador real. Explora lo que evaluamos:</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {AUDITORIA_PILARES.map((pilar, idx) => (
              <button key={pilar.id} onClick={() => setPilarActivo(pilar)} className={`p-4 rounded-2xl border text-left transition cursor-pointer ${pilarActivo.id === pilar.id ? "bg-[#131936] border-[#1ED796] shadow-[0_0_25px_rgba(30,215,150,0.25)]" : "bg-[#0B0F1F] border-white/10 hover:border-[#D8B46C]"}`}>
                <span className="text-[11px] font-mono text-[#D8B46C]">PILAR 0{idx + 1}</span>
                <h3 className="text-sm sm:text-base font-extrabold text-[#F4F5F4] mt-1">{pilar.titulo}</h3>
              </button>
            ))}
          </div>
          <div className="rounded-3xl bg-[#0B0F1F]/95 border border-[#1ED796]/50 p-6 sm:p-8 shadow-xl space-y-2">
            <span className="text-xs font-mono text-[#1ED796] uppercase">{pilarActivo.subtitulo}</span>
            <h3 className="text-2xl font-extrabold text-[#F4F5F4]">{pilarActivo.titulo}</h3>
            <p className="text-sm sm:text-base text-[#A3A8BD] leading-relaxed">{pilarActivo.descripcion}</p>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#171A24] via-[#0B0F1F] to-[#131936] border-2 border-[#D8B46C]/70 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#D8B46C]/15 border border-[#D8B46C] text-xs font-mono font-bold text-[#D8B46C]">*100% BONIFICABLE SI CONTRATAS TU SISTEMA DIGITAL EN 15 DÍAS</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4F5F4]">Diagnóstico Ejecutivo</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#F4F5F4]">
                <li>✓ Reporte ejecutivo PDF limpio de 6 a 8 páginas con capturas reales.</li>
                <li>✓ Semáforo general de salud digital en 4 pilares clave.</li>
                <li>✓ Sesión ejecutiva de 30 minutos con tu plan de acción en 3 pasos.</li>
              </ul>
            </div>
            <a href={SITE_CONFIG.waLink("Hola KAANVA, quiero solicitar mi diagnóstico ejecutivo de 5 días ahora.")} target="_blank" rel="noopener noreferrer" className="shrink-0 px-7 py-4 rounded-2xl bg-[#1ED796] hover:bg-[#19be84] text-[#05060E] font-extrabold text-sm shadow-[0_0_30px_rgba(30,215,150,0.45)] transition">Solicitar mi diagnóstico ahora →</a>
          </div>
        </section>
      )}

      {seccionActiva === "planes" && (
        <section className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#D8B46C]">ESQUEMA DE TRABAJO</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Crecimiento ordenado por etapas</h2>
            <p className="text-sm sm:text-base text-[#A3A8BD] max-w-2xl">Transparencia total desde el primer día. Avanza conforme tu negocio lo necesite, con reglas claras y sin letras chiquitas.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { nivel: "Nivel 01 • Entrada", titulo: "Diagnóstico 360°", esquema: "Pago único • Bonificable al Nivel 02", descripcion: "Consultoría inicial, prueba de cliente incógnito, análisis de competencia y hoja de ruta comercial en 5 días hábiles.", incluye: ["Prueba de cliente incógnito en WhatsApp y llamadas", "Auditoría de Google Maps y velocidad web móvil", "Comparativa contra 2 competidores locales", "Reporte PDF ejecutivo + sesión de 30 minutos"], boton: "Iniciar con diagnóstico", wa: "Hola KAANVA, me interesa contratar el servicio de Diagnóstico para mi empresa/marca.", destacado: false },
              { nivel: "Nivel 02 • Cimientos", titulo: "Sistema Digital de Ventas", esquema: "50% anticipo / 50% entrega (o por hitos)", descripcion: "Identidad visual sobria, sitio web o tienda en línea rápida, motor de reservas/cotizador y configuración de WhatsApp Business + CRM.", incluye: ["Diseño web, catálogo o tienda rápida a la medida", "Cotizador interactivo o motor de reservas directas", "Configuración de WhatsApp Business + embudo CRM", "Propiedad 100% tuya de dominio, código y base de datos"], boton: "Cotizar sistema web", wa: "Hola KAANVA, me interesa cotizar el Sistema Digital de Ventas (Nivel 02) para mi marca.", destacado: true },
              { nivel: "Nivel 03 • Crecimiento", titulo: "Dirección de Marketing", esquema: "Iguala mensual (más pauta directa del cliente)", descripcion: "Campañas en Google y Meta Ads, mantenimiento web, posicionamiento en Google Maps y junta mensual de resultados.", incluye: ["Gestión estratégica de campañas en Google y Meta Ads", "Mantenimiento técnico y optimización web continua", "Posicionamiento y gestión de reseñas en Google Maps", "Junta mensual ejecutiva con métricas reales de retorno"], boton: "Solicitar asesoría", wa: "Hola KAANVA, me interesa solicitar asesoría sobre Dirección de Marketing (Nivel 03).", destacado: false },
            ].map((plan) => (
              <div key={plan.nivel} className={`rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#202430] via-[#131620] to-[#0B0F1F] border-2 flex flex-col justify-between gap-6 transition hover:-translate-y-1.5 ${plan.destacado ? "border-[#1ED796] shadow-[0_0_40px_rgba(30,215,150,0.2)]" : "border-[#D8B46C]/50 shadow-xl"}`}>
                <div className="space-y-4">
                  <span className="text-xs font-mono text-[#D8B46C] font-bold">{plan.nivel}</span>
                  <h3 className="text-2xl font-extrabold text-[#F4F5F4]">{plan.titulo}</h3>
                  <p className="text-xs font-mono text-[#1ED796]">{plan.esquema}</p>
                  <p className="text-sm text-[#A3A8BD] leading-relaxed">{plan.descripcion}</p>
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    <p className="text-xs font-mono text-[#F4F5F4] font-bold">¿Qué incluye?</p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#A3A8BD]">{plan.incluye.map((inc) => <li key={inc}>✓ {inc}</li>)}</ul>
                  </div>
                </div>
                <a href={SITE_CONFIG.waLink(plan.wa)} target="_blank" rel="noopener noreferrer" className={`w-full py-3.5 px-4 rounded-2xl text-center font-extrabold text-xs sm:text-sm transition ${plan.destacado ? "bg-[#1ED796] text-[#05060E] hover:bg-[#19be84]" : "bg-[#05060E] border border-[#D8B46C] text-[#D8B46C] hover:bg-[#D8B46C] hover:text-[#05060E]"}`}>{plan.boton} →</a>
              </div>
            ))}
          </div>
        </section>
      )}
      {seccionActiva === "nosotros" && (
        <section className="space-y-8">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono text-[#D8B46C]">IDENTIDAD Y PROPÓSITO</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">En To’on Ndavi (Mixteca Baja), <span className="text-[#1ED796]">KAANVA significa hablar bien</span></h2>
            <p className="text-sm sm:text-base text-[#A3A8BD] leading-relaxed">Comunicación clara y efectiva: traducimos el potencial de las empresas de Oaxaca al lenguaje digital moderno.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F1F]/90 border border-[#1ED796]/45 space-y-2">
              <span className="text-xs font-mono text-[#1ED796]">01 // NUESTRA MISIÓN</span>
              <h3 className="text-2xl font-extrabold">Misión</h3>
              <p className="text-sm sm:text-base text-[#A3A8BD] leading-relaxed">Impulsar el potencial de las empresas de Oaxaca mediante estrategia, diseño y tecnología clara, creando sistemas comerciales automatizados que venden más y atienden mejor sin depender de intermediarios.</p>
            </div>
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0F1F]/90 border border-[#D8B46C]/45 space-y-2">
              <span className="text-xs font-mono text-[#D8B46C]">02 // NUESTRA VISIÓN</span>
              <h3 className="text-2xl font-extrabold">Visión</h3>
              <p className="text-sm sm:text-base text-[#A3A8BD] leading-relaxed">Ser la consultora digital referente en Oaxaca y el sur-sureste de México, proyectando negocios locales a nivel nacional e internacional con tecnología de clase mundial creada desde la Mixteca.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { titulo: "Hablar bien (Kaanva)", texto: "Comunicamos con claridad absoluta: qué hacemos, cuánto cuesta y cómo contribuirá al crecimiento real de tu negocio." },
              { titulo: "Raíz con estándar global", texto: "Honramos nuestra identidad, cercanía y palabra, operando con tecnología y métricas de firmas internacionales." },
              { titulo: "Alianza honesta", texto: "Trabajamos como socios estratégicos del empresario oaxaqueño, cuidando su inversión como propia y recomendando únicamente lo que su negocio necesita." },
            ].map((pil) => (
              <div key={pil.titulo} className="p-6 rounded-2xl bg-[#131936]/75 border border-white/10 space-y-2">
                <h4 className="text-lg font-bold text-[#1ED796]">{pil.titulo}</h4>
                <p className="text-sm text-[#A3A8BD] leading-relaxed">{pil.texto}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {seccionActiva === "contacto" && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#D8B46C]">CONEXIÓN DIRECTA</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold">Hablemos de tu negocio</h2>
              <p className="text-lg font-bold text-[#1ED796]">Da el primer paso hacia tus ventas directas.</p>
              <p className="text-sm text-[#A3A8BD] leading-relaxed">Atendemos empresas en la Región Mixteca Alta y Baja, Oaxaca de Juárez, la Costa y todo el sur-sureste de México.</p>
            </div>
            <a href={SITE_CONFIG.waLink("Hola KAANVA, me interesa tu servicio de consultoría para escalar mi empresa en temas digitales.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1ED796] text-[#05060E] font-extrabold text-xs sm:text-sm shadow-[0_0_25px_rgba(30,215,150,0.4)] hover:scale-105 transition">Solicitar asesoría por WhatsApp →</a>
            <div className="p-6 rounded-3xl bg-[#0B0F1F]/90 border border-[#D8B46C]/40 space-y-2.5 text-sm font-mono">
              <h3 className="text-base font-bold text-[#D8B46C]">Ubicación y Horario</h3>
              <p>WhatsApp Directo: <span className="text-[#1ED796]">+52 953 128 5659</span></p>
              <p>Correo Oficial: <span className="text-[#F4F5F4]">kaanvamx@gmail.com</span></p>
              <p className="text-[#A3A8BD]">Ubicación: Región Mixteca, Oaxaca.</p>
              <p className="text-[#A3A8BD]">Lunes a Viernes, 9:00 a 18:00 hrs.</p>
            </div>
          </div>

          <form onSubmit={enviarFormContacto} className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#0B0F1F]/95 border-2 border-[#D8B46C]/50 space-y-4 shadow-2xl">
            <h3 className="text-xl font-extrabold text-[#F4F5F4]">Tabla de Contacto</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#A3A8BD] mb-1">Tu nombre *</label>
                <input type="text" required value={cNombre} onChange={(e) => setCNombre(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A3A8BD] mb-1">WhatsApp / Teléfono *</label>
                <input type="tel" required value={cTel} onChange={(e) => setCTel(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#A3A8BD] mb-1">Nombre de tu empresa *</label>
                <input type="text" required value={cEmpresa} onChange={(e) => setCEmpresa(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A3A8BD] mb-1">Sector *</label>
                <select value={cSector} onChange={(e) => setCSector(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm outline-none">
                  {SITE_CONFIG.sectoresFormulario.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-mono text-[#A3A8BD] mb-1">¿Qué necesitas resolver hoy?</label>
              <textarea rows={3} value={cNecesidad} onChange={(e) => setCNecesidad(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm outline-none" />
            </div>
            <button type="submit" className="w-full py-3.5 px-6 rounded-2xl bg-[#1ED796] hover:bg-[#19be84] text-[#05060E] font-extrabold text-sm shadow-[0_0_25px_rgba(30,215,150,0.4)] transition cursor-pointer">Enviar solicitud y abrir WhatsApp →</button>
            {cEnviado && <p className="text-center text-xs font-mono text-[#1ED796] animate-pulse">¡Solicitud registrada! Abriendo WhatsApp para atención directa...</p>}
            <p className="text-[11px] text-[#A3A8BD] text-center">Tus datos se utilizan exclusivamente para preparar tu diagnóstico comercial conforme a nuestro <a href="/privacidad" className="text-[#D8B46C] underline">aviso de confidencialidad</a>.</p>
          </form>
        </section>
      )}

      {servicioDetalle && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl rounded-3xl bg-gradient-to-b from-[#171A24] to-[#0B0F1F] border-2 border-[#1ED796] p-6 sm:p-8 shadow-[0_0_50px_rgba(30,215,150,0.35)] space-y-5">
            <button onClick={() => setServicioDetalle(null)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#131936] text-[#A3A8BD] hover:text-[#1ED796] flex items-center justify-center cursor-pointer">✕</button>
            <div className="flex items-center gap-4">
              <img src={servicioDetalle.icono} alt={servicioDetalle.titulo} className="w-14 h-14 object-contain animate-float-slow" />
              <div>
                <span className="text-[10px] font-mono text-[#D8B46C]">SOLUCIÓN KAANVA.MX</span>
                <h3 className="text-2xl font-extrabold text-[#F4F5F4]">{servicioDetalle.titulo}</h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-[#A3A8BD] leading-relaxed">{servicioDetalle.detalle}</p>
            <div className="p-4 rounded-2xl bg-[#05060E]/80 border border-white/10 space-y-2">
              <p className="text-xs font-mono font-bold text-[#1ED796]">ALCANCE Y ENTREGABLES:</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#F4F5F4]">{servicioDetalle.subitems.map((sub) => <li key={sub}>• {sub}</li>)}</ul>
            </div>
            <a href={SITE_CONFIG.waLink(servicioDetalle.waMensaje)} target="_blank" rel="noopener noreferrer" className="block w-full py-3.5 px-6 rounded-2xl bg-[#1ED796] hover:bg-[#19be84] text-[#05060E] text-center font-extrabold text-sm shadow-[0_0_25px_rgba(30,215,150,0.4)] transition">Cotiza tu sitio / servicio por WhatsApp →</a>
          </div>
        </div>
      )}
    </>
  );
}

