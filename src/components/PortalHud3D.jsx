import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Users, Layers, ShieldCheck, Cpu, MessageSquare } from "lucide-react";

const NODOS_CANTERA = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "nosotros", label: "Nosotros", icon: Users },
  { id: "servicios", label: "Servicios", icon: Layers },
  { id: "auditoria", label: "Auditoría 5 Días", icon: ShieldCheck },
  { id: "planes", label: "Planes", icon: Cpu },
  { id: "contacto", label: "Contacto", icon: MessageSquare },
];

export default function PortalHud3D({ seccionActiva, onSeleccionar }) {
  const [nodoHover, setNodoHover] = useState(null);

  return (
    <>
      {/* Fondo orbital geométrico 3D fijo */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full border border-dashed border-[#71877B]/15 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
            className="w-[500px] h-[500px] rounded-full border border-[#C5A36B]/15"
          />
        </motion.div>
      </div>

      {/* Íconos Flotantes Futuristas con Detalles de Piedra Cantera */}
      <nav
        aria-label="Explorador de secciones KAANVA"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
        style={{ perspective: 1100 }}
      >
        <div className="flex items-center gap-2 sm:gap-3 px-3.5 py-2.5 rounded-full bg-[#404744]/90 backdrop-blur-xl border border-[#C5A36B]/60 shadow-[0_18px_40px_rgba(0,0,0,0.4)] overflow-x-auto no-scrollbar">
          {NODOS_CANTERA.map((nodo, idx) => {
            const Icon = nodo.icon;
            const activo = seccionActiva === nodo.id;
            const enfocado = nodoHover === nodo.id;

            return (
              <motion.button
                key={nodo.id}
                type="button"
                onMouseEnter={() => setNodoHover(nodo.id)}
                onMouseLeave={() => setNodoHover(null)}
                onClick={() => {
                  onSeleccionar(nodo.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                animate={{
                  y: activo || enfocado ? -7 : [0, -3, 0],
                  rotateY: activo || enfocado ? 10 : [-3, 3, -3],
                }}
                transition={{
                  y: activo || enfocado
                    ? { duration: 0.25 }
                    : { repeat: Infinity, duration: 3 + idx * 0.3, ease: "easeInOut" },
                  rotateY: { repeat: Infinity, duration: 4.5, ease: "easeInOut" },
                }}
                whileTap={{ scale: 0.94 }}
                style={{ transformStyle: "preserve-3d" }}
                className={`relative flex items-center gap-2 px-3 py-2.5 rounded-2xl border-2 transition-colors cursor-pointer shrink-0 ${
                  activo || enfocado
                    ? "cantera-stone-green text-[#F4F1E9] border-[#C5A36B] shadow-[0_0_18px_rgba(197,163,107,0.5)]"
                    : "cantera-stone-block text-[#404744] border-[#C5A36B]/50 hover:border-[#C5A36B]"
                }`}
                title={nodo.label}
              >
                <span className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-[#C5A36B]" />

                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    activo || enfocado ? "text-[#C5A36B]" : "text-[#71877B]"
                  }`}
                />

                <AnimatePresence>
                  {(enfocado || activo) && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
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
