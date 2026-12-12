import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, Sparkles, Leaf } from "lucide-react";
import { CodexCorner, GrecaFrieze, HeroCodex3D, CanteraStoneSculpture } from "./components/GrecasCantera";
import AboutAndServices from "./components/AboutAndServices";
import PortalHud3D from "./components/PortalHud3D";
import AuditPlansFooter from "./components/AuditPlansFooter";
import { getWhatsAppUrl } from "./utils/whatsapp";

const ROTATING_WORDS = [
  "Sitios web",
  "Catálogos automatizados",
  "Menús digitales",
  "Logos e identidad",
];

const NAV_ITEMS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Auditoría 5 Días", href: "#auditoria" },
  { label: "Planes", href: "#planes" },
  { label: "Contacto", href: "#contacto" },
];

const SERVICES_DATA = [
  {
    id: "01",
    title: "Auditoría de Fugas de Venta",
    short: "Diagnóstico ejecutivo en 5 días para detectar dónde pierdes clientes hoy.",
    description:
      "Diagnóstico ejecutivo en 5 días donde evaluamos tu atención al cliente, visibilidad en Google Maps, velocidad web y competencia para entregarte un plan exacto de mejora.",
    subItems: [],
    waMessage:
      "Hola, Kaanva.mx me interesa maas informacion y cotizar la Auditoria de Fugas de Venta para mi marca/empresa.",
  },
  {
    id: "02",
    title: "Sistemas Web y Comercio Electrónico",
    short: "Plataformas a medida diseñadas para convertir visitantes en compradores.",
    description:
      "Sitios funcionales, estéticos y diseñados a la medida de tu negocio, que convierten visitantes en clientes.",
    subItems: [
      {
        name: "Sitios corporativos",
        detail:
          "Plataformas institucionales de carga veloz que proyectan autoridad, confianza y claridad comercial ante inversionistas y clientes.",
      },
      {
        name: "Tiendas en línea de marca",
        detail:
          "Catálogos digitales autoadministrables con pasarelas de pago seguras, cálculo de envíos y experiencia de compra fluida.",
      },
      {
        name: "Marketplaces",
        detail:
          "Ecosistemas multi-vendedor diseñados para agrupar productores regionales, gestionar comisiones y centralizar pedidos.",
      },
      {
        name: "Sistema de reservas",
        detail:
          "Motores de reservación directa para hoteles boutique y experiencias turísticas, reduciendo comisiones de intermediarios.",
      },
    ],
    waMessage:
      "Hola, Kaanva.mx me interesa maas informacion y cotizar Sistemas Web y Comercio Electronico para mi marca/empresa.",
  },
  {
    id: "03",
    title: "Automatización Comercial y CRM",
    short: "WhatsApp Business profesional y seguimiento ordenado de prospectos.",
    description:
      "Implementación de WhatsApp Business profesional, embudos de seguimiento (CRM) y respuestas rápidas para aprovechar cada oportunidad de venta.",
    subItems: [],
    waMessage:
      "Hola, Kaanva.mx me interesa maas informacion y cotizar Automatizacion Comercial y CRM para mi marca/empresa.",
  },
  {
    id: "04",
    title: "Identidad de Marca (Branding)",
    short: "Logotipos y sistemas visuales sobrios que inspiran confianza.",
    description:
      "Diseño y rediseño de logotipos, papelería y lineamientos visuales sobrios que proyectan confianza ante turistas, inversionistas y compradores exigentes, creando una guía sólida que te permitirá comunicarte de forma profesional y consistente. Obtendrás una base estratégica que fortalecerá la percepción de tu marca y facilitará su crecimiento en cualquier medio.",
    subItems: [],
    waMessage:
      "Hola, Kaanva.mx me interesa maas informacion y cotizar Identidad de Marca (Branding) para mi marca/empresa.",
  },
  {
    id: "05",
    title: "Estrategia Digital",
    short: "Posicionamiento, universo verbal y rutas claras de crecimiento.",
    description:
      "Diseñamos estrategias digitales que transforman tus metas en resultados tangibles y conectan auténticamente con tu público. Analizamos tus objetivos, contexto y áreas de oportunidad, además de estudiar a fondo a tu competencia y público objetivo. Definimos la personalidad de tu marca, su tono, estilo y las palabras que mejor la representan, creando un universo verbal único.",
    subItems: [],
    waMessage:
      "Hola, Kaanva.mx me interesa maas informacion y cotizar Estrategia Digital para mi marca/empresa.",
  },
];

