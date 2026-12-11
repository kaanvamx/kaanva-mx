import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles } from "lucide-react";
import { CodexCorner, GrecaFrieze } from "./components/GrecasCantera";
import AboutAndServices from "./components/AboutAndServices";
import AuditPlansFooter from "./components/AuditPlansFooter";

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
      "Hola KAANVA, me interesa cotizar el servicio de Auditoría de Fugas de Venta para mi marca",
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
    waMessage: "Hola KAANVA, me interesa cotizar el servicio de Sitio Web para mi marca",
  },
  {
    id: "03",
    title: "Automatización Comercial y CRM",
    short: "WhatsApp Business profesional y seguimiento ordenado de prospectos.",
    description:
      "Implementación de WhatsApp Business profesional, embudos de seguimiento (CRM) y respuestas rápidas para aprovechar cada oportunidad de venta.",
    subItems: [],
    waMessage:
      "Hola KAANVA, me interesa cotizar el servicio de Automatización Comercial para mi marca",
  },
  {
    id: "04",
    title: "Identidad de Marca (Branding)",
    short: "Logotipos y sistemas visuales sobrios que inspiran confianza.",
    description:
      "Diseño y rediseño de logotipos, papelería y lineamientos visuales sobrios que proyectan confianza ante turistas, inversionistas y compradores exigentes, creando una guía sólida que te permitirá comunicarte de forma profesional y consistente. Obtendrás una base estratégica que fortalecerá la percepción de tu marca y facilitará su crecimiento en cualquier medio.",
    subItems: [],
    waMessage:
      "Hola KAANVA, me interesa cotizar el servicio de Branding o Logotipo para mi marca",
  },
  {
    id: "05",
    title: "Estrategia Digital",
    short: "Posicionamiento, universo verbal y rutas claras de crecimiento.",
    description:
      "Diseñamos estrategias digitales que transforman tus metas en resultados tangibles y conectan auténticamente con tu público. Analizamos tus objetivos, contexto y áreas de oportunidad, además de estudiar a fondo a tu competencia y público objetivo. Definimos la personalidad de tu marca, su tono, estilo y las palabras que mejor la representan, creando un universo verbal único.",
    subItems: [],
    waMessage:
      "Hola KAANVA, me interesa cotizar el servicio de Estrategia Digital para mi marca",
  },
];

