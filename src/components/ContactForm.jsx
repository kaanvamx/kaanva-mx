import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { getWhatsAppUrl } from "../utils/whatsapp";

const SECTORS = [
  "Turismo y Hospitalidad",
  "Bienes Raíces y Desarrollo",
  "Productores y Comercio Regional (Mezcal / Café)",
  "Servicios Profesionales / Salud",
  "Otro sector",
];

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

export default function ContactForm({ compact = false }) {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    empresa: "",
    sector: SECTORS[0],
    mensaje: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildWaUrl = () => {
    const waText = [
      `Hola KAANVA, soy *${formData.nombre}* de *${formData.empresa}* (${formData.sector}).`,
      formData.mensaje
        ? `Necesito resolver: ${formData.mensaje}`
        : "Me interesa agendar un diagnóstico para mi negocio.",
      `Mi contacto: ${formData.telefono}`,
    ].join("\n\n");
    return getWhatsAppUrl(waText);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const waUrl = buildWaUrl();

    try {
      if (GOOGLE_SCRIPT_URL) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(formData),
        });
      }
      setStatus("sent");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } catch {
      setStatus("sent");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`cantera-block rounded-2xl border border-[#404744]/15 shadow-sm ${
        compact ? "p-5 space-y-4" : "p-8 space-y-5"
      }`}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744] mb-1.5">
            Tu Nombre *
          </label>
          <input
            type="text"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej. Andrea Morales"
            className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/20 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744] mb-1.5">
            WhatsApp / Teléfono *
          </label>
          <input
            type="tel"
            name="telefono"
            required
            value={formData.telefono}
            onChange={handleChange}
            placeholder="953 128 5659"
            className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/20 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744] mb-1.5">
            Nombre de tu Empresa *
          </label>
          <input
            type="text"
            name="empresa"
            required
            value={formData.empresa}
            onChange={handleChange}
            placeholder="Ej. Grupo Cantera"
            className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/20 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744] mb-1.5">
            Sector
          </label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/20 text-sm focus:outline-none focus:border-[#71877B]"
          >
            {SECTORS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744] mb-1.5">
          ¿Qué necesitas resolver hoy?
        </label>
        <textarea
          name="mensaje"
          rows={compact ? 3 : 4}
          value={formData.mensaje}
          onChange={handleChange}
          placeholder="Cuéntanos brevemente sobre tu proyecto o proceso..."
          className="w-full px-4 py-3 rounded-xl bg-[#F4F1E9] border border-[#404744]/20 text-sm focus:outline-none focus:border-[#71877B]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-4 px-6 rounded-xl bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>
          {status === "sending" ? "Registrando solicitud..." : "Enviar solicitud y abrir WhatsApp →"}
        </span>
        <Send className="w-4 h-4" />
      </button>

      {status === "sent" && (
        <div className="flex items-center justify-between gap-2 text-xs text-[#71877B] bg-[#71877B]/10 px-4 py-3 rounded-xl">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>¡Datos guardados! Se abrió WhatsApp en una nueva pestaña.</span>
          </div>
          <a
            href={buildWaUrl()}
            target="_blank"
            rel="noreferrer"
            className="font-bold underline shrink-0"
          >
            Abrir WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
