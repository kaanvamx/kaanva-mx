"use client";
import React, { useState } from "react";
import { SITE_CONFIG } from "./config/site";

interface ConsultaModalProps {
  abierto: boolean;
  onCerrar: () => void;
  servicioInicial?: string;
}

export default function ConsultaModal({
  abierto,
  onCerrar,
  servicioInicial = "",
}: ConsultaModalProps) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [sector, setSector] = useState(SITE_CONFIG.sectoresFormulario[0]);
  const [mensaje, setMensaje] = useState(servicioInicial);
  const [enviado, setEnviado] = useState(false);

  if (!abierto) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);

    const textoWhatsApp = `Hola KAANVA, solicito diagnóstico comercial:\n• Nombre: ${nombre}\n• WhatsApp: ${telefono}\n• Empresa: ${empresa}\n• Sector: ${sector}\n• Necesidad: ${mensaje || "Diagnóstico general"}`;

    setTimeout(() => {
      window.open(SITE_CONFIG.waLink(textoWhatsApp), "_blank", "noopener,noreferrer");
      setEnviado(false);
      onCerrar();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#171A24] to-[#0B0F1F] border-2 border-[#D8B46C]/70 p-6 sm:p-8 shadow-[0_0_50px_rgba(30,215,150,0.25)]">
        {/* Botón cerrar */}
        <button
          onClick={onCerrar}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#131936] border border-white/15 text-[#A3A8BD] hover:text-[#1ED796] flex items-center justify-center cursor-pointer"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img
            src="/brand/icono-celular-greca.png"
            alt="Consulta KAANVA"
            className="w-10 h-10 object-contain"
          />
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#D8B46C] uppercase">
              Diagnóstico Directo • KAANVA.mx
            </span>
            <h3 className="text-xl font-extrabold text-[#F4F5F4]">
              Agenda tu Consulta
            </h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
          <div>
            <label className="block text-xs font-mono text-[#A3A8BD] mb-1">
              Tu nombre *
            </label>
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Carlos Mendoza"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm text-[#F4F5F4] outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-[#A3A8BD] mb-1">
                WhatsApp / Teléfono *
              </label>
              <input
                type="tel"
                required
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="953 000 0000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm text-[#F4F5F4] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#A3A8BD] mb-1">
                Nombre de tu empresa *
              </label>
              <input
                type="text"
                required
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                placeholder="Ej. Hotel Mixteca"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm text-[#F4F5F4] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#A3A8BD] mb-1">
              Sector *
            </label>
            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm text-[#F4F5F4] outline-none"
            >
              {SITE_CONFIG.sectoresFormulario.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#A3A8BD] mb-1">
              ¿Qué necesitas resolver hoy?
            </label>
            <textarea
              rows={2}
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Sitio web, catálogo automatizado, menú digital, logotipo..."
              className="w-full px-3.5 py-2 rounded-xl bg-[#05060E] border border-white/15 focus:border-[#1ED796] text-sm text-[#F4F5F4] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#1ED796] hover:bg-[#19be84] text-[#05060E] font-extrabold text-xs sm:text-sm tracking-wide shadow-[0_0_25px_rgba(30,215,150,0.4)] transition cursor-pointer"
          >
            Enviar solicitud y abrir WhatsApp →
          </button>

          {enviado && (
            <p className="text-center text-xs font-mono text-[#1ED796] animate-pulse">
              ¡Solicitud registrada! Abriendo WhatsApp para atención directa...
            </p>
          )}

          <p className="text-[11px] text-center text-[#A3A8BD] leading-snug pt-1">
            Tus datos se utilizan exclusivamente para preparar tu diagnóstico comercial conforme a nuestro{" "}
            <a href="/privacidad" className="text-[#D8B46C] underline">
              aviso de confidencialidad
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}

