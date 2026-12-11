import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const WA_BASE = "https://wa.me" + "529531285659";

export default function ContactForm({ compact = false }) {
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    empresa: "",
    sector: "Turismo y Hospitalidad",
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
    const datos = { ...formData };

    try {
      if (scriptUrl && !scriptUrl.includes("TU_ID_AQUI")) {
        await fetch(scriptUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        });
      }

      setStatus("success");

      const textoWhatsApp =
        "Hola KAANVA, soy *" +
        datos.nombre +
        "* de *" +
        datos.empresa +
        "* (" +
        datos.sector +
        ").\n\nNecesito resolver:\n" +
        datos.mensaje;

      window.open(
        WA_BASE + "?text=" + encodeURIComponent(textoWhatsApp),
        "_blank",
        "noopener,noreferrer"
      );

      setFormData({
        nombre: "",
        telefono: "",
        empresa: "",
        sector: "Turismo y Hospitalidad",
        mensaje: "",
      });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`cantera-block rounded-2xl border ${
        compact ? "p-5 space-y-4" : "p-6 sm:p-8 space-y-5"
      }`}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-1.5">
            Tu nombre *
          </label>
          <input
            type="text"
            name="nombre"
            required
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej. Andrea Morales"
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-1.5">
            WhatsApp / Teléfono *
          </label>
          <input
            type="tel"
            name="telefono"
            required
            value={formData.telefono}
            onChange={handleChange}
            placeholder="953 128 5659"
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-1.5">
            Nombre de tu empresa *
          </label>
          <input
            type="text"
            name="empresa"
            required
            value={formData.empresa}
            onChange={handleChange}
            placeholder="Ej. Grupo Cantera"
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-1.5">
            Sector
          </label>
          <select
            name="sector"
            value={formData.sector}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
          >
            <option value="Turismo y Hospitalidad">Turismo y Hospitalidad</option>
            <option value="Bienes Raíces y Construcción">Bienes Raíces y Construcción</option>
            <option value="Comercio Regional">Comercio Regional</option>
            <option value="Productos Regionales">Productos Regionales</option>
            <option value="Mezcal / Café">Mezcal / Café</option>
            <option value="Servicios Profesionales">Servicios Profesionales</option>
            <option value="Otro sector">Otro sector</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#404744]/80 mb-1.5">
          ¿Qué necesitas resolver hoy?
        </label>
        <textarea
          name="mensaje"
          rows={compact ? 3 : 4}
          required
          value={formData.mensaje}
          onChange={handleChange}
          placeholder="Cuéntanos brevemente sobre tu proyecto o proceso..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#F4F1E9] border border-[#404744]/15 text-sm focus:outline-none focus:border-[#71877B]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3.5 rounded-xl bg-[#71877B] text-[#F4F1E9] font-medium hover:bg-[#404744] transition-colors disabled:opacity-60"
      >
        {status === "loading"
          ? "Registrando solicitud..."
          : "Enviar solicitud y abrir WhatsApp →"}
      </button>

      {status === "success" && (
        <div className="flex items-center gap-2 text-sm text-[#71877B] bg-[#71877B]/10 p-3 rounded-xl">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>¡Solicitud registrada! Abriendo WhatsApp para atención directa...</span>
        </div>
      )}

      {status === "error" && (
        <p className="text-sm text-red-700 bg-red-50 p-3 rounded-xl">
          Ocurrió un error al registrar. Escríbenos directo a kaanvamx@gmail.com.
        </p>
      )}

      <p className="text-xs text-[#404744]/65 leading-relaxed text-center">
        Tus datos se utilizan exclusivamente para preparar tu diagnóstico comercial conforme a
        nuestro aviso de confidencialidad.
      </p>
    </form>
  );
}
