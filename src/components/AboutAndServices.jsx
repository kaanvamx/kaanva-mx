import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles, X } from "lucide-react";
import { GrecaFrieze, Service3DGraphic } from "./GrecasCantera";
import { getWhatsAppUrl } from "../utils/whatsapp";

const SERVICE_ARTICLES = [
  {
    id: "tiendas-oaxaca",
    tag: "Comercio Electrónico",
    readTime: "Lectura de 2 min",
    title: "Diseño de tiendas en línea en Oaxaca: cómo vender fuera de la región sin depender de intermediarios",
    summary:
      "Productores de café, mezcal, textiles y artesanías oaxaqueñas pierden hasta un 35% de margen en plataformas de terceros. Un catálogo propio con pagos seguros y envíos calculados te devuelve el control de tu marca.",
    points: [
      "Catálogo autoadministrable con fotografías optimizadas para carga rápida en celular.",
      "Integración directa con pasarelas de pago (tarjeta, transferencia SPEI y OXXO) y cierre por WhatsApp.",
      "Posicionamiento local y nacional para compradores que buscan productos auténticos de Oaxaca.",
    ],
    ctaText: "Cotizar mi tienda en línea",
    waMessage:
      "Hola, Kaanva.mx lei su guia de tiendas en linea en Oaxaca y me interesa cotizar una para mi marca.",
  },
  {
    id: "whatsapp-business",
    tag: "Automatización Comercial",
    readTime: "Lectura de 2 min",
    title: "Cómo automatizar WhatsApp Business para negocios y cerrar ventas más rápido",
    summary:
      "Responder tarde o perder conversaciones entre mensajes personales es la fuga de ventas número uno en empresas de servicios, hoteles y comercios. Ordenar tu embudo multiplica tus cierres sin contratar más personal.",
    points: [
      "Menús de bienvenida claros que filtran qué busca el cliente desde el primer segundo.",
      "Etiquetas de seguimiento (Nuevo prospecto, Cotizado, Por cerrar) para no olvidar ningún mensaje.",
      "Catálogos y respuestas rápidas con precios, ubicaciones y enlaces directos de pago o reserva.",
    ],
    ctaText: "Automatizar mi WhatsApp",
    waMessage:
      "Hola, Kaanva.mx lei su guia de automatizacion de WhatsApp Business y me interesa implementarlo en mi negocio.",
  },
  {
    id: "fugas-venta",
    tag: "Estrategia y Diagnóstico",
    readTime: "Lectura de 2 min",
    title: "Por qué un sitio web lento o sin claridad comercial te hace perder clientes todos los días",
    summary:
      "El 70% de tus visitantes entran desde su teléfono móvil. Si tu página tarda más de 3 segundos en abrir o no explica claramente qué vendes y cómo contactarte, el cliente regresa a Google y elige a tu competencia.",
    points: [
      "Velocidad móvil optimizada y diseño editorial limpio que transmite confianza inmediata.",
      "Ficha de Google Maps verificada para aparecer cuando turistas o clientes locales buscan tu servicio.",
      "Llamados a la acción directos hacia WhatsApp o reservación en menos de dos clics.",
    ],
    ctaText: "Solicitar diagnóstico de 5 días",
    waMessage:
      "Hola, Kaanva.mx lei su articulo sobre fugas de venta y me interesa el Diagnostico Ejecutivo de 5 Dias.",
  },
];

