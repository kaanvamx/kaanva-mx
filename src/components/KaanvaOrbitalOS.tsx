"use client";
import React, { useState } from "react";

export type ModuloKaanva = "nucleo" | "ecosistema" | "proyectos" | "servicios" | "planes" | "contacto";

interface Props {
  modulo: ModuloKaanva;
  onSelectModulo: (m: ModuloKaanva) => void;
  onOpenModal: () => void;
}

export function KaanvaHeroHolografico({ onSelectModulo, onOpenModal }: Omit<Props, "modulo">) {
  const [cardActiva, setCardActiva] = useState(0);
  const tarjetas = [
    { titulo: "Catálogo / Web Dinámica IA", tag: "● Telemetry • 0.4s Edge", mod: "servicios" as ModuloKaanva },
    { titulo: "Mapa Interactivo de Lotes 3D", tag: "● Inventario en Vivo", mod: "proyectos" as ModuloKaanva },
    { titulo: "Agente Virtual WhatsApp 24/7", tag: "● Cierre Automático", mod: "planes" as ModuloKaanva },
  ];

  return (
    <div className="flex flex-col items-center justify-between min-h-[calc(100dvh-1rem)] max-w-5xl mx-auto px-4 pt-20 sm:pt-24 pb-44 sm:pb-28 text-center">
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#F4F5F4] mt-2">
        Arma tu solución<br />
        digital <span className="text-[#1ED796] drop-shadow-[0_0_18px_rgba(30,215,150,0.45)]">con IA</span>
      </h1>

      {/* NÚCLEO HOLOGRÁFICO 3D CON ÓRBITAS Y NODOS LUMINOSOS */}
      <div className="relative my-1 sm:my-3 flex items-center justify-center w-64 h-56 sm:w-80 sm:h-64 select-none">
        <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-radial from-[#1ED796]/30 via-[#6366F1]/15 to-transparent blur-2xl animate-pulse" />

        <svg viewBox="0 0 320 260" className="w-full h-full overflow-visible drop-shadow-[0_0_22px_rgba(30,215,150,0.55)]">
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#1ED796" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#1ED796" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hexStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="50%" stopColor="#1ED796" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>

          {/* Anillos orbitales inclinados animados */}
          <g className="origin-[160px_130px] animate-spin" style={{ animationDuration: "18s" }}>
            <ellipse cx="160" cy="130" rx="112" ry="38" transform="rotate(-26 160 130)" fill="none" stroke="#67E8F9" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="6 4" />
            <circle cx="262" cy="82" r="3" fill="#67E8F9" />
          </g>
          <g className="origin-[160px_130px] animate-spin" style={{ animationDuration: "24s", animationDirection: "reverse" }}>
            <ellipse cx="160" cy="130" rx="112" ry="38" transform="rotate(28 160 130)" fill="none" stroke="#D8B46C" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="62" cy="182" r="3" fill="#D8B46C" />
          </g>

          {/* Cubo / Icosaedro Holográfico */}
          <polygon points="160,44 234,87 234,173 160,216 86,173 86,87" fill="rgba(30,215,150,0.06)" stroke="url(#hexStroke)" strokeWidth="1.8" />
          <polygon points="160,68 212,98 212,162 160,192 108,162 108,98" fill="rgba(103,232,249,0.07)" stroke="#67E8F9" strokeOpacity="0.7" strokeWidth="1.2" />
          <line x1="160" y1="44" x2="160" y2="216" stroke="#67E8F9" strokeOpacity="0.5" />
          <line x1="86" y1="87" x2="234" y2="173" stroke="#67E8F9" strokeOpacity="0.5" />
          <line x1="234" y1="87" x2="86" y2="173" stroke="#67E8F9" strokeOpacity="0.5" />
          <line x1="160" y1="44" x2="212" y2="162" stroke="#1ED796" strokeOpacity="0.35" />
          <line x1="160" y1="44" x2="108" y2="162" stroke="#1ED796" strokeOpacity="0.35" />
          <line x1="160" y1="216" x2="212" y2="98" stroke="#1ED796" strokeOpacity="0.35" />
          <line x1="160" y1="216" x2="108" y2="98" stroke="#1ED796" strokeOpacity="0.35" />

          {/* Nodos brillantes en vértices */}
          {[[160, 44], [234, 87], [234, 173], [160, 216], [86, 173], [86, 87]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#E0F2FE" />
          ))}

          {/* Núcleo energético central */}
          <circle cx="160" cy="130" r="34" fill="url(#coreGlow)" />
          <circle cx="160" cy="130" r="10" fill="#FFFFFF" fillOpacity="0.9" />

          {/* Línea conectora HUD hacia 99.4% */}
          <polyline points="222,96 244,82 262,82" fill="none" stroke="#67E8F9" strokeOpacity="0.75" strokeWidth="1.2" />
        </svg>

        <div className="absolute right-0 sm:-right-8 top-[22%] text-left pointer-events-none">
          <div className="text-sm sm:text-base font-extrabold text-[#F4F5F4] leading-none">99.4%</div>
          <div className="text-[10px] font-mono text-[#1ED796] mt-0.5">IA • Ready</div>
        </div>
      </div>

      {/* TARJETAS GLASS HOLOGRÁFICAS (DESLIZABLES EN MÓVIL, GRID EN PC) */}
      <div className="w-full max-w-2xl space-y-3 z-20">
        <div className="flex sm:grid sm:grid-cols-3 gap-2.5 overflow-x-auto snap-x snap-mandatory pb-1 no-scrollbar text-left">
          {tarjetas.map((t, idx) => (
            <button
              key={t.titulo}
              onClick={() => { setCardActiva(idx); onSelectModulo(t.mod); }}
              className={`min-w-[68%] sm:min-w-0 snap-start p-3.5 rounded-2xl backdrop-blur-md border transition cursor-pointer ${
                cardActiva === idx
                  ? "bg-[#11172E]/90 border-[#1ED796] shadow-[0_0_20px_rgba(30,215,150,0.25)]"
                  : "bg-[#0B0F1F]/85 border-white/15 hover:border-[#D8B46C]/60"
              }`}
            >
              <div className="text-xs sm:text-sm font-bold text-[#F4F5F4] leading-snug">{t.titulo}</div>
              <div className="mt-2 inline-block px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-[#A3A8BD]">
                {t.tag}
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-center sm:justify-end">
          <button
            onClick={onOpenModal}
            className="px-5 py-2 rounded-full bg-[#11172E]/90 border border-[#D8B46C]/70 hover:border-[#1ED796] text-xs sm:text-sm font-bold text-[#F4F5F4] shadow-[0_0_22px_rgba(30,215,150,0.3)] hover:scale-105 transition cursor-pointer"
          >
            🪄 <span className="text-[#D8B46C]">Diagnóstico</span> IA →
          </button>
        </div>
      </div>
    </div>
  );
}

export function KaanvaDialOrbital({ modulo, onSelectModulo }: Omit<Props, "onOpenModal">) {
  const [abierto, setAbierto] = useState(true);
  const opciones: { id: ModuloKaanva; label: string; icon: string }[] = [
    { id: "nucleo", label: "Núcleo IA", icon: "⚛️" },
    { id: "ecosistema", label: "Ecosistema", icon: "🌐" },
    { id: "proyectos", label: "Proyectos", icon: "📁" },
    { id: "servicios", label: "Servicios", icon: "⚡" },
    { id: "planes", label: "Planes", icon: "💎" },
    { id: "contacto", label: "Contacto", icon: "📲" },
  ];

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex items-end justify-end pointer-events-none">
      {/* ARCOS DE RADAR CONCÉNTRICOS SVG EN ESQUINA INFERIOR DERECHA */}
      {abierto && (
        <svg
          viewBox="0 0 340 340"
          className="fixed bottom-0 right-0 w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] pointer-events-none opacity-85"
        >
          <circle cx="305" cy="305" r="115" fill="none" stroke="#1ED796" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="3 5" />
          <circle cx="305" cy="305" r="175" fill="none" stroke="#D8B46C" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="305" cy="305" r="235" fill="none" stroke="#6366F1" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="6 6" />
          <line x1="305" y1="305" x2="115" y2="175" stroke="#D8B46C" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="305" y1="305" x2="155" y2="105" stroke="#1ED796" strokeOpacity="0.3" strokeWidth="1" />
          <line x1="305" y1="305" x2="95" y2="255" stroke="#6366F1" strokeOpacity="0.3" strokeWidth="1" />
          <text x="165" y="138" fill="#A3A8BD" fontSize="7" fontFamily="monospace" transform="rotate(-32 165 138)">01 // NÚCLEO</text>
          <text x="128" y="210" fill="#A3A8BD" fontSize="7" fontFamily="monospace" transform="rotate(-55 128 210)">02 // ECO</text>
        </svg>
      )}

      {/* BOTONES EN ABANICO SOBRE LA ÓRBITA */}
      {abierto && (
        <div className="relative flex flex-col items-end gap-1.5 sm:gap-2 mr-2 mb-1 pointer-events-auto">
          {opciones.map((op, i) => {
            const activo = modulo === op.id;
            const offset = [0, 24, 42, 46, 34, 10][i];
            return (
              <button
                key={op.id}
                onClick={() => onSelectModulo(op.id)}
                style={{ transform: `translateX(-${offset}px)` }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold backdrop-blur-md border transition cursor-pointer ${
                  activo
                    ? "bg-[#11172E]/95 border-[#1ED796] text-[#1ED796] shadow-[0_0_18px_rgba(30,215,150,0.45)]"
                    : "bg-[#0B0F1F]/90 border-[#D8B46C]/45 text-[#F4F5F4] hover:border-[#1ED796]"
                }`}
              >
                <span>{op.icon}</span>
                <span>{op.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* NÚCLEO ATÓMICO GIRATORIO */}
      <button
        onClick={() => setAbierto(!abierto)}
        aria-label="Alternar Dial Orbital KAANVA"
        className="pointer-events-auto relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#090D1C] border-2 border-[#D8B46C] shadow-[0_0_35px_rgba(30,215,150,0.6)] flex items-center justify-center cursor-pointer hover:scale-105 transition"
      >
        <span className="absolute inset-1 rounded-full border border-dashed border-[#1ED796]/80 animate-spin" style={{ animationDuration: "12s" }} />
        <span className="absolute inset-2.5 rounded-full border border-[#818CF8]/50 animate-ping" style={{ animationDuration: "3s" }} />
        <span className="text-2xl">⚛️</span>
      </button>
    </div>
  );
}
