"use client";
import React, { useState } from "react";
import { SITE_CONFIG, SeccionId } from "./config/site";

interface NavbarProps {
  seccionActiva: SeccionId;
  onSelectSeccion: (s: SeccionId) => void;
  onOpenModal: () => void;
}

export default function Navbar({
  seccionActiva,
  onSelectSeccion,
  onOpenModal,
}: NavbarProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 pointer-events-auto">
        {/* IZQUIERDA: Botón Agendar Consulta con icono de celular y greca animada */}
        <button
          onClick={onOpenModal}
          className="group relative flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-[#0B0F1F]/90 backdrop-blur-md border border-[#D8B46C]/70 hover:border-[#1ED796] shadow-[0_0_22px_rgba(216,180,108,0.28)] transition cursor-pointer"
        >
          <span className="relative w-8 h-8 rounded-full bg-[#131936] border border-[#1ED796]/50 flex items-center justify-center overflow-hidden">
            <img
              src="/brand/icono-celular-greca.png"
              alt="Agendar consulta"
              className="w-6 h-6 object-contain animate-pulse group-hover:scale-110 transition-transform"
            />
          </span>
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider text-[#F4F5F4] group-hover:text-[#1ED796] transition">
            AGENDAR CONSULTA
          </span>
        </button>

        {/* CENTRO: Menú Desplegable en Piedra de Cantera con Grecas (abre/cierra solo con cursor o clic) */}
        <div
          className="relative"
          onMouseEnter={() => setMenuAbierto(true)}
          onMouseLeave={() => setMenuAbierto(false)}
        >
          <button
            onClick={() => setMenuAbierto((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-b from-[#1E222D] to-[#11141C] border-2 border-[#D8B46C]/60 hover:border-[#1ED796] text-xs font-mono font-bold tracking-widest text-[#F4F5F4] shadow-[0_6px_24px_rgba(0,0,0,0.65)] transition cursor-pointer"
          >
            <span className="text-[#D8B46C]">❖</span>
            <span>MENÚ</span>
            <span className={`text-[10px] text-[#1ED796] transition-transform ${menuAbierto ? "rotate-180" : ""}`}>
              ▼
            </span>
          </button>

          {menuAbierto && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-60 rounded-2xl p-1.5 bg-gradient-to-b from-[#232734] via-[#171A24] to-[#0E1017] border-2 border-[#D8B46C]/80 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl">
              {/* Cenefa superior de greca */}
              <div className="h-1.5 w-full rounded-t-xl bg-[repeating-linear-gradient(90deg,#D8B46C_0px,#D8B46C_8px,transparent_8px,transparent_12px,#1ED796_12px,#1ED796_20px,transparent_20px,transparent_24px)] opacity-75 mb-1.5" />

              <nav className="flex flex-col gap-1 font-mono">
                {SITE_CONFIG.menuNavegacion.map((item) => {
                  const activo = seccionActiva === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectSeccion(item.id);
                        setMenuAbierto(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs tracking-wider transition flex items-center justify-between cursor-pointer ${
                        activo
                          ? "bg-[#0B0F1F] border border-[#1ED796] text-[#1ED796] font-bold shadow-[0_0_15px_rgba(30,215,150,0.25)]"
                          : "text-[#F4F5F4] hover:bg-[#0B0F1F]/70 hover:text-[#D8B46C]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-[10px] opacity-70">{activo ? "◆" : "›"}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Cenefa inferior de greca */}
              <div className="h-1.5 w-full rounded-b-xl bg-[repeating-linear-gradient(90deg,#1ED796_0px,#1ED796_8px,transparent_8px,transparent_12px,#D8B46C_12px,#D8B46C_20px,transparent_20px,transparent_24px)] opacity-75 mt-1.5" />
            </div>
          )}
        </div>

        {/* DERECHA: Logotipo Oficial con efecto y animación que regresa siempre al Inicio */}
        <button
          onClick={() => onSelectSeccion("inicio")}
          title="Volver al Inicio — KAANVA"
          className="group relative flex items-center cursor-pointer focus:outline-none"
        >
          <span className="absolute -inset-2 rounded-full bg-[#1ED796]/15 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          <img
            src="/brand/logo-kaanva-oficial.png"
            alt="KAANVA Consultoría Digital"
            className="h-10 sm:h-12 w-auto object-contain mix-blend-lighten drop-shadow-[0_0_12px_rgba(30,215,150,0.45)] group-hover:scale-105 transition-transform"
          />
        </button>
      </div>
    </header>
  );
}
