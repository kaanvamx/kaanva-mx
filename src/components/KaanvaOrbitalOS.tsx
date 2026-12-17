"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";
import { SITE_CONFIG, SeccionId } from "./config/site";

interface KaanvaOrbitalOSProps {
  seccionActiva: SeccionId;
  onSelectSeccion: (s: SeccionId) => void;
}

const ICONOS_SECCION: Record<SeccionId, string> = {
  inicio: "/brand/greca-mitla-cuadro.png",
  servicios: "/brand/srv-estrategia-rayo.png",
  auditoria: "/brand/srv-capas-web.png",
  planes: "/brand/srv-identidad-marca.png",
  nosotros: "/brand/srv-comunidad-crm.png",
  contacto: "/brand/srv-chat-atencion.png",
};

// Desplazamiento desde la izquierda igual a la Imagen 1 (arco suave hacia la izquierda del dial)
const ARCO_IZQUIERDO: string[] = [
  "ml-10 sm:ml-14",
  "ml-4 sm:ml-6",
  "ml-0",
  "ml-1 sm:ml-2",
  "ml-5 sm:ml-8",
  "ml-10 sm:ml-14",
];

interface LineaConexion {
  id: SeccionId;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  activo: boolean;
}

export default function KaanvaOrbitalOS({
  seccionActiva,
  onSelectSeccion,
}: KaanvaOrbitalOSProps) {
  const [abierto, setAbierto] = useState(false);
  const [lineas, setLineas] = useState<LineaConexion[]>([]);
  const [centroDial, setCentroDial] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const contenedorRef = useRef<HTMLDivElement>(null);
  const botonDialRef = useRef<HTMLButtonElement>(null);
  const capsulasRef = useRef<(HTMLButtonElement | null)[]>([]);

  const calcularConexiones = useCallback(() => {
    const cont = contenedorRef.current;
    const dial = botonDialRef.current;
    if (!cont || !dial) return;

    const cRect = cont.getBoundingClientRect();
    const dRect = dial.getBoundingClientRect();
    const x1 = dRect.left - cRect.left + dRect.width / 2;
    const y1 = dRect.top - cRect.top + dRect.height / 2;
    setCentroDial({ x: x1, y: y1 });

    const nuevas: LineaConexion[] = [];
    SITE_CONFIG.menuNavegacion.forEach((item, idx) => {
      const el = capsulasRef.current[idx];
      if (!el) return;
      const bRect = el.getBoundingClientRect();
      const x2 = bRect.left - cRect.left + bRect.width / 2;
      const y2 = bRect.top - cRect.top + bRect.height / 2;
      nuevas.push({
        id: item.id,
        x1,
        y1,
        x2,
        y2,
        activo: seccionActiva === item.id,
      });
    });
    setLineas(nuevas);
  }, [seccionActiva]);

  useEffect(() => {
    const timer = setTimeout(calcularConexiones, 50);
    window.addEventListener("resize", calcularConexiones);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calcularConexiones);
    };
  }, [abierto, seccionActiva, calcularConexiones]);

  return (
    <div
      ref={contenedorRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-none"
      onMouseEnter={() => setAbierto(true)}
      onMouseLeave={() => setAbierto(false)}
    >
      {/* Órbitas y rayos radiales detrás de las cápsulas */}
      <svg
        className={`pointer-events-none fixed inset-0 w-screen h-screen overflow-visible transition-opacity duration-300 ${
          abierto ? "opacity-100" : "opacity-0"
        }`}
      >
        {centroDial.x > 0 && contenedorRef.current && (
          <g
            transform={`translate(${contenedorRef.current.getBoundingClientRect().left}, ${
              contenedorRef.current.getBoundingClientRect().top
            })`}
          >
            <circle
              cx={centroDial.x}
              cy={centroDial.y}
              r="180"
              fill="none"
              stroke="#D8B46C"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <circle
              cx={centroDial.x}
              cy={centroDial.y}
              r="245"
              fill="none"
              stroke="#1ED796"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="5 8"
            />
            <circle
              cx={centroDial.x}
              cy={centroDial.y}
              r="310"
              fill="none"
              stroke="#818CF8"
              strokeOpacity="0.22"
              strokeWidth="1"
            />

            {lineas.map((l) => (
              <line
                key={l.id}
                x1={l.x1}
                y1={l.y1}
                x2={l.x2}
                y2={l.y2}
                stroke={l.activo ? "#1ED796" : "#818CF8"}
                strokeOpacity={l.activo ? "0.55" : "0.28"}
                strokeWidth={l.activo ? "1.6" : "1.1"}
              />
            ))}
          </g>
        )}
      </svg>

      {/* Contenedor desplazado a la izquierda del dial, alineado por la izquierda como en la Imagen 1 */}
      <div
        className={`relative z-10 mr-14 sm:mr-24 -mb-6 sm:-mb-8 flex flex-col items-start gap-2.5 transition-all duration-300 ${
          abierto
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
      >
        {SITE_CONFIG.menuNavegacion.map((item, idx) => {
          const activo = seccionActiva === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                capsulasRef.current[idx] = el;
              }}
              onClick={() => {
                onSelectSeccion(item.id);
                setAbierto(false);
              }}
              style={{ transitionDelay: abierto ? `${idx * 35}ms` : "0ms" }}
              className={`group flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-xl transition-all duration-300 cursor-pointer ${
                ARCO_IZQUIERDO[idx] || ""
              } ${
                activo
                  ? "bg-[#090D1C]/95 border-2 border-[#1ED796] text-[#1ED796] font-extrabold shadow-[0_0_25px_rgba(30,215,150,0.5)] scale-105"
                  : "bg-[#0B0F1F]/95 hover:bg-[#131936] border border-[#D8B46C]/75 hover:border-[#1ED796] text-white font-bold shadow-[0_8px_24px_rgba(0,0,0,0.75)] hover:translate-x-1"
              }`}
            >
              <img
                src={ICONOS_SECCION[item.id]}
                alt={item.label}
                className="w-5 h-5 object-contain brightness-125 drop-shadow-[0_0_6px_rgba(30,215,150,0.55)] group-hover:scale-110 transition-transform"
              />
              <span className="text-xs sm:text-sm tracking-wide whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Botón Orbital original con dial-orbital-greca.png y todas sus animaciones */}
      <button
        ref={botonDialRef}
        onClick={() => setAbierto((prev) => !prev)}
        title="Abrir menú orbital KAANVA"
        className="pointer-events-auto relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#090D1C] border-2 border-[#D8B46C] shadow-[0_0_35px_rgba(30,215,150,0.55)] flex items-center justify-center cursor-pointer hover:scale-105 transition"
      >
        <span
          className="absolute inset-1 rounded-full border border-dashed border-[#1ED796]/80 animate-spin"
          style={{ animationDuration: "14s" }}
        />
        <span
          className="absolute inset-2.5 rounded-full border border-[#818CF8]/50 animate-ping"
          style={{ animationDuration: "3.2s" }}
        />
        <img
          src="/brand/dial-orbital-greca.png"
          alt="Dial Orbital KAANVA"
          className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain mix-blend-lighten drop-shadow-[0_0_8px_rgba(30,215,150,0.7)]"
        />
      </button>
    </div>
  );
}
