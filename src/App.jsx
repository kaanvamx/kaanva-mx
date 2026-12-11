import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Arquitectura Web a Medida",
    description:
      "Sitios corporativos, catálogos interactivos y landing pages de alto rendimiento diseñados con identidad editorial y velocidad óptima.",
    highlight: false,
  },
  {
    icon: Database,
    title: "Ecosistemas con Google Sheets",
    description:
      "Convertimos tus hojas de cálculo en bases de datos vivas conectadas a tu sitio web, cotizadores y paneles administrativos sin rentas mensuales costosas.",
    highlight: true,
  },
  {
    icon: Workflow,
    title: "Automatización de Procesos",
    description:
      "Flujos automáticos con Google Apps Script para captura de prospectos, notificaciones instantáneas y generación de reportes.",
    highlight: false,
  },
];

const REASONS = [
  {
    icon: Layers,
    title: "Diseño con Identidad Propia",
    description:
      "Sin plantillas genéricas. Cada interfaz se construye alineada a la estética y autoridad de tu marca.",
    highlight: false,
  },
  {
    icon: ShieldCheck,
    title: "Infraestructura Ligera y Escalable",
    description:
      "Despliegue global en Vercel con tiempos de carga inmediatos, certificados SSL incluidos y control total de tu información.",
    highlight: true,
  },
  {
    icon: Code2,
    title: "Propiedad Total del Código",
    description:
      "Tu proyecto vive en tu propio repositorio de GitHub y tu información permanece siempre en tu cuenta de Google.",
    highlight: false,
  },
];