const REASONS_DATA = [
  {
    title: "Diferenciador: Traducción Comercial Real",
    text: "No vendemos adornos digitales ni tecnicismos vacíos: traducimos el valor auténtico de tu empresa en sistemas claros que venden y operan solos.",
    highlight: true,
  },
  {
    title: "Enfoque en Ventas Directas",
    text: "Reducimos tu dependencia de intermediarios y comisiones altas conectando tu marca directamente con turistas, inversionistas y compradores.",
    highlight: false,
  },
  {
    title: "Diagnóstico Antes de Invertir",
    text: "Auditamos tu operación real en 5 días antes de proponer desarrollo o pauta, asegurando que cada peso invertido tenga retorno medible.",
    highlight: false,
  },
  {
    title: "Raíz Oaxaqueña, Estándar Global",
    text: "Cercanía, palabra y acompañamiento honesto desde la Mixteca, respaldados por tecnología moderna y velocidad de clase internacional.",
    highlight: false,
  },
];

const CLIENT_LOGOS = [
  { name: "Punto Gráfico", file: "/logos/punto-grafico.png" },
  { name: "Veeñuusavi", file: "/logos/veenuusavi.png" },
  { name: "Ruta de Hongos Mixteca", file: "/logos/ruta-hongos.png" },
  { name: "Nuu México", file: "/logos/nuu-mexico.png" },
  { name: "Alimentos y Snacks Saludables", file: "/logos/alimentos-snacks.png" },
];