const REASONS_DATA = [
  {
    num: "01",
    title: "Diferenciador: Traducción Comercial Real",
    text: "No vendemos adornos digitales ni tecnicismos vacíos: traducimos el valor auténtico de tu empresa en sistemas claros que venden y operan solos.",
    highlight: true,
  },
  {
    num: "02",
    title: "Enfoque en Ventas Directas",
    text: "Reducimos tu dependencia de intermediarios y comisiones altas conectando tu marca directamente con turistas, inversionistas y compradores.",
    highlight: false,
  },
  {
    num: "03",
    title: "Diagnóstico Antes de Invertir",
    text: "Auditamos tu operación real en 5 días antes de proponer desarrollo o pauta, asegurando que cada peso invertido tenga retorno medible.",
    highlight: false,
  },
  {
    num: "04",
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
  { name: "Laboratorios de la Mixteca", file: "/logos/laboratorios-mixteca.png" },
];

const PLANS_DATA = [
  {
    level: "Nivel 01 • Entrada",
    name: "Diagnóstico 360°",
    price: "$3,500 MXN",
    billing: "Pago único • Bonificable al Nivel 02",
    description:
      "Consultoría inicial, prueba de cliente incógnito, análisis de competencia y hoja de ruta comercial en 5 días hábiles.",
    cta: "Iniciar con diagnóstico",
    wa: "Hola KAANVA, quiero iniciar con el Nivel 01: Diagnóstico 360° ($3,500 MXN).",
    featured: false,
  },
  {
    level: "Nivel 02 • Cimientos",
    name: "Sistema Digital de Ventas",
    price: "Proyecto a Medida",
    billing: "50% anticipo / 50% entrega (o por hitos)",
    description:
      "Identidad visual sobria, sitio web o tienda en línea rápida, motor de reservas/cotizador y configuración de WhatsApp Business + CRM.",
    cta: "Cotizar sistema web",
    wa: "Hola KAANVA, me interesa cotizar el Nivel 02: Sistema Digital de Ventas.",
    featured: true,
  },
  {
    level: "Nivel 03 • Crecimiento",
    name: "Dirección de Marketing",
    price: "$8,500 – $18,000 MXN/mes",
    billing: "Iguala mensual (más pauta directa del cliente)",
    description:
      "Campañas en Google y Meta Ads, mantenimiento web, posicionamiento en Google Maps y junta mensual de resultados.",
    cta: "Solicitar asesoría",
    wa: "Hola KAANVA, me interesa solicitar asesoría para el Nivel 03: Dirección de Marketing.",
    featured: false,
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const openServiceFromHero = (serviceId) => {
    const found = SERVICES_DATA.find((s) => s.id === serviceId);
    const section = document.getElementById("servicios");
    if (section) section.scrollIntoView({ behavior: "smooth" });
    if (found) setTimeout(() => setSelectedService(found), 350);
  };

  return (
    <div className="min-h-screen bg-[#F4F1E9] text-[#404744] font-sans">
      {/* Barra superior: Botón Agendar consulta (izquierda) + Menú greca + Logo animado (derecha) */}
      <header className="sticky top-0 z-40 bg-[#F4F1E9]/92 backdrop-blur-md border-b border-[#404744]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setConsultModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#71877B] text-[#F4F1E9] text-xs sm:text-sm font-medium shadow-sm hover:bg-[#404744] transition-colors"
          >
            <Calendar className="w-4 h-4 text-[#C5A36B]" />
            <span>Agendar consulta</span>
          </motion.button>

          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="cantera-block px-4 py-2 rounded-xl border border-[#404744]/15 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#404744] hover:border-[#C5A36B] transition-all shadow-sm"
            >
              <svg viewBox="0 0 36 24" className="w-7 h-5 text-[#71877B]" fill="none">
                <path
                  d="M2 20 V4 H16 V14 H8 V9 H12 M20 20 H34 V4 H24 V12 H30"
                  stroke="currentColor"
                  strokeWidth="2.3"
                />
                <rect x="16" y="17" width="4" height="4" fill="#C5A36B" />
              </svg>
              <span>{menuOpen ? "Cerrar" : "Menú"}</span>
            </motion.button>

            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  initial={{ opacity: 0, y: -12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  className="absolute left-1/2 -translate-x-1/2 mt-3 w-72 cantera-block rounded-2xl border-2 border-[#C5A36B]/50 shadow-xl overflow-hidden z-50"
                >
                  <ul className="divide-y divide-[#404744]/10">
                    {NAV_ITEMS.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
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
            title="Volver al inicio"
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

      {/* 1.- INICIO */}
      <section id="inicio" className="relative pt-14 pb-20 px-6 overflow-hidden">
        <CodexCorner className="absolute top-4 left-4" />
        <CodexCorner className="absolute top-4 right-4 rotate-90" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#71877B]/12 text-[#71877B] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#C5A36B]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A36B]" />
            <span>Hablamos claro • Generamos resultados</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl sm:text-6xl font-semibold leading-tight text-[#404744] max-w-4xl mx-auto mb-5"
          >
            Somos el elemento que{" "}
            <span className="italic text-[#71877B] underline decoration-[#C5A36B] decoration-2 underline-offset-8">
              transforma tu marca
            </span>
          </motion.h1>

          <div className="h-12 flex items-center justify-center mb-5">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATING_WORDS[wordIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#C5A36B]"
              >
                {ROTATING_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#404744]/80 leading-relaxed mb-9">
            Modernizamos y automatizamos la atención con estrategia que convierten visitantes en
            clientes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contacto"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-all"
            >
              <span>Contacto</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#servicios"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-[#404744]/25 text-[#404744] font-medium hover:border-[#C5A36B]"
            >
              Servicios
            </a>
          </div>

          {/* 5 botones de Servicios en Inicio */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 max-w-6xl mx-auto">
            {SERVICES_DATA.map((srv) => (
              <motion.button
                key={srv.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openServiceFromHero(srv.id)}
                className="cantera-block text-left p-4 rounded-2xl border border-[#404744]/15 hover:border-[#C5A36B] transition-all flex flex-col justify-between"
              >
                <span className="font-serif text-xl font-bold text-[#C5A36B] block mb-2">
                  {srv.id}
                </span>
                <span className="text-sm font-semibold text-[#404744] leading-snug">
                  {srv.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <GrecaFrieze />

      {/* ¿Por qué deberías elegirnos? */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Nuestro Diferenciador
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
              ¿Por qué deberías elegirnos?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {REASONS_DATA.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-7 border ${
                  item.highlight
                    ? "bg-[#71877B] text-[#F4F1E9] border-[#C5A36B]"
                    : "cantera-block text-[#404744] border-[#404744]/15"
                }`}
              >
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 ${
                    item.highlight
                      ? "bg-[#C5A36B] text-[#404744]"
                      : "bg-[#71877B]/15 text-[#71877B]"
                  }`}
                >
                  {item.num}
                </span>
                <h3 className="font-serif text-2xl font-semibold mb-2">{item.title}</h3>
                <p
                  className={`text-sm leading-relaxed ${
                    item.highlight ? "text-[#F4F1E9]/90" : "text-[#404744]/80"
                  }`}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner creativo separador */}
      <section className="px-6 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-3xl bg-[#404744] text-[#F4F1E9] p-10 sm:p-14 text-center relative overflow-hidden border-2 border-[#C5A36B]/50 shadow-xl"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="w-64 h-64 border border-[#C5A36B]/20 rounded-full absolute -top-24 -right-24 pointer-events-none"
          />
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold mb-4">
            Eleva tu negocio con <span className="italic text-[#C5A36B]">herramientas digitales</span>
          </h2>
          <p className="text-base sm:text-lg text-[#F4F1E9]/85 mb-8">
            Diseñamos experiencias que generan resultados reales
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C5A36B] text-[#404744] font-semibold hover:bg-[#F4F1E9] transition-colors"
          >
            <span>Contacto</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>

      {/* Cintilla doble de empresas digitalizadas */}
      <section className="py-16 overflow-hidden border-y border-[#404744]/10 cantera-block">
        <div className="max-w-6xl mx-auto px-6 text-center mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
            Casos Reales
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#404744] mt-1">
            Hemos ayudado a digitalizar a empresas
          </h2>
        </div>

        <div className="space-y-4">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
            className="flex gap-6 w-max"
          >
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`r1-${idx}`}
                className="bg-[#F4F1E9] border border-[#404744]/12 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-sm min-w-[230px]"
              >
                <img
                  src={client.file}
                  alt={client.name}
                  className="h-9 w-9 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="font-serif text-lg font-semibold text-[#404744]">
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
            className="flex gap-6 w-max"
          >
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
              <div
                key={`r2-${idx}`}
                className="bg-[#F4F1E9] border border-[#C5A36B]/30 rounded-2xl px-6 py-4 flex items-center gap-3 shadow-sm min-w-[230px]"
              >
                <img
                  src={client.file}
                  alt={client.name}
                  className="h-9 w-9 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="font-serif text-lg font-semibold text-[#71877B]">
                  {client.name}
                </span>
              </div>
            ))}
          </motion.div>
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
