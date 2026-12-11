import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles, X } from "lucide-react";
import { Service3DGraphic } from "./GrecasCantera";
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
      {/* 2.- NOSOTROS */}
      <section id="nosotros" className="py-20 px-6 border-t border-[#404744]/10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Nosotros
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#404744] mt-2">
              Identidad y Propósito
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-14">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="cantera-block rounded-2xl p-8 border border-[#404744]/15"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                Misión
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#404744] mt-2 mb-3">
                Impulsar negocios oaxaqueños con sistemas digitales claros
              </h3>
              <p className="text-sm text-[#404744]/85 leading-relaxed">
                Traducimos el potencial de las empresas de Oaxaca al mundo digital mediante
                estrategia, diseño y automatización, creando sistemas claros que les permiten
                vender más, atender mejor y crecer sin depender de intermediarios.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#71877B] text-[#F4F1E9] rounded-2xl p-8 border border-[#C5A36B]"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                Visión
              </span>
              <h3 className="font-serif text-2xl font-semibold mt-2 mb-3">
                Referente tecnológico desde la Mixteca hacia el mundo
              </h3>
              <p className="text-sm text-[#F4F1E9]/90 leading-relaxed">
                Ser la consultora digital referente en Oaxaca y el sur-sureste de México,
                posicionando negocios de turismo, bienes raíces y comercio regional como marcas
                competitivas de clase mundial creadas desde la Mixteca.
              </p>
            </motion.div>
          </div>

          {/* Filosofía */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="cantera-block rounded-3xl p-8 sm:p-10 border border-[#404744]/15"
          >
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
                Filosofía • To’on Ndavi (Mixteca Baja)
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744] mt-2">
                Kaanva significa “hablar bien”: comunicación clara y efectiva
              </h3>
              <p className="text-sm text-[#404744]/80 mt-2">
                Traducimos el potencial de las empresas de Oaxaca al lenguaje digital moderno.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#F4F1E9] rounded-2xl p-6 border border-[#404744]/10">
                <h4 className="font-serif text-xl font-semibold text-[#71877B] mb-2">
                  Hablar bien (Kaanva)
                </h4>
                <p className="text-sm text-[#404744]/80 leading-relaxed">
                  Comunicamos con claridad absoluta: qué hacemos, cuánto cuesta y cómo contribuirá
                  al crecimiento real de tu negocio.
                </p>
              </div>

              <div className="bg-[#F4F1E9] rounded-2xl p-6 border border-[#404744]/10">
                <h4 className="font-serif text-xl font-semibold text-[#71877B] mb-2">
                  Raíz con estándar global
                </h4>
                <p className="text-sm text-[#404744]/80 leading-relaxed">
                  Honramos nuestra identidad, cercanía y palabra, operando con tecnología y
                  métricas de firmas internacionales.
                </p>
              </div>

              <div className="bg-[#F4F1E9] rounded-2xl p-6 border border-[#404744]/10">
                <h4 className="font-serif text-xl font-semibold text-[#71877B] mb-2">
                  Alianza honesta
                </h4>
                <p className="text-sm text-[#404744]/80 leading-relaxed">
                  Trabajamos como socios estratégicos del empresario oaxaqueño, cuidando su
                  inversión como propia y recomendando únicamente lo que su negocio realmente
                  necesita en cada etapa.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3.- SERVICIOS */}
      <section id="servicios" className="py-20 px-6 border-t border-[#404744]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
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
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, idx) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedService(service)}
                className="cantera-block rounded-2xl p-7 border border-[#404744]/15 hover:border-[#C5A36B] text-center flex flex-col items-center justify-between transition-all shadow-sm group"
              >
                <div className="w-full">
                  <span className="inline-block text-xs font-bold tracking-widest text-[#C5A36B] mb-4">
                    SERVICIO {service.id}
                  </span>
                  <div className="mb-5">
                    <Service3DGraphic id={service.id} />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#404744] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#404744]/75 leading-relaxed">{service.short}</p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#71877B] group-hover:text-[#404744]">
                  <span>Abrir detalle</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </motion.button>
            ))}
          </div>

          {/* ¿No sabes por dónde empezar? */}
          <div className="cantera-block rounded-3xl p-8 sm:p-10 border-2 border-[#C5A36B]/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744]">
                ¿No sabes por dónde empezar?
              </h3>
              <p className="text-sm sm:text-base text-[#404744]/80 mt-2 leading-relaxed">
                Comienza con el diagnóstico de 5 días. Detectamos dónde se escapan tus clientes hoy
                y trazamos una hoja de ruta clara sin compromisos forzosos.
              </p>
            </div>
            <a
href={getWhatsAppUrl(
  "Hola KAANVA, quiero platicar sobre mi negocio y conocer el diagnóstico de 5 días."
)}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors"
            >
              <span>Hablemos de tu negocio</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          {/* Guías y artículos breves interactivos por servicio clave */}
          <div className="mt-14 pt-12 border-t border-[#404744]/12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Guías Prácticas KAANVA</span>
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#404744] mt-1">
                  Soluciones clave para hacer crecer tu negocio
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {SERVICE_ARTICLES.map((art, index) => {
                  const isActive = index === activeArticleIdx;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setActiveArticleIdx(index)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-[#71877B] text-[#F4F1E9] shadow-sm"
                          : "cantera-block text-[#404744]/80 border border-[#404744]/15 hover:border-[#C5A36B]"
                      }`}
                    >
                      {art.tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl cantera-block border border-[#C5A36B]/45 p-7 sm:p-10 shadow-sm">
              <AnimatePresence mode="wait">
                <motion.article
                  key={currentArticle.id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="grid lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[#71877B]">
                      <span className="px-3 py-1 rounded-full bg-[#71877B]/12">
                        {currentArticle.tag}
                      </span>
                      <span className="text-[#404744]/60">{currentArticle.readTime}</span>
                    </div>

                    <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#404744] leading-snug">
                      {currentArticle.title}
                    </h4>

                    <p className="text-sm sm:text-base text-[#404744]/80 leading-relaxed">
                      {currentArticle.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-[#F4F1E9] rounded-2xl p-6 border border-[#404744]/12 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5A36B]">
                      <Sparkles className="w-4 h-4" />
                      <span>Puntos clave de implementación</span>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm text-[#404744]/85">
                      {currentArticle.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#71877B] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={getWhatsAppUrl(currentArticle.waMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#71877B] text-[#F4F1E9] text-sm font-medium hover:bg-[#404744] transition-colors"
                    >
                      <span>{currentArticle.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
          </div>
        </div>
      </section>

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
                      Servicio {selectedService.id}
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
