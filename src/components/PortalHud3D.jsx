import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const SECCIONES = [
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
    stiffness: 100,
    damping: 22,
    restDelta: 0.001,
  });

  // Movimiento orbital 3D suave al deslizar
  const rotateOuter = useTransform(smoothProgress, [0, 1], [0, 240]);
  const rotateInner = useTransform(smoothProgress, [0, 1], [360, 0]);
  const scaleOrb = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.15, 0.95]);

  const [activa, setActiva] = useState("inicio");

  // Asegura que el cuerpo del documento tenga flujo natural sin bloqueos
  useEffect(() => {
    document.body.style.overflow = "";
    SECCIONES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.position = "";
        el.style.top = "";
        el.style.left = "";
        el.style.right = "";
        el.style.bottom = "";
        el.style.overflowY = "";
        el.style.transform = "";
        el.style.opacity = "";
        el.style.filter = "";
        el.style.pointerEvents = "";
        el.style.zIndex = "";
      }
    });
  }, []);

  // Detecta qué sección está visible
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setActiva(entrada.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );

    SECCIONES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });

    return () => observador.disconnect();
  }, []);

  const irA = (id) => {
    const el = document.getElementById(id);
    if (el) {
      setActiva(id);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Fondo geométrico 3D sutil detrás del contenido */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <motion.div
          style={{ rotate: rotateOuter, scale: scaleOrb }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full border border-dashed border-[#71877B]/15 flex items-center justify-center"
        >
          <motion.div
            style={{ rotate: rotateInner }}
            className="w-[500px] h-[500px] rounded-full border border-[#C5A36B]/15"
          />
        </motion.div>
      </div>

      {/* Barra superior de progreso */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#71877B] via-[#C5A36B] to-[#71877B] z-50 pointer-events-none"
      />

      {/* Radar lateral limpio solo en pantallas de escritorio */}
      <aside
        aria-label="Navegación rápida"
        className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 px-2 py-3.5 rounded-full bg-[#404744]/85 backdrop-blur-md border border-[#C5A36B]/40 shadow-lg"
      >
        {SECCIONES.map((sec) => {
          const isCurrent = activa === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => irA(sec.id)}
              className="group relative flex items-center justify-center w-5 h-5"
              title={sec.label}
            >
              <span
                className={`absolute right-8 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap transition-all pointer-events-none ${
                  isCurrent
                    ? "opacity-100 bg-[#71877B] text-[#F4F1E9] border border-[#C5A36B]"
                    : "opacity-0 group-hover:opacity-100 bg-[#404744] text-[#F4F1E9]"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block w-2 h-2 rounded-full transition-transform ${
                  isCurrent
                    ? "bg-[#C5A36B] scale-150 shadow-[0_0_8px_#C5A36B]"
                    : "bg-[#F4F1E9]/45 group-hover:bg-[#C5A36B]"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
