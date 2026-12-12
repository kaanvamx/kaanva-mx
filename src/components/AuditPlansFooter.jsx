import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Eye,
  Facebook,
  Gauge,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Users,
  X,
} from "lucide-react";
import ContactForm from "./ContactForm";
import { getWhatsAppUrl } from "../utils/whatsapp";

const AUDIT_PILLARS = [
  {
    id: "incognito",
    icon: Users,
    title: "Cliente Incógnito",
    subtitle: "Prueba real en WhatsApp y Redes",
    detail:
      "Escribimos y llamamos pidiendo informes como un cliente real. Medimos tiempos de respuesta, calidad de atención y seguimiento para detectar prospectos perdidos.",
  },
  {
    id: "maps",
    icon: MapPin,
    title: "Google Maps",
    subtitle: "Radiografía en Google y Mapas",
    detail:
      "Evaluamos cómo apareces cuando un turista, inversionista o comprador busca tu giro: reseñas, horarios, fotografías vigentes y enlaces directos.",
  },
  {
    id: "velocidad",
    icon: Gauge,
    title: "Velocidad Web",
    subtitle: "Análisis de Velocidad y Conversión",
    detail:
      "Revisamos tu sitio o redes desde celular con datos móviles: velocidad de carga, claridad de oferta y dependencia de comisiones a plataformas de terceros.",
  },
  {
    id: "competencia",
    icon: Eye,
    title: "Competencia",
    subtitle: "Comparativa contra 2 Competidores",
    detail:
      "Contrastamos tu tiempo de respuesta, facilidad de reserva/cotización y presentación visual frente a 2 negocios similares de tu región.",
  },
];
const FAQ_ITEMS = [
  {
    q: "¿Cómo funciona la Auditoría de Fugas de Venta de 5 días?",
    a: "Realizamos una prueba real de cliente incógnito en tu WhatsApp y redes, auditamos tu presencia en Google Maps, medimos la velocidad de carga desde celular y te comparamos contra 2 competidores. En 5 días hábiles recibes un reporte PDF de 6 a 8 páginas con capturas reales y una sesión ejecutiva de 30 minutos. Además, los $3,500 MXN son 100% bonificables si contratas tu Sistema Digital de Ventas en los siguientes 15 días.",
  },
  {
    q: "¿Cuáles son los tiempos de entrega de un sitio web o tienda en línea?",
    a: "Un sitio web corporativo o catálogo automatizado toma entre 2 y 3 semanas hábiles una vez aprobada la identidad y contenidos. Las tiendas en línea completas, marketplaces o sistemas de reservaciones a medida toman de 4 a 6 semanas hábiles con entregas parciales semanales.",
  },
  {
    q: "¿Qué formas de pago y esquemas manejan?",
    a: "Trabajamos con transferencia bancaria SPEI y facturación disponible. Para proyectos de Sistema Digital de Ventas manejamos 50% de anticipo al arrancar y 50% contra entrega funcional (o pagos divididos por hitos claros en proyectos de mayor alcance).",
  },
  {
    q: "¿El dominio, el sitio web y los accesos quedan a mi nombre?",
    a: "Sí, al 100%. Desde el primer día registramos el dominio, correos y plataformas a nombre de tu marca o empresa, y te entregamos todas las credenciales y capacitación para que tengas control total sin dependencias forzadas.",
  },
  {
    q: "¿Atienden negocios fuera de Oaxaca?",
    a: "Sí. Aunque tenemos raíces en la Mixteca y Oaxaca, trabajamos con procesos 100% digitales y sesiones por videollamada para empresas de todo México y marcas que buscan vender a nivel nacional e internacional.",
  },
];
export default function AuditPlansFooter({
  plans,
  navItems,
  consultModalOpen,
  setConsultModalOpen,
}) {
  const [activePillar, setActivePillar] = useState(AUDIT_PILLARS[0]);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* 4.- AUDITORÍA 5 DÍAS (Con atmósfera 3D/4D futurista) */}
      <section id="auditoria" className="py-20 px-6 border-t border-[#404744]/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A36B]/20 text-[#404744] text-xs font-bold uppercase tracking-widest border border-[#C5A36B]">
              <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
              <span>Primer Paso Recomendado • 5 Días Hábiles</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-4">
              Auditoría de Fugas de Venta y Presencia Digital
            </h2>
            <p className="text-sm sm:text-base text-[#404744]/80 mt-4 leading-relaxed">
              Antes de invertir en publicidad o rediseños costosos, revisamos tu operación
              comercial como un comprador real. Explora lo que evaluamos:
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6" style={{ perspective: 1100 }}>
            {AUDIT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isSelected = activePillar.id === pillar.id;
              return (
                <motion.button
                  key={pillar.id}
                  animate={{ y: isSelected ? -6 : [0, -4, 0] }}
                  transition={{
                    y: isSelected
                      ? { duration: 0.25 }
                      : { repeat: Infinity, duration: 3.2 + idx * 0.3, ease: "easeInOut" },
                  }}
                  whileHover={{ y: -8, scale: 1.03, rotateY: 4 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActivePillar(pillar)}
                  className={`relative overflow-hidden p-5 rounded-2xl border-2 text-left transition-colors flex items-center gap-3.5 ${
                    isSelected
                      ? "bg-[#71877B] text-[#F4F1E9] border-[#C5A36B] shadow-[0_14px_30px_rgba(113,135,123,0.3)]"
                      : "cantera-block text-[#404744] border-[#404744]/15 hover:border-[#C5A36B]"
                  }`}
                >
                  <motion.div
                    animate={isSelected ? { rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 3 }}
                  >
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isSelected ? "text-[#C5A36B]" : "text-[#71877B]"
                      }`}
                    />
                  </motion.div>
                  <span className="font-serif text-lg font-semibold">{pillar.title}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 12, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="cantera-block rounded-2xl p-6 sm:p-8 border-2 border-[#C5A36B]/50 mb-12 shadow-md"
            >
              <h3 className="font-serif text-2xl font-semibold text-[#71877B] mb-2">
                {activePillar.subtitle}
              </h3>
              <p className="text-sm sm:text-base text-[#404744]/85 leading-relaxed">
                {activePillar.detail}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Tarjeta especial Diagnóstico Ejecutivo con escáner holográfico */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden rounded-3xl bg-[#404744] text-[#F4F1E9] p-8 sm:p-12 border-2 border-[#C5A36B] shadow-2xl grid md:grid-cols-5 gap-8 items-center"
          >
            {/* Retícula sutil */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #C5A36B 1px, transparent 1px), linear-gradient(to bottom, #C5A36B 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />

            <div className="md:col-span-2 border-b md:border-b-0 md:border-r border-[#F4F1E9]/15 pb-6 md:pb-0 md:pr-8 relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                Diagnóstico Ejecutivo
              </span>
              <div className="font-serif text-4xl sm:text-5xl font-bold mt-2 text-[#F4F1E9]">
                $3,500 <span className="text-lg font-normal text-[#C5A36B]">MXN</span>
              </div>
              <p className="text-xs text-[#C5A36B] mt-3 leading-relaxed">
                *100% bonificable si contratas tu Sistema Digital de Ventas en los siguientes 15
                días.
              </p>
            </div>

            <div className="md:col-span-3 space-y-4 relative z-10">
              <ul className="space-y-3 text-sm sm:text-base text-[#F4F1E9]/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A36B] font-bold">✓</span>
                  <span>Reporte ejecutivo PDF limpio de 6 a 8 páginas con capturas reales.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A36B] font-bold">✓</span>
                  <span>Semáforo general de salud digital en 4 pilares clave.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A36B] font-bold">✓</span>
                  <span>Sesión ejecutiva de 30 minutos con tu plan de acción en 3 pasos.</span>
                </li>
              </ul>

              <div className="pt-3">
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={getWhatsAppUrl(
                    "Hola, Kaanva.mx me interesa maas informacion y cotizar el Diagnostico Ejecutivo de 5 Dias para mi marca/empresa."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C5A36B] text-[#404744] font-semibold hover:bg-[#F4F1E9] transition-colors shadow-lg"
                >
                  <span>Solicitar mi diagnóstico ahora</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* 5.- PLANES / ESQUEMA DE TRABAJO (Con tarjetas 3D flotantes) */}
      <section id="planes" className="py-20 px-6 border-t border-[#404744]/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Esquema de Trabajo
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
              Crecimiento ordenado por etapas.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-7" style={{ perspective: 1300 }}>
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{
                  y: [0, -8, 0],
                  rotateY: [-2.5, 2.5, -2.5],
                }}
                viewport={{ once: true }}
                transition={{
                  opacity: { delay: idx * 0.12, duration: 0.5 },
                  y: { repeat: Infinity, duration: 3.8 + idx * 0.4, ease: "easeInOut" },
                  rotateY: { repeat: Infinity, duration: 5 + idx * 0.3, ease: "easeInOut" },
                }}
                whileHover={{ y: -14, rotateX: 5, rotateY: -5, scale: 1.03 }}
                style={{ transformStyle: "preserve-3d" }}
                className={`group relative overflow-hidden rounded-3xl p-8 border-2 flex flex-col justify-between transition-colors shadow-lg ${
                  plan.featured
                    ? "bg-[#404744] text-[#F4F1E9] border-[#C5A36B] shadow-[0_24px_50px_rgba(64,71,68,0.28)]"
                    : "cantera-block text-[#404744] border-[#404744]/15 hover:border-[#C5A36B]"
                }`}
              >
                {/* Haz de escaneo diagonal */}
                <motion.div
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ repeat: Infinity, duration: 4.5, delay: idx * 0.5, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A36B]/20 to-transparent -skew-x-12 pointer-events-none"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                      {plan.level}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C5A36B] animate-pulse" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-3">
                    {plan.name}
                  </h3>

                  {plan.price && (
                    <div className="font-serif text-2xl font-bold text-[#C5A36B] mb-1">
                      {plan.price}
                    </div>
                  )}

                  <p
                    className={`text-xs mb-5 ${
                      plan.featured ? "text-[#F4F1E9]/70" : "text-[#404744]/65"
                    }`}
                  >
                    {plan.billing}
                  </p>

                  <p
                    className={`text-sm leading-relaxed mb-8 ${
                      plan.featured ? "text-[#F4F1E9]/90" : "text-[#404744]/80"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={getWhatsAppUrl(plan.wa)}
                  target="_blank"
                  rel="noreferrer"
                  className={`relative z-10 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold text-sm transition-colors ${
                    plan.featured
                      ? "bg-[#C5A36B] text-[#404744] hover:bg-[#F4F1E9]"
                      : "bg-[#71877B] text-[#F4F1E9] hover:bg-[#404744]"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* 6.- CONTACTO */}
      <section id="contacto" className="py-24 px-6 border-t border-[#404744]/10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Contacto
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744]">
              Hablemos de tu negocio
            </h2>
            <p className="font-serif text-xl italic text-[#71877B]">
              Da el primer paso hacia tus ventas directas.
            </p>
            <p className="text-sm text-[#404744]/80 leading-relaxed">
              Atendemos empresas en Región Mixteca Alta y Baja, Oaxaca de Juárez, la Costa y todo
              el sur-sureste de México.
            </p>

            <div className="cantera-block rounded-2xl p-6 border border-[#404744]/15 space-y-4 text-sm">
              <div className="font-serif text-lg font-semibold text-[#404744]">
                Contacto y Horario
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-[#404744] hover:text-[#71877B]"
              >
                <Phone className="w-4 h-4 text-[#C5A36B] shrink-0" />
                <span>WhatsApp Directo +52 953 128 5659</span>
              </a>

              <a
                href="mailto:kaanvamx@gmail.com"
                className="flex items-center gap-3 text-[#404744] hover:text-[#71877B]"
              >
                <Mail className="w-4 h-4 text-[#C5A36B] shrink-0" />
                <span>Correo Oficial kaanvamx@gmail.com</span>
              </a>

              <div className="flex items-center gap-3 text-[#404744]/85">
                <Clock className="w-4 h-4 text-[#C5A36B] shrink-0" />
                <span>Lunes a Viernes, 9:00 a 18:00 hrs.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
      {/* 7.- PREGUNTAS FRECUENTES (FAQ) */}
      <section id="faq" className="py-20 px-6 border-t border-[#404744]/10 bg-[#F4F1E9]">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Claridad Total
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
              Preguntas Frecuentes
            </h2>
            <p className="text-sm sm:text-base text-[#404744]/80 mt-3">
              Resolvemos tus dudas sobre tiempos de entrega, inversión y forma de trabajo.
            </p>
          </motion.div>

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? "bg-[#EFECE2] border-[#C5A36B] shadow-sm"
                      : "cantera-block border-[#404744]/15 hover:border-[#C5A36B]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-serif text-lg sm:text-xl font-semibold text-[#404744]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#71877B] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#C5A36B]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-[#404744]/85 leading-relaxed border-t border-[#404744]/10">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* PIE DE PÁGINA */}
      <footer className="bg-[#404744] text-[#F4F1E9] pt-14 pb-20 px-6 border-t-2 border-[#C5A36B]">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#F4F1E9]/15 text-sm">
          <div className="space-y-3">
            <div className="font-serif text-2xl font-bold tracking-wider">
              KAANVA<span className="text-[#C5A36B]">.mx</span>
            </div>
            <p className="text-[#F4F1E9]/90 font-medium">
              KAANVA Consultoría Digital • Hablamos claro. Generamos resultados.
            </p>
            <p className="text-xs text-[#C5A36B]">
              Oaxaca, México • Estrategia global, identidad oaxaqueña.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">Menú</div>
            <ul className="space-y-1.5 text-[#F4F1E9]/80">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#C5A36B]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
              Contacto
            </div>
            <p>
              <a href="mailto:kaanvamx@gmail.com" className="hover:text-[#C5A36B]">
                Correo kaanvamx@gmail.com
              </a>
            </p>
            <p>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C5A36B]"
              >
                WhatsApp 953 128 5659
              </a>
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/kaanva.mx/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#C5A36B] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C5A36B]" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/share/1A4bwpiEKa/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#C5A36B] transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#C5A36B]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">Legal</div>
            <ul className="space-y-1.5 text-[#F4F1E9]/80">
              <li>
                <a href="#contacto" className="hover:text-[#C5A36B]">
                  Términos y condiciones
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-[#C5A36B]">
                  Políticas de privacidad
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-6 text-center text-xs text-[#F4F1E9]/70">
          © 2026 Kaanva Consultoría Digital. Todos los derechos reservados.
        </div>
      </footer>

      {/* Franja fija en todas las secciones */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-[#404744]/95 backdrop-blur-md border-t border-[#C5A36B]/40 px-4 py-2 text-[11px] sm:text-xs text-[#F4F1E9]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="truncate">
            KAANVA Consultoría Digital • Hablamos claro. Generamos resultados.
          </span>
          <div className="flex items-center gap-4">
            <a href="mailto:kaanvamx@gmail.com" className="hover:text-[#C5A36B] hidden sm:inline">
              kaanvamx@gmail.com
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="text-[#C5A36B] font-semibold hover:underline"
            >
              WhatsApp: 953 128 5659
            </a>
          </div>
        </div>
      </div>

      {/* Modal flotante del botón izquierdo "Agendar consulta" */}
      <AnimatePresence>
        {consultModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConsultModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#404744]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F4F1E9] max-w-xl w-full rounded-3xl p-6 border-2 border-[#C5A36B] shadow-2xl max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                    Diagnóstico Inicial
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#404744]">
                    Agendar consulta
                  </h3>
                </div>
                <button
                  onClick={() => setConsultModalOpen(false)}
                  className="p-2 rounded-full hover:bg-[#404744]/10 text-[#404744]"
                  aria-label="Cerrar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ContactForm compact />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
