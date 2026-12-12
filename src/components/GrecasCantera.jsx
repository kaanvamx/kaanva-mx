import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function GrecaFrieze({ className = "" }) {
  return (
    <div
      className={`w-full overflow-hidden py-2.5 select-none relative bg-transparent ${className}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 26, ease: "linear" }}
        className="flex w-[200%] opacity-75"
      >
        {[0, 1].map((loop) => (
          <svg
            key={loop}
            viewBox="0 0 1200 32"
            className="w-1/2 h-5 shrink-0 text-[#71877B]"
            fill="none"
          >
            {Array.from({ length: 15 }).map((_, i) => {
              const x = i * 80;
              return (
                <g key={i} transform={`translate(${x}, 2)`}>
                  <path
                    d="M4 26 V8 H28 V20 H14 V14 H20 M36 26 H68 V6 H44 V16 H58 V11 M74 6 V26"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="square"
                  />
                  <rect x="63" y="20" width="4.5" height="4.5" fill="#C5A36B" />
                </g>
              );
            })}
          </svg>
        ))}
      </motion.div>
    </div>
  );
}

export function CodexCorner({ className = "" }) {
  return (
    <motion.div
      className={`w-24 h-24 pointer-events-none z-0 opacity-25 transition-opacity duration-500 group-hover/section:opacity-10 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 140 140" className="w-full h-full" fill="none">
        <path
          d="M8 132 V8 H132 M22 118 V22 H118 M36 104 V36 H104 V64 H68 V50 H86 M36 78 H56 V104"
          stroke="#71877B"
          strokeWidth="1.3"
        />
        <rect x="50" y="50" width="7" height="7" fill="#C5A36B" />
      </svg>
    </motion.div>
  );
}

export function HeroCodex3D() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 140 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [22, -22]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-22, 22]), springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-[440px] aspect-square mx-auto flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
    >
      <motion.div
        animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.3, 0.55, 0.3] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
        className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#71877B]/35 via-[#C5A36B]/30 to-transparent blur-2xl pointer-events-none"
      />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center"
      >
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          style={{ transform: "translateZ(20px)" }}
          className="absolute inset-0 rounded-full border border-dashed border-[#71877B]/55"
        />

        <motion.div
          animate={{ rotateZ: -360 }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          style={{ transform: "translateZ(40px) rotateX(62deg)" }}
          className="absolute inset-3 rounded-full border-2 border-[#C5A36B]/75 shadow-[0_0_25px_rgba(197,163,107,0.3)]"
        />

        <motion.div
          animate={{ y: [-7, 7, -7], rotateZ: [0, 3, -3, 0] }}
          transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
          style={{ transform: "translateZ(65px)" }}
          className="w-44 h-44 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-br from-[#404744] via-[#4d5c55] to-[#71877B] border-2 border-[#C5A36B]/70 shadow-[0_20px_50px_rgba(64,71,68,0.45)] p-5 flex items-center justify-center relative overflow-hidden"
        >
          <motion.div
            animate={{ y: ["-120%", "220%"] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: "linear" }}
            className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-[#C5A36B]/30 to-transparent pointer-events-none"
          />

          <svg viewBox="0 0 120 120" className="w-full h-full relative z-10" fill="none">
            <motion.path
              d="M16 104 V16 H104 V104 H36 V36 H84 V84 H52 V52 H68 V68"
              stroke="#C5A36B"
              strokeWidth="2.4"
              strokeLinecap="square"
              initial={{ pathLength: 0.3 }}
              animate={{ pathLength: [0.35, 1, 0.35] }}
              transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
            />
            <motion.rect
              x="55"
              y="55"
              width="10"
              height="10"
              fill="#F4F1E9"
              animate={{ scale: [0.85, 1.3, 0.85], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        <motion.div
          animate={{ y: [5, -8, 5] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
          style={{ transform: "translateZ(90px)" }}
          className="absolute -top-2 right-2 px-3.5 py-1.5 rounded-full bg-[#F4F1E9] border border-[#C5A36B] shadow-lg text-[11px] font-semibold text-[#404744] flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
          <span>Estrategia Integral</span>
        </motion.div>

        <motion.div
          animate={{ y: [-6, 7, -6] }}
          transition={{ repeat: Infinity, duration: 4.1, ease: "easeInOut" }}
          style={{ transform: "translateZ(85px)" }}
          className="absolute -bottom-2 left-2 px-3.5 py-1.5 rounded-full bg-[#71877B] border border-[#C5A36B]/60 shadow-lg text-[11px] font-semibold text-[#F4F1E9] flex items-center gap-1.5"
        >
          <span className="text-[#C5A36B]">◆</span>
          <span>Identidad + Automatización</span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* Figuras 3D de Piedra Cantera Tallada para los 5 Servicios de Portada */
export function CanteraStoneSculpture({ index = 0 }) {
  const shapes = [
    // Monolito escalonado
    "polygon(20% 85%, 20% 45%, 35% 45%, 35% 20%, 65% 20%, 65% 45%, 80% 45%, 80% 85%)",
    // Prisma de cantera
    "polygon(50% 12%, 86% 35%, 86% 75%, 50% 92%, 14% 75%, 14% 35%)",
    // Arco arquitectónico
    "polygon(18% 88%, 18% 25%, 50% 12%, 82% 25%, 82% 88%, 62% 88%, 62% 48%, 38% 48%, 38% 88%)",
    // Estela mixteca
    "polygon(28% 14%, 72% 14%, 82% 50%, 72% 88%, 28% 88%, 18% 50%)",
    // Pirámide truncada
    "polygon(32% 18%, 68% 18%, 88% 85%, 12% 85%)",
  ];

  return (
    <div className="relative w-16 h-16 mx-auto" style={{ perspective: "700px" }}>
      <motion.div
        animate={{
          rotateY: [-22, 22, -22],
          rotateX: [12, -12, 12],
          y: [-4, 4, -4],
        }}
        transition={{ repeat: Infinity, duration: 4.5 + index * 0.3, ease: "easeInOut" }}
        style={{
          transformStyle: "preserve-3d",
          clipPath: shapes[index % shapes.length],
        }}
        className="w-full h-full bg-gradient-to-br from-[#94a69c] via-[#71877B] to-[#404744] shadow-xl flex items-center justify-center relative"
      >
        <div className="w-4 h-4 rotate-45 border border-[#C5A36B] bg-[#C5A36B]/30" />
      </motion.div>
    </div>
  );
}

/* Escultura de Piedra Cantera Sentada que se pone de pie al darle clic */
export function SittingCanteraSculpture({ isStanding, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      style={{ perspective: 1000 }}
      className="group relative mx-auto flex flex-col items-center cursor-pointer focus:outline-none select-none"
    >
      <motion.div
        animate={{ rotateY: isStanding ? [0, 8, -8, 0] : [-4, 4, -4], y: isStanding ? -6 : [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="relative w-48 h-56 flex items-center justify-center"
      >
        <svg viewBox="0 0 180 220" className="w-full h-full drop-shadow-[0_18px_28px_rgba(64,71,68,0.35)]">
          <defs>
            <linearGradient id="piedraGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9aa9a0" />
              <stop offset="50%" stopColor="#71877B" />
              <stop offset="100%" stopColor="#404744" />
            </linearGradient>
          </defs>
          <rect x="35" y="185" width="110" height="22" rx="4" fill="#404744" stroke="#C5A36B" strokeWidth="1.5" />
          <motion.g animate={{ y: isStanding ? 0 : 28 }} transition={{ type: "spring", stiffness: 130, damping: 16 }}>
            <motion.rect x="64" y="122" width="20" rx="5" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.2" animate={{ height: isStanding ? 63 : 34 }} />
            <motion.rect x="96" y="122" width="20" rx="5" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.2" animate={{ height: isStanding ? 63 : 34 }} />
            <rect x="56" y="64" width="68" height="62" rx="10" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.5" />
            <rect x="82" y="84" width="16" height="16" transform="rotate(45 90 92)" fill="#C5A36B" />
            <rect x="38" y="68" width="14" height="48" rx="6" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.2" />
            <rect x="128" y="68" width="14" height="48" rx="6" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.2" />
            <rect x="68" y="22" width="44" height="38" rx="8" fill="url(#piedraGrad)" stroke="#C5A36B" strokeWidth="1.5" />
            <circle cx="82" cy="40" r="3" fill="#C5A36B" />
            <circle cx="98" cy="40" r="3" fill="#C5A36B" />
          </motion.g>
        </svg>
      </motion.div>
      <span className="mt-2 px-4 py-1.5 rounded-full bg-[#404744] text-[#C5A36B] border border-[#C5A36B]/50 text-xs font-semibold tracking-wider uppercase shadow-md">
        {isStanding ? "Cerrar libro de identidad" : "Toca o pasa el cursor para abrir"}
      </span>
    </motion.button>
  );
}
export function HandsComputer3D({ activeStage = 0, isGlowing = false, onInteract }) {
  return (
    <div
      onMouseEnter={onInteract}
      onClick={onInteract}
      style={{ perspective: 1200 }}
      className="relative w-full max-w-xl mx-auto h-72 flex items-center justify-center cursor-pointer select-none group"
    >
      {/* Aura holográfica alrededor de la terminal */}
      <motion.div
        animate={{
          scale: isGlowing ? [1, 1.2, 1] : [0.92, 1.04, 0.92],
          opacity: isGlowing ? [0.45, 0.75, 0.45] : [0.2, 0.35, 0.2],
        }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
        className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#71877B]/40 via-[#C5A36B]/40 to-transparent blur-2xl pointer-events-none"
      />

      <motion.div
        animate={{
          rotateY: [-7, 7, -7],
          rotateX: [4, -4, 4],
          y: [-4, 4, -4],
        }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-80 sm:w-96 flex flex-col items-center"
      >
        {/* Marco exterior tallado en Piedra Cantera */}
        <div
          style={{ transform: "translateZ(40px)" }}
          className="w-full h-48 rounded-3xl cantera-stone-block p-3 border-2 border-[#C5A36B] shadow-[0_22px_50px_rgba(64,71,68,0.35)] relative"
        >
          {/* Glifos de cantera en las esquinas del monitor */}
          <span className="absolute top-1.5 left-2.5 text-[10px] text-[#71877B] font-bold">❖</span>
          <span className="absolute top-1.5 right-2.5 text-[10px] text-[#71877B] font-bold">❖</span>

          {/* Pantalla Futurista Brillante */}
          <motion.div
            animate={{
              boxShadow: isGlowing
                ? "0 0 35px rgba(197, 163, 107, 0.75), inset 0 0 25px rgba(197, 163, 107, 0.35)"
                : "0 0 15px rgba(113, 135, 123, 0.35)",
            }}
            className="w-full h-full rounded-2xl bg-gradient-to-br from-[#262b29] via-[#343b38] to-[#1e2220] border border-[#C5A36B]/80 p-4 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Destello diagonal al pasar cursor o clic */}
            <motion.div
              animate={{ x: ["-130%", "230%"] }}
              transition={{ repeat: Infinity, duration: isGlowing ? 2.2 : 4.5, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A36B]/30 to-transparent -skew-x-12 pointer-events-none"
            />

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C5A36B] animate-ping" />
                <span className="text-[10px] font-bold tracking-widest text-[#C5A36B] uppercase">
                  TERMINAL KAANVA • ETAPA 0{activeStage + 1}
                </span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#71877B]/40 text-[#F4F1E9] font-semibold">
                {isGlowing ? "VENTANAS ACTIVAS" : "PASA EL CURSOR"}
              </span>
            </div>

            {/* Núcleo holográfico central */}
            <div className="my-auto flex items-center justify-center gap-4 relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                className="w-12 h-12 rounded-xl border border-dashed border-[#C5A36B] flex items-center justify-center"
              >
                <div className="w-5 h-5 rotate-45 bg-[#C5A36B]/80 shadow-[0_0_12px_#C5A36B]" />
              </motion.div>
              <div className="space-y-2 flex-1">
                <motion.div
                  animate={{ width: ["45%", "95%", "70%"] }}
                  transition={{ repeat: Infinity, duration: 2.4 }}
                  className="h-1.5 rounded-full bg-[#C5A36B]"
                />
                <motion.div
                  animate={{ width: ["80%", "45%", "90%"] }}
                  transition={{ repeat: Infinity, duration: 2.8 }}
                  className="h-1.5 rounded-full bg-[#71877B]"
                />
                <motion.div
                  animate={{ width: ["60%", "85%", "50%"] }}
                  transition={{ repeat: Infinity, duration: 2.1 }}
                  className="h-1.5 rounded-full bg-[#F4F1E9]/60"
                />
              </div>
            </div>

            <div className="text-center text-[10px] tracking-widest uppercase text-[#C5A36B]/90 relative z-10">
              {isGlowing ? "Explora las etapas flotantes abajo" : "Toca la pantalla para desplegar"}
            </div>
          </motion.div>
        </div>

        {/* Pedestal monolítico de Piedra Cantera */}
        <div
          style={{ transform: "translateZ(25px)" }}
          className="w-24 h-6 cantera-stone-green border-x-2 border-[#C5A36B]/60"
        />
        <div
          style={{ transform: "translateZ(30px) rotateX(45deg)" }}
          className="w-56 h-7 rounded-xl cantera-stone-block border-2 border-[#C5A36B]/70 shadow-lg"
        />
      </motion.div>
    </div>
  );
}
export function Service3DGraphic({ id }) {
  const num = parseInt(String(id || "1"), 10) - 1;
  return <CanteraStoneSculpture index={isNaN(num) ? 0 : num} />;
}