const PLANS_DATA = [
  {
    level: "Etapa Inicial",
    name: "Diagnóstico Integral",
    price: "",
    billing: "Evaluación completa y hoja de ruta comercial",
    description:
      "Consultoría inicial, prueba de cliente incógnito, análisis de competencia y hoja de ruta comercial personalizada.",
    cta: "Iniciar con diagnóstico",
    wa: "Hola, Kaanva.mx me interesa maas informacion y cotizar el Diagnostico Integral para mi marca/empresa.",
    featured: false,
  },
  {
    level: "Etapa Cimientos",
    name: "Sistema Digital de Ventas",
    price: "Proyecto a Medida",
    billing: "Desarrollo por hitos claros",
    description:
      "Identidad visual sobria, sitio web o tienda en línea rápida, motor de reservas/cotizador y configuración de WhatsApp Business + CRM.",
    cta: "Cotizar sistema web",
    wa: "Hola, Kaanva.mx me interesa maas informacion y cotizar el Sistema Digital de Ventas para mi marca/empresa.",
    featured: true,
  },
  {
    level: "Etapa Crecimiento",
    name: "Dirección de Marketing",
    price: "",
    billing: "Acompañamiento mensual estratégico",
    description:
      "Campañas en Google y Meta Ads, mantenimiento web, posicionamiento en Google Maps y junta mensual de resultados.",
    cta: "Solicitar asesoría",
    wa: "Hola, Kaanva.mx me interesa maas informacion y cotizar la Direccion de Marketing para mi marca/empresa.",
    featured: false,
  },
];
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [seccionActiva, setSeccionActiva] = useState("inicio");

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const openServiceFromHero = (serviceId) => {
    const found = SERVICES_DATA.find((s) => s.id === serviceId);
    setSeccionActiva("servicios");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (found) setTimeout(() => setSelectedService(found), 250);
  };  

  return (
    <div data-vista={seccionActiva} className="min-h-screen bg-[#F4F1E9] text-[#404744] font-sans pb-24">
    <PortalHud3D
  seccionActiva={seccionActiva}
  onSeleccionar={(id) => setSeccionActiva(id)}
/>
      <header className="sticky top-0 z-40 bg-[#F4F1E9]/92 backdrop-blur-md border-b border-[#404744]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setConsultModalOpen(true)}
            className="group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#71877B] text-[#F4F1E9] text-xs sm:text-sm font-medium shadow-md hover:bg-[#404744] transition-colors"
          >
            <motion.span
              animate={{ rotate: [0, -12, 12, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="inline-flex"
            >
              <Calendar className="w-4 h-4 text-[#C5A36B]" />
            </motion.span>
            <span>Agendar consulta</span>
          </motion.button>

          <div
            className="relative"
            onMouseLeave={() => setMenuOpen(false)}
          >
            {/* Capa invisible para cerrar el menú al hacer clic en cualquier parte */}
            {menuOpen && (
              <div
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-40"
                aria-hidden="true"
              />
            )}

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              onMouseEnter={() => setMenuOpen(true)}
              className="relative z-50 group cantera-block px-4 py-2 rounded-xl border border-[#404744]/15 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#404744] hover:border-[#C5A36B] transition-all shadow-sm"
            >
              <motion.svg
                animate={{ rotate: menuOpen ? 90 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                viewBox="0 0 36 24"
                className="w-7 h-5 text-[#71877B] group-hover:text-[#C5A36B] transition-colors"
                fill="none"
              >
                <path
                  d="M2 20 V4 H16 V14 H8 V9 H12 M20 20 H34 V4 H24 V12 H30"
                  stroke="currentColor"
                  strokeWidth="2.3"
                />
                <motion.rect
                  x="16"
                  y="17"
                  width="4"
                  height="4"
                  fill="#C5A36B"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </motion.svg>
              <span>{menuOpen ? "Cerrar" : "Menú"}</span>
            </motion.button>

            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 cantera-block rounded-2xl border-2 border-[#C5A36B]/50 shadow-2xl overflow-hidden z-50"
                >
                  <ul className="divide-y divide-[#404744]/10">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.href}>
<a
  href={item.href}
  onClick={(e) => {
    e.preventDefault();
    setSeccionActiva(item.href.replace("#", ""));
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }}
  className="flex items-center justify-between px-5 py-3 text-sm font-medium text-[#404744] hover:bg-[#71877B] hover:text-[#F4F1E9] transition-colors"
>
  <span>{item.label}</span>
  <span className="w-2 h-2 rotate-45 bg-[#C5A36B]" />
</a>
                      </li>
                    ))}
                  </ul>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href="#inicio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2.5 group"
          >
            <motion.img
              animate={{ rotate: [0, 3, -3, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              src="/logo.png"
              alt="KAANVA"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="text-right">
              <span className="block font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#404744] group-hover:text-[#71877B] transition-colors">
                KAANVA<span className="text-[#C5A36B]">.mx</span>
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-widest text-[#404744]/60">
                Consultoría Digital
              </span>
            </div>
          </motion.a>
        </div>
      </header>
      <section id="inicio" className="group/section relative pt-12 pb-20 px-6 overflow-hidden">
        <CodexCorner className="absolute top-4 left-4" />
        <CodexCorner className="absolute top-4 right-4 rotate-90" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.04 }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#71877B]/15 border border-[#C5A36B]/50 text-[#404744] text-xs font-semibold tracking-wider uppercase mb-6 shadow-sm"
              >
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A36B]" />
                </motion.span>
                <span>Hablamos claro • Generamos resultados</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="font-serif text-4xl sm:text-6xl font-semibold leading-tight text-[#404744] mb-4"
              >
                Somos el elemento que{" "}
                <span className="italic text-[#71877B] underline decoration-[#C5A36B] decoration-2 underline-offset-8">
                  transforma tu marca
                </span>
              </motion.h1>

              <div className="h-12 flex items-center justify-center lg:justify-start mb-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                    transition={{ duration: 0.38 }}
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#C5A36B]"
                  >
                    {ROTATING_WORDS[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-[#404744]/80 leading-relaxed mb-8">
                Modernizamos y automatizamos la atención con estrategia que convierte visitantes en
                clientes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={getWhatsAppUrl(
                    "Hola, Kaanva.mx me interesa maas informacion y cotizar tus servicios para mi marca/empresa."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors shadow-md"
                >
                  <span>Contacto</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.button
  type="button"
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.97 }}
  onClick={() => {
    setSeccionActiva("servicios");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }}
  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-[#404744]/25 text-[#404744] font-medium hover:border-[#C5A36B] hover:text-[#71877B] transition-colors"
>
  Servicios
</motion.button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroCodex3D />
            </div>
          </div>
          <div
            className="w-full grid sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto"
            style={{ perspective: 1300 }}
          >
            {SERVICES_DATA.map((srv, index) => (
              <motion.button
                key={srv.id}
                initial={{ opacity: 0, y: 28, rotateX: 15 }}
                animate={{
                  opacity: 1,
                  y: [0, -7, 0],
                  rotateY: [-4, 4, -4],
                }}
                transition={{
                  opacity: { delay: 0.1 + index * 0.08, duration: 0.5 },
                  y: { repeat: Infinity, duration: 3.4 + index * 0.35, ease: "easeInOut" },
                  rotateY: { repeat: Infinity, duration: 4.6 + index * 0.4, ease: "easeInOut" },
                }}
                whileHover={{
                  y: -14,
                  scale: 1.05,
                  rotateX: 8,
                  rotateY: -8,
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openServiceFromHero(srv.id)}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative overflow-hidden cantera-stone-block rounded-2xl p-5 text-center border-2 border-[#404744]/20 hover:border-[#C5A36B] transition-colors flex flex-col justify-between items-center min-h-[205px]"
              >
                <div className="flex items-center justify-between w-full mb-2 relative z-10">
                  <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
                  <ArrowUpRight className="w-4 h-4 text-[#71877B] group-hover:text-[#C5A36B] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>

                {/* Figura 3D de Piedra Cantera */}
                <div className="my-2 relative z-10">
                  <CanteraStoneSculpture index={index} />
                </div>

                <motion.span
                  whileHover={{ letterSpacing: "0.02em" }}
                  className="font-serif text-base sm:text-lg font-semibold text-[#404744] group-hover:text-[#71877B] leading-snug transition-all relative z-10 mt-2"
                >
                  {srv.title}
                </motion.span>
              </motion.button>
            ))}
          </div>
          </div>
      <GrecaFrieze />
                <div className="max-w-6xl mx-auto">
                  <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
                      Nuestro Diferenciador
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
                      ¿Por qué deberías elegirnos?
                    </h2>
                  </div>
        
                  <div className="space-y-5 max-w-5xl mx-auto" style={{ perspective: 1200 }}>
            {REASONS_DATA.map((item, idx) => {
              const deDerechaAIzquierda = idx % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: deDerechaAIzquierda ? 90 : -90 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  animate={{
                    x: deDerechaAIzquierda ? [10, -10, 10] : [-10, 10, -10],
                    rotateY: deDerechaAIzquierda ? [-2, 2, -2] : [2, -2, 2],
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    opacity: { duration: 0.6, delay: idx * 0.1 },
                    x: { repeat: Infinity, duration: 5 + idx * 0.4, ease: "easeInOut" },
                    rotateY: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                  }}
                  whileHover={{ scale: 1.02, y: -4, rotateX: 3 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className={`rounded-2xl p-6 sm:p-8 border-2 transition-colors ${
                    item.highlight
                      ? "cantera-stone-green text-[#F4F1E9] border-[#C5A36B]"
                      : "cantera-stone-block text-[#404744] border-[#404744]/20 hover:border-[#C5A36B]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="md:w-5/12">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                            item.highlight ? "bg-[#C5A36B]" : "bg-[#71877B]"
                          }`}
                        />
                        <span
                          className={`text-[11px] font-bold uppercase tracking-widest ${
                            item.highlight ? "text-[#C5A36B]" : "text-[#71877B]"
                          }`}
                        >
                          Bloque Estratégico
                        </span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                        {item.title}
                      </h3>
                    </div>

                    <p
                      className={`md:w-7/12 text-sm sm:text-base leading-relaxed ${
                        item.highlight ? "text-[#F4F1E9]/90" : "text-[#404744]/85"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        
              <GrecaFrieze />
        
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="max-w-6xl mx-auto rounded-3xl bg-[#404744] text-[#F4F1E9] p-8 sm:p-14 relative overflow-hidden border border-[#C5A36B]/45 shadow-2xl"
                >
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #C5A36B 1px, transparent 1px), linear-gradient(to bottom, #C5A36B 1px, transparent 1px)",
                      backgroundSize: "38px 38px",
                    }}
                  />
        
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
                    className="w-80 h-80 border border-dashed border-[#C5A36B]/35 rounded-full absolute -top-28 -right-24 pointer-events-none"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="w-56 h-56 border border-[#71877B]/50 rounded-full absolute -bottom-24 -left-20 pointer-events-none"
                  />
        
                  <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7 text-center lg:text-left">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#71877B]/30 border border-[#C5A36B]/45 text-[#C5A36B] text-[11px] font-semibold uppercase tracking-widest mb-4">
                        <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
                        <span>Arquitectura Digital de Nueva Generación</span>
                      </div>
        
                      <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="font-serif text-3xl sm:text-5xl font-semibold mb-4 leading-tight"
                      >
                        Eleva tu negocio con{" "}
                        <span className="italic text-[#C5A36B]">tecnología e identidad</span>
                      </motion.h2>
        
                      <p className="text-base sm:text-lg text-[#F4F1E9]/85 mb-8 max-w-xl mx-auto lg:mx-0">
                        Diseñamos ecosistemas web rápidos, catálogos automatizados y experiencias visuales
                        que proyectan autoridad y convierten visitas en ventas reales.
                      </p>
        
                      <motion.a
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        href={getWhatsAppUrl(
                          "Hola, Kaanva.mx me interesa maas informacion y cotizar tus servicios para mi marca/empresa."
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C5A36B] text-[#404744] font-semibold hover:bg-[#F4F1E9] transition-colors shadow-lg"
                      >
                        <span>Impulsar mi proyecto</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.a>
                    </div>
        
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl bg-[#2f3532]/90 border border-[#C5A36B]/40 p-6 backdrop-blur-md space-y-5 relative overflow-hidden">
                        <div className="flex items-center justify-between text-xs text-[#C5A36B] font-semibold">
                          <span className="tracking-widest">ECOSISTEMA KAANVA</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#71877B]/35 text-[#F4F1E9] flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A36B] animate-pulse" />
                            ACTIVO
                          </span>
                        </div>
        
                        {[
                          { label: "Velocidad & Experiencia Móvil", status: "ÓPTIMO" },
                          { label: "Automatización de Respuesta", status: "CONTINUO" },
                          { label: "Identidad Visual & Confianza", status: "AUTÉNTICO" },
                        ].map((item, i) => (
                          <div key={item.label} className="space-y-2">
                            <div className="flex justify-between text-xs text-[#F4F1E9]/90">
                              <span>{item.label}</span>
                              <span className="font-bold tracking-wider text-[#C5A36B]">
                                {item.status}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#F4F1E9]/10 overflow-hidden">
                              <motion.div
                                initial={{ width: "0%" }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: i * 0.25, ease: "easeOut" }}
                                className="h-full rounded-full bg-gradient-to-r from-[#71877B] via-[#C5A36B] to-[#F4F1E9]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
        
              <GrecaFrieze />
              <div className="-mx-6 py-16 overflow-hidden bg-[#71877B] text-[#F4F1E9] border-y border-[#C5A36B]/40 mt-12">
                <div className="max-w-6xl mx-auto px-6 text-center mb-10">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
                    Alianzas y Proyectos
                  </span>
                  <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F4F1E9] mt-1">
                    Hemos ayudado a digitalizar a empresas
                  </h2>
                </div>
        
                <div className="space-y-5">
                  {[0, 1].map((row) => (
                    <motion.div
                      key={row}
                      animate={{ x: row === 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
                      transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
                      className="flex gap-6 w-max"
                    >
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
                <motion.div
                  key={`row-${row}-${idx}`}
                  whileHover={{ scale: 1.08, y: -4 }}
                  className="w-[215px] h-[100px] rounded-2xl bg-[#404744]/35 border border-[#C5A36B]/50 hover:border-[#C5A36B] px-5 py-4 flex items-center justify-center backdrop-blur-sm transition-colors"
                  title={client.name}
                >
                  {client.name === "Alimentos y Snacks Saludables" ? (
                    <div className="flex items-center justify-center gap-2.5 text-[#C5A36B]">
                      <Leaf className="w-8 h-8 shrink-0" strokeWidth={1.9} />
                      <span className="text-left text-xs font-bold leading-tight tracking-wide uppercase">
                        Alimentos y Snacks Saludables
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={client.file}
                        alt={client.name}
                        className="max-h-14 max-w-full object-contain"
                        style={{
                          filter:
                            "brightness(0) invert(1) sepia(55%) saturate(580%) hue-rotate(356deg) brightness(92%) contrast(90%)",
                        }}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextSibling.style.display = "block";
                        }}
                      />
                      <span
                        style={{ display: "none" }}
                        className="text-xs font-bold uppercase tracking-wider text-[#C5A36B] text-center"
                      >
                        {client.name}
                      </span>
                    </>
                  )}
                </motion.div>
              ))}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
              </section>
              <AboutAndServices
                services={SERVICES_DATA}
                selectedService={selectedService}
                setSelectedService={setSelectedService}
              />
        
              <AuditPlansFooter
                plans={PLANS_DATA}
                navItems={NAV_ITEMS}
                consultModalOpen={consultModalOpen}
                setConsultModalOpen={setConsultModalOpen}
              />
            </div>
          );
        }
        