export default function AboutAndServices({
  services,
  selectedService,
  setSelectedService,
}) {
  const [activeArticleIdx, setActiveArticleIdx] = useState(0);
  const currentArticle = SERVICE_ARTICLES[activeArticleIdx];
  return (
    <>
      {/* NOSOTROS (Con atmósfera 3D/4D futurista) */}
      <section id="nosotros" className="py-24 px-6 border-t border-[#404744]/10 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
          className="w-[520px] h-[520px] rounded-full border border-dashed border-[#71877B]/20 absolute -top-32 -left-40 pointer-events-none"
        />

        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-start relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C5A36B] mb-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
              <span>Identidad • Innovación</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-1 mb-6">
              Nosotros
            </h2>
            <p className="text-base text-[#404744]/85 leading-relaxed mb-4">
              En <strong className="text-[#404744]">Kaanva.mx</strong> entendemos que tu negocio es
              el resultado de años de esfuerzo. Nuestra misión es traducir ese valor en una
              presencia digital sólida, funcional y estética.
            </p>
            <p className="text-base text-[#404744]/80 leading-relaxed mb-6">
              Honramos la solidez de lo bien hecho —como la piedra cantera— y lo integramos con
              herramientas modernas de diseño web, tiendas en línea y automatización.
            </p>
            <motion.div
              whileHover={{ scale: 1.02, x: 6 }}
              className="relative overflow-hidden p-5 rounded-2xl bg-[#71877B]/15 border-l-4 border-[#C5A36B] text-sm font-medium text-[#404744] shadow-md"
            >
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#C5A36B]/20 to-transparent pointer-events-none"
              />
              "No vendemos páginas de adorno; construimos activos digitales que trabajan por ti."
            </motion.div>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5" style={{ perspective: 1200 }}>
            {[
              {
                title: "Diseño con Estrategia",
                desc: "Cada sección, botón y texto está pensado para guiar a tus visitantes hacia el contacto o la compra.",
              },
              {
                title: "Tecnología Accesible",
                desc: "Implementamos soluciones modernas y autoadministrables sin que tengas que lidiar con tecnicismos.",
              },
              {
                title: "Identidad Auténtica",
                desc: "Creamos marcas memorables que proyectan confianza profesional y conectan con tus clientes.",
              },
              {
                title: "Acompañamiento Real",
                desc: "Te guiamos desde la idea inicial hasta el lanzamiento y optimización continua de tu ecosistema.",
              },
            ].map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{
                  y: [0, -6, 0],
                  rotateY: [-2.5, 2.5, -2.5],
                }}
                viewport={{ once: true }}
                transition={{
                  opacity: { delay: idx * 0.1, duration: 0.5 },
                  y: { repeat: Infinity, duration: 3.8 + idx * 0.4, ease: "easeInOut" },
                  rotateY: { repeat: Infinity, duration: 5 + idx * 0.3, ease: "easeInOut" },
                }}
                whileHover={{ y: -12, rotateX: 6, rotateY: -6, scale: 1.03 }}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative overflow-hidden cantera-block rounded-2xl p-6 border-2 border-[#404744]/15 hover:border-[#C5A36B] shadow-md hover:shadow-[0_20px_40px_rgba(113,135,123,0.22)] transition-colors"
              >
                <motion.div
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ repeat: Infinity, duration: 4.5, delay: idx * 0.5, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A36B]/18 to-transparent -skew-x-12 pointer-events-none"
                />

                <div className="flex items-center justify-between mb-3 relative z-10">
                  <div className="flex items-center gap-2">
                    <motion.span
                      animate={{ scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.25 }}
                      className="w-2.5 h-2.5 rounded-full bg-[#C5A36B] shadow-[0_0_8px_#C5A36B]"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#71877B]">
                      Pilar KAANVA
                    </span>
                  </div>
                  <span className="text-[#C5A36B] text-xs opacity-70 group-hover:rotate-90 transition-transform duration-500">
                    ❖
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#404744] group-hover:text-[#71877B] transition-colors mb-2 relative z-10">
                  {val.title}
                </h3>
                <p className="text-sm text-[#404744]/80 leading-relaxed relative z-10">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <GrecaFrieze />
      {/* 3.- PORTAFOLIO / SERVICIOS (Con efecto 3D/4D continuo) */}
      <section id="servicios" className="py-20 px-6 border-t border-[#404744]/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Portafolio
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
              Todo tu ecosistema comercial bajo un mismo techo.
            </h2>
            <p className="text-sm sm:text-base text-[#404744]/80 mt-4">
              Soluciones diseñadas específicamente para hoteles boutique, desarrollos inmobiliarios
              y productores o comercios regionales.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-14" style={{ perspective: 1300 }}>
            {services.map((service, idx) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                animate={{
                  y: [0, -7, 0],
                  rotateX: [-2, 2, -2],
                }}
                viewport={{ once: true }}
                transition={{
                  opacity: { delay: idx * 0.08, duration: 0.5 },
                  y: { repeat: Infinity, duration: 3.6 + idx * 0.35, ease: "easeInOut" },
                  rotateX: { repeat: Infinity, duration: 4.8 + idx * 0.3, ease: "easeInOut" },
                }}
                whileHover={{ y: -14, rotateX: 6, rotateY: -6, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedService(service)}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative overflow-hidden cantera-block rounded-3xl p-7 border-2 border-[#404744]/15 hover:border-[#C5A36B] text-center flex flex-col items-center justify-between transition-colors shadow-md hover:shadow-[0_24px_48px_rgba(64,71,68,0.2)]"
              >
                <motion.div
                  animate={{ x: ["-130%", "230%"] }}
                  transition={{ repeat: Infinity, duration: 4.2, delay: idx * 0.45, ease: "easeInOut" }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A36B]/22 to-transparent -skew-x-12 pointer-events-none"
                />

                <div className="w-full relative z-10">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#71877B] mb-5">
                    <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
                    <span>Solución Integral</span>
                  </span>
                  <div className="mb-6">
                    <Service3DGraphic id={service.id} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#404744] group-hover:text-[#71877B] transition-colors mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#404744]/75 leading-relaxed">{service.short}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71877B] group-hover:text-[#C5A36B] transition-colors relative z-10">
                  <span>Abrir detalle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>
            ))}
          </div>

          {/* ¿No sabes por dónde empezar? */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cantera-block rounded-3xl p-8 sm:p-10 border-2 border-[#C5A36B]/45 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
          >
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744]">
                ¿No sabes por dónde empezar?
              </h3>
              <p className="text-sm sm:text-base text-[#404744]/80 mt-2 leading-relaxed">
                Comienza con el diagnóstico de 5 días. Detectamos dónde se escapan tus clientes hoy
                y trazamos una hoja de ruta clara sin compromisos forzosos.
              </p>
            </div>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={getWhatsAppUrl(
                "Hola KAANVA, quiero platicar sobre mi negocio y conocer el diagnóstico de 5 días."
              )}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors shadow-md"
            >
              <span>Hablemos de tu negocio</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>

          {/* Guías Prácticas KAANVA A PANTALLA COMPLETA Y ANIMADAS */}
          <div className="mt-16 pt-14 border-t border-[#404744]/15 w-full">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
                  <BookOpen className="w-4 h-4" />
                  <span>Guías Prácticas KAANVA</span>
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#404744] mt-2">
                  Soluciones clave para hacer crecer tu negocio
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_ARTICLES.map((art, idx) => (
                  <motion.button
                    key={art.id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveArticleIdx(idx)}
                    className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                      activeArticleIdx === idx
                        ? "bg-[#71877B] text-[#F4F1E9] shadow-md border border-[#C5A36B]"
                        : "cantera-block text-[#404744] border border-[#404744]/15 hover:border-[#C5A36B]"
                    }`}
                  >
                    {art.tag}
                  </motion.button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={currentArticle.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="w-full cantera-block rounded-3xl p-8 sm:p-12 border border-[#C5A36B]/40 shadow-lg grid lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#71877B] mb-3">
                    <span>{currentArticle.tag}</span>
                    <span>•</span>
                    <span>{currentArticle.readTime}</span>
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744] mb-4 leading-snug">
                    {currentArticle.title}
                  </h4>
                  <p className="text-sm sm:text-base text-[#404744]/80 leading-relaxed mb-6">
                    {currentArticle.summary}
                  </p>
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={getWhatsAppUrl(currentArticle.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#71877B] text-[#F4F1E9] text-sm font-medium hover:bg-[#404744] transition-colors"
                  >
                    <span>{currentArticle.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#F4F1E9] border border-[#404744]/10 p-6">
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#C5A36B] mb-4">
                    Puntos Clave de Implementación
                  </span>
                  <ul className="space-y-3">
                    {currentArticle.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#404744]/85">
                        <CheckCircle2 className="w-4 h-4 text-[#71877B] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>
      <GrecaFrieze />
      {/* Modal detallado al dar clic en cada servicio */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 bg-[#404744]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
             <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F4F1E9] max-w-2xl w-full rounded-3xl p-6 sm:p-8 border-2 border-[#C5A36B] shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-4">
                  <Service3DGraphic id={selectedService.id} />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                    Solución Especializada KAANVA
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744]">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-full hover:bg-[#404744]/10 text-[#404744]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#404744]/85 leading-relaxed mb-6">
                {selectedService.description}
              </p>

              {selectedService.subItems.length > 0 && (
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {selectedService.subItems.map((sub) => (
                    <div
                      key={sub.name}
                      className="cantera-block rounded-2xl p-4 border border-[#404744]/12"
                    >
                      <div className="flex items-center gap-2 font-serif text-lg font-semibold text-[#71877B] mb-1">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A36B] shrink-0" />
                        <span>{sub.name}</span>
                      </div>
                      <p className="text-xs text-[#404744]/80 leading-relaxed">{sub.detail}</p>
                    </div>
                  ))}
                </div>
              )}

              <a
              href={getWhatsAppUrl(selectedService.waMessage)}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors"
              >
                <span>Cotiza tu sitio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