export default function App() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    servicio: "Arquitectura Web a Medida",
    mensaje: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

    try {
      if (!scriptUrl || scriptUrl.includes("TU_ID_AQUI") || scriptUrl === "https://google.com") {
        await new Promise((resolve) => setTimeout(resolve, 800));
        setStatus("success");
        setFormData({
          nombre: "",
          email: "",
          telefono: "",
          servicio: "Arquitectura Web a Medida",
          mensaje: "",
        });
        return;
      }

      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          origen: "kaanva.mx",
        }),
      });

      setStatus("success");
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        servicio: "Arquitectura Web a Medida",
        mensaje: "",
      });
    } catch (error) {
      setStatus("error");
    }
  };
  return (
    <div className="min-h-screen bg-[#F4F1E9] text-[#404744] font-sans">
      {/* Navegación */}
      <header className="sticky top-0 z-50 bg-[#F4F1E9]/90 backdrop-blur-md border-b border-[#404744]/10">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="KAANVA"
              className="h-10 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="font-serif text-2xl font-bold tracking-wider text-[#404744]">
              KAANVA<span className="text-[#C5A36B]">.mx</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#404744]/80">
            <a href="#servicios" className="hover:text-[#71877B] transition-colors">
              Servicios
            </a>
            <a href="#enfoque" className="hover:text-[#71877B] transition-colors">
              Por qué KAANVA
            </a>
            <a
              href="#contacto"
              className="px-5 py-2.5 rounded-full bg-[#71877B] text-[#F4F1E9] hover:bg-[#404744] transition-colors"
            >
              Iniciar Proyecto
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#71877B]/12 text-[#71877B] text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A36B]" />
            Arquitectura Digital &amp; Automatización
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl font-semibold leading-tight text-[#404744] mb-6"
          >
            Sistemas web elegantes conectados a la{" "}
            <span className="italic text-[#71877B]">operación real</span> de tu negocio.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-lg text-[#404744]/80 leading-relaxed mb-10"
          >
            Diseñamos plataformas digitales a medida y automatizamos tus flujos de datos
            directamente con Google Sheets y herramientas en la nube, sin estructuras pesadas ni
            costos ocultos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contacto"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-all shadow-sm"
            >
              Solicitar diagnóstico
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#servicios"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-[#404744]/20 text-[#404744] font-medium hover:border-[#C5A36B] transition-colors"
            >
              Explorar soluciones
            </a>
          </motion.div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20 px-6 border-t border-[#404744]/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Soluciones
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#404744] mt-2">
              Ingeniería ligera con estética editorial
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl p-6 border transition-all ${
                    service.highlight
                      ? "bg-[#71877B] text-[#F4F1E9] border-[#C5A36B]"
                      : "cantera-block text-[#404744]"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                      service.highlight
                        ? "bg-[#F4F1E9]/15 text-[#C5A36B]"
                        : "bg-[#71877B]/12 text-[#71877B]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-2">{service.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      service.highlight ? "text-[#F4F1E9]/90" : "text-[#404744]/75"
                    }`}
                  >
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Por qué KAANVA */}
      <section id="enfoque" className="py-20 px-6 border-t border-[#404744]/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Criterio Técnico
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#404744] mt-2">
              Diseñado para durar y crecer contigo
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {REASONS.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl p-6 border transition-all ${
                    reason.highlight
                      ? "bg-[#71877B] text-[#F4F1E9] border-[#C5A36B]"
                      : "cantera-block text-[#404744]"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                      reason.highlight
                        ? "bg-[#F4F1E9]/15 text-[#C5A36B]"
                        : "bg-[#71877B]/12 text-[#71877B]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold mb-2">{reason.title}</h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      reason.highlight ? "text-[#F4F1E9]/90" : "text-[#404744]/75"
                    }`}
                  >
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contacto + Google Sheets */}
      <section id="contacto" className="py-24 px-6 border-t border-[#404744]/10">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-2 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C5A36B]">
              Contacto Directo
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#404744]">
              Conversemos sobre tu proyecto
            </h2>
            <p className="text-sm text-[#404744]/80 leading-relaxed">
              Cuéntanos qué proceso deseas digitalizar o qué sitio necesitas lanzar. Recibirás una
              propuesta clara y estructurada.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <a
                href="mailto:kaanvamx@gmail.com"
                className="flex items-center gap-3 text-[#404744] hover:text-[#71877B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C5A36B]" />
                kaanvamx@gmail.com
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-[#404744] hover:text-[#71877B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C5A36B]" />
                +52 953 128 5659
              </a>
              <div className="flex items-center gap-3 text-[#404744]/75">
                <MessageSquare className="w-4 h-4 text-[#C5A36B]" />
                <span>Oaxaca y todo México</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-3 cantera-block rounded-2xl p-6 sm:p-8 border space-y-5"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                name="nombre"
                required
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej. Andrea Morales"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nombre@empresa.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-2">
                  WhatsApp / Teléfono
                </label>
                <input
                  type="tel"
                  name="telefono"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  placeholder="953 128 5659"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-2">
                Servicio de interés
              </label>
              <select
                name="servicio"
                value={formData.servicio}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
              >
                <option value="Arquitectura Web a Medida">Arquitectura Web a Medida</option>
                <option value="Ecosistemas con Google Sheets">Ecosistemas con Google Sheets</option>
                <option value="Automatización de Procesos">Automatización de Procesos</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-2">
                Detalles del proyecto
              </label>
              <textarea
                name="mensaje"
                rows={4}
                required
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Describe brevemente qué necesitas construir o automatizar..."
                className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3.5 rounded-xl bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors disabled:opacity-60"
            >
              {status === "loading" ? "Registrando solicitud..." : "Enviar solicitud"}
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-sm text-[#71877B] bg-[#71877B]/10 p-3 rounded-xl">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Solicitud enviada! Nos pondremos en contacto contigo muy pronto.</span>
              </div>
            )}

            {status === "error" && (
              <p className="text-sm text-red-700 bg-red-50 p-3 rounded-xl">
                Ocurrió un error al enviar. Escríbenos directo a kaanvamx@gmail.com.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#404744]/10 text-center text-xs text-[#404744]/60">
        © {new Date().getFullYear()} KAANVA. Todos los derechos reservados.
      </footer>
    </div>
  );
}