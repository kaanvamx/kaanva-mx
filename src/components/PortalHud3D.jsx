import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Users, Layers, ShieldCheck, Cpu, MessageSquare } from "lucide-react";

const NODOS_CANTERA = [
  { id: "nosotros", label: "Nosotros", icon: Users },
  { id: "servicios", label: "Portafolio", icon: Layers },
  { id: "auditoria", label: "Auditoría", icon: ShieldCheck },
  { id: "planes", label: "Esquema", icon: Cpu },
  { id: "contacto", label: "Contacto", icon: MessageSquare },
];

export default function PortalHud3D() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
    restDelta: 0.001,
  });

  const rotateOuter = useTransform(smoothProgress, [0, 1], [0, 240]);
  const rotateInner = useTransform(smoothProgress, [0, 1], [360, 0]);
  const scaleOrb = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.15, 0.95]);

  const [desbloqueadas, setDesbloqueadas] = useState([]);
  const [nodoHover, setNodoHover] = useState(null);

  // Mantiene ocultas las secciones hasta que el usuario haga clic en su ícono o título
  useEffect(() => {
    document.body.style.overflow = "";
    NODOS_CANTERA.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (desbloqueadas.includes(id)) {
        el.style.display = "";
        el.style.opacity = "1";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      } else {
        el.style.display = "none";
      }
    });
  }, [desbloqueadas]);

  const revelarSeccion = (id) => {
    if (!NODOS_CANTERA.some((n) => n.id === id)) return;
    setDesbloqueadas((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  // También desbloquea al hacer clic en el Menú superior o en las tarjetas de portada
  useEffect(() => {
    const manejarClicGlobal = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        const hash = link.getAttribute("href")?.replace("#", "");
        if (NODOS_CANTERA.some((n) => n.id === hash)) {
          e.preventDefault();
          revelarSeccion(hash);
        }
      }
      const botonServicio = e.target.closest("button");
      if (botonServicio && botonServicio.closest("#inicio")) {
        revelarSeccion("servicios");
      }
    };

    document.addEventListener("click", manejarClicGlobal);
    return () => document.removeEventListener("click", manejarClicGlobal);
  }, []);

  return (
    <>
      {/* Fondo orbital geométrico 3D */}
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

      {/* Íconos Flotantes Futuristas con Detalles de Piedra Cantera */}
      <nav
        aria-label="Explorador de secciones de piedra cantera"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
        style={{ perspective: 1100 }}
      >
        <div className="flex items-center gap-2.5 sm:gap-3.5 px-4 py-2.5 rounded-full bg-[#404744]/85 backdrop-blur-xl border border-[#C5A36B]/55 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
          {NODOS_CANTERA.map((nodo, idx) => {
            const Icon = nodo.icon;
            const activo = desbloqueadas.includes(nodo.id);
            const enfocado = nodoHover === nodo.id;

            return (
              <motion.button
                key={nodo.id}
                type="button"
                onMouseEnter={() => setNodoHover(nodo.id)}
                onMouseLeave={() => setNodoHover(null)}
                onClick={() => {
                  setNodoHover(nodo.id);
                  revelarSeccion(nodo.id);
                }}
                animate={{
                  y: enfocado ? -8 : [0, -4, 0],
                  rotateY: enfocado ? 12 : [-4, 4, -4],
                }}
                transition={{
                  y: enfocado
                    ? { duration: 0.25 }
                    : { repeat: Infinity, duration: 3 + idx * 0.35, ease: "easeInOut" },
                  rotateY: { repeat: Infinity, duration: 4.5, ease: "easeInOut" },
                }}
                whileTap={{ scale: 0.94 }}
                style={{ transformStyle: "preserve-3d" }}
                className={`relative flex items-center gap-2 px-3 py-2.5 rounded-2xl border-2 transition-colors cursor-pointer ${
                  activo || enfocado
                    ? "cantera-stone-green text-[#F4F1E9] border-[#C5A36B] shadow-[0_0_18px_rgba(197,163,107,0.45)]"
                    : "cantera-stone-block text-[#404744] border-[#C5A36B]/50 hover:border-[#C5A36B]"
                }`}
                title={nodo.label}
              >
                {/* Detalle glifo de cantera en esquina */}
                <span className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-[#C5A36B]" />

                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    activo || enfocado ? "text-[#C5A36B]" : "text-[#71877B]"
                  }`}
                />

                {/* Título que aparece al pasar el cursor o tocar */}
                <AnimatePresence>
                  {(enfocado || activo) && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#F4F1E9] pr-1"
                    >
                      {nodo.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
