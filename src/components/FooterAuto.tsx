"use client";
import React, { useState } from "react";
import Link from "next/link";
import { SITE_CONFIG, SeccionId } from "./config/site";

interface FooterAutoProps {
  onSelectSeccion: (s: SeccionId) => void;
}

export default function FooterAuto({ onSelectSeccion }: FooterAutoProps) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      {/* Zona detectora invisible en el borde inferior de la pantalla */}
      <div
        onMouseEnter={() => setVisible(true)}
        className="fixed bottom-0 left-0 right-24 h-6 z-40"
      />

      {/* Pestaña discreta indicadora */}
      <button
        onClick={() => setVisible((v) => !v)}
        onMouseEnter={() => setVisible(true)}
        className="fixed bottom-2 left-4 z-40 px-3 py-1 rounded-full bg-[#0B0F1F]/90 border border-[#D8B46C]/40 text-[10px] font-mono text-[#A3A8BD] hover:text-[#1ED796] hover:border-[#1ED796] backdrop-blur-md transition cursor-pointer"
      >
        {visible ? "▼ Ocultar pie" : "▲ Info & Redes"}
      </button>

      {/* Pie de página desplegable */}
      <footer
        onMouseLeave={() => setVisible(false)}
        className={`fixed bottom-0 left-0 right-0 z-50 bg-[#05060E]/95 backdrop-blur-xl border-t border-[#D8B46C]/45 transition-transform duration-300 ${
          visible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs">
          {/* Identidad y Ubicación */}
          <div className="space-y-0.5">
            <p className="font-bold text-[#F4F5F4]">
              KAANVA Consultoría Digital{" "}
              <span className="text-[#1ED796]">• Hablamos claro. Generamos resultados.</span>
            </p>
            <p className="text-[#A3A8BD]">
              Oaxaca, México • Estrategia global, identidad oaxaqueña.
            </p>
            <p className="text-[11px] text-[#A3A8BD]/80 font-mono">
              © 2026 Kaanva Consultoría Digital. Todos los derechos reservados.
            </p>
          </div>

          {/* Contacto Directo */}
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#F4F5F4] hover:text-[#1ED796] transition"
            >
              ✉ {SITE_CONFIG.email}
            </a>
            <a
              href={SITE_CONFIG.waLink("Hola KAANVA, me gustaría recibir información.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1ED796] hover:underline font-bold"
            >
              ✆ WhatsApp {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>

          {/* Redes Sociales y Enlaces Legales */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <a
              href="https://www.instagram.com/kaanva.mx/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D8B46C] hover:text-[#1ED796]"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61597083610420"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D8B46C] hover:text-[#1ED796]"
            >
              Facebook
            </a>
            <a
              href="https://www.tiktok.com/@kaanva.mx?is_from_webapp=1&sender_device=pc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D8B46C] hover:text-[#1ED796]"
            >
              TikTok
            </a>
            <span className="text-white/20">|</span>
            <Link href="/terminos" className="text-[#A3A8BD] hover:text-[#F4F5F4]">
              Términos y condiciones
            </Link>
            <Link href="/privacidad" className="text-[#A3A8BD] hover:text-[#F4F5F4]">
              Políticas de privacidad
            </Link>
            <button
              onClick={() => {
                onSelectSeccion("inicio");
                setVisible(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#131936] border border-[#1ED796]/40 text-[#1ED796] hover:bg-[#1ED796] hover:text-[#05060E] transition cursor-pointer"
            >
              Menú
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
