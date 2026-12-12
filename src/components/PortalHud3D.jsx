import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Compass, Navigation } from "lucide-react";

const CONSTELACION = [
  { id: "inicio", label: "Inicio", coords: "X:00 • Y:00" },
  { id: "nosotros", label: "Nosotros", coords: "X:14 • Y:-08" },
  { id: "servicios", label: "Portafolio", coords: "X:-18 • Y:12" },
  { id: "auditoria", label: "Auditoría", coords: "X:22 • Y:19" },
  { id: "planes", label: "Esquema", coords: "X:-11 • Y:28" },
  { id: "contacto", label: "Contacto", coords: "X:00 • Y:36" },
];

export default function PortalHud3D() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  // Parallax espacial profundo conectado al avance
  const starfieldRotate = useTransform(smoothProgress, [0, 1], [0, 180]);
  const starfieldScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.25, 1.05]);
  const gridX = useTransform(smoothProgress, [0, 1], ["0%", "-8%"]);
  const gridY = useTransform(smoothProgress, [0, 1], ["0%", "-12%"]);

  const [nodoActivo, setNodoActivo] = useState(CONSTELACION[0]);
  const [enVuelo, setEnVuelo] = useState(false);

  // Detecta qué estrella/sección está en pantalla
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            const encontrado = CONSTELACION.find((n) => n.id === entrada.target.id);
            if (encontrado) setNodoActivo(encontrado);
          }
        });
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: 0.05 }
    );

    CONSTELACION.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });

    return () => observador.disconnect();
  }, []);

  // Ejecuta el vuelo de cámara 3D (Zoom Out -> Traslación -> Zoom In)
  const volarHacia = (id) => {
    const targetEl = document.getElementById(id);
    const universoEl = document.getElementById("kaanva-universo-3d");
    const destino = CONSTELACION.find((n) => n.id === id);

    if (!targetEl || !destino) return;

    setEnVuelo(true);
    setNodoActivo(destino);

    if (universoEl) {
      universoEl.style.transition = "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease";
      universoEl.style.transform = "scale(0.86) perspective(1200px) rotateX(4deg)";
      universoEl.style.filter = "blur(2px)";
    }

    setTimeout(() => {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 160);

    setTimeout(() => {
      if (universoEl) {
        universoEl.style.transform = "scale(1) perspective(1200px) rotateX(0deg)";
        universoEl.style.filter = "blur(0px)";
      }
      setEnVuelo(false);
    }, 680);
  };

  // Intercepta clics en cualquier enlace #seccion del menú o botones para activar el vuelo 3D
  useEffect(() => {
    const interceptarAnclas = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href")?.replace("#", "");
      if (CONSTELACION.some((n) => n.id === hash)) {
        e.preventDefault();
        volarHacia(hash);
      }
    };
    document.addEventListener("click", interceptarAnclas);
    return () => document.removeEventListener("click", interceptarAnclas);
  }, []);

  // Navegación espacial con flechas del teclado (Arriba/Abajo/Izquierda/Derecha)
  useEffect(() => {
    const manejarTeclas = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const idx = CONSTELACION.findIndex((n) => n.id === nodoActivo.id);
      if ((e.key === "ArrowDown" || e.key === "ArrowRight") && idx < CONSTELACION.length - 1) {
        e.preventDefault();
        volarHacia(CONSTELACION[idx + 1].id);
      } else if ((e.key === "ArrowUp" || e.key === "ArrowLeft") && idx > 0) {
        e.preventDefault();
        volarHacia(CONSTELACION[idx - 1].id);
      }
    };
    window.addEventListener("keydown", manejarTeclas);
    return () => window.removeEventListener("keydown", manejarTeclas);
  }, [nodoActivo]);

  return (
    <>
      {/* 1. CONSTELACIÓN DE FONDO 3D CON LÍNEAS DE CONEXIÓN */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <motion.div
          style={{ x: gridX, y: gridY }}
          className="absolute -inset-12 opacity-[0.055]"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "radial-gradient(#C5A36B 1.5px, transparent 1.5px), linear-gradient(to right, #71877B 1px, transparent 1px), linear-gradient(to bottom, #71877B 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </motion.div>

        {/* Órbitas de constelación conectadas */}
        <motion.svg
          style={{ rotate: starfieldRotate, scale: starfieldScale }}
          viewBox="0 0 800 800"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] opacity-25"
          fill="none"
        >
          <circle cx="400" cy="400" r="340" stroke="#71877B" strokeDasharray="6 8" strokeWidth="1.2" />
          <circle cx="400" cy="400" r="220" stroke="#C5A36B" strokeDasharray="3 6" strokeWidth="1.2" />
          <polygon points="400,60 695,230 695,570 400,740 105,570 105,230" stroke="#C5A36B" strokeWidth="0.9" />
          <line x1="400" y1="60" x2="400" y2="740" stroke="#71877B" strokeWidth="0.7" />
          <line x1="105" y1="230" x2="695" y2="570" stroke="#71877B" strokeWidth="0.7" />
          <line x1="695" y1="230" x2="105" y2="570" stroke="#71877B" strokeWidth="0.7" />
        </motion.svg>
      </div>

      {/* 2. TELEMETRÍA DE VUELO (Indicador superior de salto espacial) */}
      <AnimatePresence>
        {enVuelo && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-2 rounded-full bg-[#404744]/95 border border-[#C5A36B] text-[#F4F1E9] shadow-2xl flex items-center gap-2.5 pointer-events-none"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C5A36B] animate-spin" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C5A36B]">
              Saltando a: {nodoActivo.label}
            </span>
            <span className="text-[10px] text-[#F4F1E9]/60 font-mono">{nodoActivo.coords}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. MAPA ESTELAR INTERACTIVO (HUD Inferior tipo Constelación conectada) */}
      <nav
        aria-label="Mapa de constelación KAANVA"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
      >
        <div className="relative flex items-center gap-2 sm:gap-4 px-4 py-2.5 rounded-full bg-[#404744]/92 backdrop-blur-xl border border-[#C5A36B]/55 shadow-[0_16px_40px_rgba(0,0,0,0.4)] overflow-x-auto no-scrollbar">
          <Compass className="w-4 h-4 text-[#C5A36B] shrink-0 hidden sm:block animate-pulse" />

          {CONSTELACION.map((estrella, index) => {
            const activo = nodoActivo.id === estrella.id;
            return (
              <React.Fragment key={estrella.id}>
                <button
                  onClick={() => volarHacia(estrella.id)}
                  className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-all ${
                    activo
                      ? "bg-[#C5A36B] text-[#404744] shadow-[0_0_16px_rgba(197,163,107,0.6)] scale-105"
                      : "text-[#F4F1E9]/80 hover:text-[#C5A36B]"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-transform ${
                      activo ? "bg-[#404744] scale-125" : "bg-[#C5A36B]/60 group-hover:scale-125"
                    }`}
                  />
                  <span>{estrella.label}</span>
                </button>

                {/* Línea de constelación entre nodos */}
                {index < CONSTELACION.length - 1 && (
                  <span className="hidden md:block w-4 h-[1px] bg-gradient-to-r from-[#C5A36B]/60 to-[#71877B]/60 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </nav>
    </>
  );
}
