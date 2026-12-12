import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Layers, ChevronUp, ChevronDown } from "lucide-react";

const PANELES = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Portafolio" },
  { id: "auditoria", label: "Auditoría" },
  { id: "planes", label: "Esquema" },
  { id: "contacto", label: "Contacto" },
];

export default function PortalHud3D() {
  const [indiceActivo, setIndiceActivo] = useState(0);
  const bloqueadoRef = useRef(false);
  const touchStartYRef = useRef(0);

  // Aplica la transformación física de Baraja 3D a las secciones reales del DOM
  const actualizarBarajaDOM = (nuevoIdx) => {
    PANELES.forEach((panel, i) => {
      const el = document.getElementById(panel.id);
      if (!el) return;

      const distancia = i - nuevoIdx;

      el.style.position = "fixed";
      el.style.top = "80px";
      el.style.left = "0";
      el.style.right = "0";
      el.style.bottom = "0";
      el.style.overflowY = "auto";
      el.style.paddingBottom = "96px";
      el.style.transformOrigin = "center top";
      el.style.transition =
        "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.55s ease";

      if (distancia === 0) {
        // Panel activo al frente
        el.style.zIndex = "20";
        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
        el.style.filter = "blur(0px)";
        el.style.transform = "perspective(1400px) translateY(0px) translateZ(0px) rotateX(0deg) scale(1)";
      } else if (distancia < 0) {
        // Paneles ya vistos (se inclinan hacia atrás y suben)
        el.style.zIndex = String(10 + distancia);
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.style.filter = "blur(6px)";
        el.style.transform =
          "perspective(1400px) translateY(-14%) translateZ(-180px) rotateX(14deg) scale(0.88)";
      } else {
        // Paneles siguientes en la baraja (esperando abajo en profundidad)
        const offset = Math.min(distancia, 3);
        el.style.zIndex = String(15 - offset);
        el.style.opacity = distancia === 1 ? "0.25" : "0";
        el.style.pointerEvents = "none";
        el.style.filter = "blur(4px)";
        el.style.transform = `perspective(1400px) translateY(${88 + offset * 4}%) translateZ(-${
          offset * 60
        }px) rotateX(-8deg) scale(${1 - offset * 0.04})`;
      }
    });
  };

  const cambiarPanel = (nuevoIdx) => {
    if (nuevoIdx < 0 || nuevoIdx >= PANELES.length || bloqueadoRef.current) return;
    bloqueadoRef.current = true;
    setIndiceActivo(nuevoIdx);
    actualizarBarajaDOM(nuevoIdx);

    // Resetea el scroll interno del nuevo panel al inicio
    const panelEl = document.getElementById(PANELES[nuevoIdx].id);
    if (panelEl) panelEl.scrollTop = 0;

    setTimeout(() => {
      bloqueadoRef.current = false;
    }, 680);
  };

  // Inicializa la baraja al cargar la página
  useEffect(() => {
    document.body.style.overflow = "hidden";
    actualizarBarajaDOM(0);

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Control con rueda del mouse (solo cambia de carta si el panel interno llegó a su tope)
  useEffect(() => {
    const manejarRueda = (e) => {
      const panelActual = document.getElementById(PANELES[indiceActivo].id);
      if (!panelActual) return;

      const enTopeSuperior = panelActual.scrollTop <= 2;
      const enTopeInferior =
        panelActual.scrollTop + panelActual.clientHeight >= panelActual.scrollHeight - 4;

      if (e.deltaY > 28 && enTopeInferior) {
        cambiarPanel(indiceActivo + 1);
      } else if (e.deltaY < -28 && enTopeSuperior) {
        cambiarPanel(indiceActivo - 1);
      }
    };

    window.addEventListener("wheel", manejarRueda, { passive: true });
    return () => window.removeEventListener("wheel", manejarRueda);
  }, [indiceActivo]);

  // Control táctil para celulares (Swipe arriba / abajo)
  useEffect(() => {
    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
    };
    const onTouchEnd = (e) => {
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      const panelActual = document.getElementById(PANELES[indiceActivo].id);
      if (!panelActual) return;

      const enTopeSuperior = panelActual.scrollTop <= 4;
      const enTopeInferior =
        panelActual.scrollTop + panelActual.clientHeight >= panelActual.scrollHeight - 6;

      if (deltaY > 55 && enTopeInferior) {
        cambiarPanel(indiceActivo + 1);
      } else if (deltaY < -55 && enTopeSuperior) {
        cambiarPanel(indiceActivo - 1);
      }
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [indiceActivo]);

  // Intercepta clics en el menú superior o botones con #seccion
  useEffect(() => {
    const interceptarAnclas = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href")?.replace("#", "");
      const idx = PANELES.findIndex((p) => p.id === hash);
      if (idx !== -1) {
        e.preventDefault();
        cambiarPanel(idx);
      }
    };
    document.addEventListener("click", interceptarAnclas);
    return () => document.removeEventListener("click", interceptarAnclas);
  }, []);

  // Teclado (Flechas arriba / abajo)
  useEffect(() => {
    const manejarTeclas = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cambiarPanel(indiceActivo + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cambiarPanel(indiceActivo - 1);
      }
    };
    window.addEventListener("keydown", manejarTeclas);
    return () => window.removeEventListener("keydown", manejarTeclas);
  }, [indiceActivo]);

  return (
    <>
      {/* Fondo ambiental fijo */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#F4F1E9]" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #71877B 1px, transparent 1px), linear-gradient(to bottom, #71877B 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Control flotante de Baraja 3D en la parte inferior */}
      <nav
        aria-label="Selector de paneles 3D"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
      >
        <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-full bg-[#404744]/95 backdrop-blur-xl border border-[#C5A36B]/55 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
          <button
            onClick={() => cambiarPanel(indiceActivo - 1)}
            disabled={indiceActivo === 0}
            className="p-1.5 rounded-full text-[#C5A36B] disabled:opacity-30 hover:bg-[#71877B]/30 transition-colors"
            title="Panel anterior"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <Layers className="w-3.5 h-3.5 text-[#C5A36B] hidden sm:block shrink-0" />

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {PANELES.map((panel, idx) => {
              const activo = indiceActivo === idx;
              return (
                <button
                  key={panel.id}
                  onClick={() => cambiarPanel(idx)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-all ${
                    activo
                      ? "bg-[#C5A36B] text-[#404744] shadow-md scale-105"
                      : "text-[#F4F1E9]/80 hover:text-[#C5A36B]"
                  }`}
                >
                  {panel.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => cambiarPanel(indiceActivo + 1)}
            disabled={indiceActivo === PANELES.length - 1}
            className="p-1.5 rounded-full text-[#C5A36B] disabled:opacity-30 hover:bg-[#71877B]/30 transition-colors"
            title="Siguiente panel"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </nav>
    </>
  );
}
