import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const NODOS_RADAR = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Portafolio" },
  { id: "auditoria", label: "Auditoría" },
  { id: "planes", label: "Esquema" },
  { id: "contacto", label: "Contacto" },
];

export default function PortalHud3D() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  // Transformaciones 3D vinculadas al desplazamiento
  const rotateOuter = useTransform(smoothProgress, [0, 1], [0, 270]);
  const rotateInner = useTransform(smoothProgress, [0, 1], [360, 0]);
  const scaleOrb = useTransform(smoothProgress, [0, 0.5, 1], [0.92, 1.18, 0.95]);
  const yParallax = useTransform(smoothProgress, [0, 1], ["-6%", "8%"]);

  const [seccionActiva, setSeccionActiva] = useState("inicio");
  const [teletransportando, setTeletransportando] = useState(false);

  // Detecta automáticamente en qué sección se encuentra el usuario
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setSeccionActiva(entrada.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    NODOS_RADAR.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });

    return () => observador.disconnect();
  }, []);

  const irASeccion = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    setTeletransportando(true);
    setSeccionActiva(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });

    setTimeout(() => {
      setTeletransportando(false);
    }, 650);
  };

  // Navegación por teclado (Flecha Arriba / Flecha Abajo entre dimensiones)
  useEffect(() => {
    const manejarTeclas = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const idxActual = NODOS_RADAR.findIndex((n) => n.id === seccionActiva);
      if (e.key === "ArrowDown" && idxActual < NODOS_RADAR.length - 1) {
        e.preventDefault();
        irASeccion(NODOS_RADAR[idxActual + 1].id);
      } else if (e.key === "ArrowUp" && idxActual > 0) {
        e.preventDefault();
        irASeccion(NODOS_RADAR[idxActual - 1].id);
      }
    };
    window.addEventListener("keydown", manejarTeclas);
    return () => window.removeEventListener("keydown", manejarTeclas);
  }, [seccionActiva]);

  return (
    <>
      {/* 1. FONDO ESPACIAL 3D REACTIVO AL SCROLL (Detrás de toda la página) */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Retícula arquitectónica sutil */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #71877B 1px, transparent 1px), linear-gradient(to bottom, #71877B 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Sistema orbital geométrico que gira y hace zoom al hacer scroll */}
        <motion.div
          style={{
            rotate: rotateOuter,
            scale: scaleOrb,
            y: yParallax,
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-dashed border-[#71877B]/20 flex items-center justify-center"
        >
          <motion.div
            style={{ rotate: rotateInner }}
            className="w-[540px] h-[540px] rounded-full border border-[#C5A36B]/20 flex items-center justify-center"
          >
            <div className="w-[320px] h-[320px] rotate-45 border border-[#71877B]/15" />
          </motion.div>
        </motion.div>
      </div>

      {/* 2. DESTELLO DE PORTAL DIMENSIONAL AL TELETRANSPORTARSE */}
      {teletransportando && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: [0, 0.22, 0], scale: [0.98, 1.02, 1] }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-0 z-40 pointer-events-none bg-gradient-to-tr from-[#71877B]/30 via-[#C5A36B]/25 to-transparent backdrop-blur-[1px]"
        />
      )}

      {/* 3. BARRA SUPERIOR DE PROGRESO DIMENSIONAL */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#71877B] via-[#C5A36B] to-[#71877B] z-50 pointer-events-none"
      />

      {/* 4. RADAR HUD LATERAL FLOTANTE (Solo en pantallas medianas y grandes) */}
      <aside
        aria-label="Radar de navegación rápida"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        <div className="px-2.5 py-4 rounded-full bg-[#404744]/85 backdrop-blur-md border border-[#C5A36B]/45 shadow-xl flex flex-col items-center gap-3.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A36B] animate-ping" />

          {NODOS_RADAR.map((nodo) => {
            const activo = seccionActiva === nodo.id;
            return (
              <button
                key={nodo.id}
                onClick={() => irASeccion(nodo.id)}
                className="group relative flex items-center justify-center w-6 h-6 focus:outline-none"
                title={nodo.label}
              >
                {/* Etiqueta emergente al pasar el cursor */}
                <span
                  className={`absolute right-9 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-all pointer-events-none shadow-md ${
                    activo
                      ? "opacity-100 translate-x-0 bg-[#71877B] text-[#F4F1E9] border border-[#C5A36B]"
                      : "opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-[#404744] text-[#F4F1E9] border border-[#C5A36B]/40"
                  }`}
                >
                  {nodo.label}
                </span>

                {/* Nodo geométrico estilo códice */}
                <motion.span
                  animate={{
                    scale: activo ? 1.35 : 1,
                    rotate: activo ? 45 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className={`block w-2.5 h-2.5 rounded-xs transition-colors ${
                    activo
                      ? "bg-[#C5A36B] shadow-[0_0_10px_#C5A36B]"
                      : "bg-[#F4F1E9]/45 group-hover:bg-[#C5A36B]"
                  }`}
                />
              </button>
            );
          })}
        </div>
        </aside>
              {/* 5. DOCK FLOTANTE INFERIOR HUD (Teletransporte rápido en PC y móvil) */}
      <nav
        aria-label="Navegación rápida de dimensiones"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw] overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#404744]/90 backdrop-blur-md border border-[#C5A36B]/50 shadow-[0_12px_32px_rgba(0,0,0,0.35)]">
          {NODOS_RADAR.map((nodo) => {
            const activo = seccionActiva === nodo.id;
            return (
              <button
                key={nodo.id}
                onClick={() => irASeccion(nodo.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-all ${
                  activo
                    ? "bg-[#C5A36B] text-[#404744] shadow-sm scale-105"
                    : "text-[#F4F1E9]/80 hover:text-[#C5A36B]"
                }`}
              >
                {nodo.label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
