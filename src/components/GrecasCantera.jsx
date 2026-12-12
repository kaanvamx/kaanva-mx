import React, { useState } from "react";
import { motion } from "framer-motion";

export function GrecaFrieze({ className = "", variant = "light" }) {
  const isDark = variant === "dark";
  return (
    <div
      className={`w-full overflow-hidden py-3.5 select-none relative ${
        isDark ? "bg-[#404744]/5" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
        className="flex w-[200%] opacity-75"
      >
        {[0, 1].map((loop) => (
          <svg
            key={loop}
            viewBox="0 0 1200 44"
            className="w-1/2 h-8 shrink-0 text-[#71877B]"
            fill="none"
          >
            {Array.from({ length: 15 }).map((_, i) => {
              const x = i * 80;
              return (
                <g key={i} transform={`translate(${x}, 2)`}>
                  <path
                    d="M4 36 V12 H28 V28 H14 V20 H20 M36 36 H68 V8 H44 V22 H58 V16 M74 8 V36"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                  />
                  <motion.rect
                    x="63"
                    y="27"
                    width="7"
                    height="7"
                    fill="#C5A36B"
                    animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.6,
                      delay: (i % 5) * 0.25,
                      ease: "easeInOut",
                    }}
                  />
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
      style={{ perspective: 800 }}
      className={`w-32 h-32 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{
          opacity: [0.4, 0.75, 0.4],
          rotateZ: [0, 3, -3, 0],
          rotateY: [-10, 10, -10],
          scale: [0.98, 1.04, 0.98],
        }}
        transition={{
          repeat: Infinity,
          duration: 7,
          ease: "easeInOut",
        }}
        viewBox="0 0 140 140"
        className="w-full h-full"
        fill="none"
      >
        <motion.path
          d="M8 132 V8 H132 M22 118 V22 H118 M36 104 V36 H104 V64 H68 V50 H86 M36 78 H56 V104"
          stroke="#71877B"
          strokeWidth="2.5"
          initial={{ pathLength: 0.2 }}
          animate={{ pathLength: [0.65, 1, 0.65] }}
          transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
        />
        <motion.rect
          x="50"
          y="50"
          width="10"
          height="10"
          fill="#C5A36B"
          animate={{ rotate: 180, scale: [0.9, 1.2, 0.9] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        />
        <circle cx="104" cy="104" r="4" fill="#C5A36B" />
      </motion.svg>
    </motion.div>
  );
}

export function HeroCodex3D() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: -ny * 18, y: nx * 18 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ perspective: 1100 }}
      className="relative w-full max-w-[430px] aspect-square mx-auto flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
    >
      {/* Aura ambiental tecnológica */}
      <motion.div
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.25, 0.45, 0.25] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#71877B]/30 via-[#C5A36B]/25 to-transparent blur-2xl pointer-events-none"
      />

      {/* Escena 3D interactiva al cursor */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center"
      >
        {/* Anillo orbital exterior */}
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          style={{ transform: "translateZ(15px)" }}
          className="absolute inset-0 rounded-full border border-dashed border-[#71877B]/45"
        />

        {/* Anillo orbital dorado inclinado */}
        <motion.div
          animate={{ rotateZ: -360 }}
          transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
          style={{ transform: "translateZ(35px) rotateX(55deg)" }}
          className="absolute inset-4 rounded-full border-2 border-[#C5A36B]/65 shadow-[0_0_25px_rgba(197,163,107,0.25)]"
        />

        {/* Núcleo geométrico de códice mixteco 3D */}
        <motion.div
          animate={{ y: [-6, 6, -6], rotateZ: [0, 4, -4, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          style={{ transform: "translateZ(60px)" }}
          className="w-44 h-44 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-br from-[#404744] via-[#4d5c55] to-[#71877B] border border-[#C5A36B]/60 shadow-2xl p-5 flex items-center justify-center relative overflow-hidden"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <motion.path
              d="M16 104 V16 H104 V104 H36 V36 H84 V84 H52 V52 H68 V68"
              stroke="#C5A36B"
              strokeWidth="3.2"
              strokeLinecap="square"
              initial={{ pathLength: 0.3 }}
              animate={{ pathLength: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            />
            <motion.rect
              x="55"
              y="55"
              width="10"
              height="10"
              fill="#F4F1E9"
              animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* Nodos satelitales flotantes */}
        <motion.div
          animate={{ y: [5, -7, 5] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
          style={{ transform: "translateZ(80px)" }}
          className="absolute -top-2 right-4 px-3 py-1.5 rounded-full bg-[#F4F1E9] border border-[#C5A36B] shadow-md text-[11px] font-semibold text-[#404744] flex items-center gap-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-[#C5A36B] animate-ping" />
          <span>Estrategia 360°</span>
        </motion.div>

        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
          style={{ transform: "translateZ(75px)" }}
          className="absolute -bottom-2 left-2 px-3 py-1.5 rounded-full bg-[#71877B] border border-[#F4F1E9]/40 shadow-md text-[11px] font-semibold text-[#F4F1E9]"
        >
          Identidad + Automatización
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Service3DGraphic({ id }) {
  const variants = {
    "01": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateY: [-18, 18, -18], rotateX: [12, -12, 12] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#71877B] to-[#404744] shadow-lg flex items-center justify-center border border-[#C5A36B]/40"
        >
          <div className="w-8 h-8 rounded-full border-2 border-[#C5A36B] flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#F4F1E9] animate-ping" />
          </div>
        </motion.div>
      </div>
    ),
    "02": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateY: [20, -20, 20], y: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#404744] to-[#71877B] shadow-lg p-2.5 flex flex-col justify-between border border-[#C5A36B]/40"
        >
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A36B]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1E9]/60" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-5 rounded bg-[#F4F1E9]/20" />
            <div className="h-5 rounded bg-[#C5A36B]/80" />
          </div>
        </motion.div>
      </div>
    ),
    "03": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateZ: [-5, 5, -5], rotateY: [-18, 18, -18] }}
          transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#71877B] via-[#5a6f63] to-[#404744] shadow-lg p-3 flex flex-col justify-center gap-1.5 border border-[#C5A36B]/40"
        >
          <div className="w-10 h-2 rounded-full bg-[#C5A36B]" />
          <div className="w-7 h-2 rounded-full bg-[#F4F1E9]/85" />
          <div className="w-4 h-2 rounded-full bg-[#F4F1E9]/50" />
        </motion.div>
      </div>
    ),
    "04": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateY: [0, 180, 360] }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#C5A36B] to-[#8e7142] shadow-lg flex items-center justify-center"
        >
          <div className="w-7 h-7 rotate-45 border-2 border-[#404744] bg-[#F4F1E9]/90" />
        </motion.div>
      </div>
    ),
    "05": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateX: [-14, 14, -14], rotateY: [14, -14, 14] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#404744] to-[#71877B] shadow-lg p-3 flex items-end justify-between gap-1 border border-[#C5A36B]/40"
        >
          <div className="w-2 h-4 rounded-t bg-[#F4F1E9]/50" />
          <div className="w-2 h-6 rounded-t bg-[#F4F1E9]/80" />
          <div className="w-2 h-9 rounded-t bg-[#C5A36B]" />
        </motion.div>
      </div>
    ),
  };

  return variants[id] || variants["01"];
}
