import React from "react";
import { motion } from "framer-motion";

export function GrecaFrieze({ className = "" }) {
  return (
    <div className={`w-full overflow-hidden py-3 select-none ${className}`} aria-hidden="true">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
        className="flex w-[200%] opacity-45"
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
                  <rect x="64" y="28" width="6" height="6" fill="#C5A36B" />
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
    <motion.svg
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 0.35, scale: 1 }}
      transition={{ duration: 1.1 }}
      viewBox="0 0 140 140"
      className={`w-28 h-28 pointer-events-none ${className}`}
      fill="none"
    >
      <path
        d="M8 132 V8 H132 M22 118 V22 H118 M36 104 V36 H104 V64 H68 V50 H86 M36 78 H56 V104"
        stroke="#71877B"
        strokeWidth="2.5"
      />
      <rect x="52" y="52" width="8" height="8" fill="#C5A36B" />
    </motion.svg>
  );
}

export function Service3DGraphic({ id }) {
  const variants = {
    "01": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateY: [-14, 14, -14], rotateX: [10, -10, 10] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#71877B] to-[#404744] shadow-lg flex items-center justify-center border border-[#C5A36B]/50"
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
          animate={{ rotateY: [16, -16, 16], y: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#404744] to-[#71877B] shadow-lg p-2.5 flex flex-col justify-between border border-[#C5A36B]/50"
        >
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A36B]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1E9]/60" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-5 rounded bg-[#F4F1E9]/20" />
            <div className="h-5 rounded bg-[#C5A36B]/70" />
          </div>
        </motion.div>
      </div>
    ),
    "03": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateZ: [-4, 4, -4], rotateY: [-15, 15, -15] }}
          transition={{ repeat: Infinity, duration: 5.2, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#71877B] via-[#5a6f63] to-[#404744] shadow-lg flex flex-col items-center justify-center gap-1.5 border border-[#C5A36B]/50"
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
          transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
          className="w-full h-full rounded-2xl bg-gradient-to-br from-[#C5A36B] to-[#8e7142] shadow-lg flex items-center justify-center border border-[#F4F1E9]/40"
        >
          <div className="w-7 h-7 rotate-45 border-2 border-[#404744] bg-[#F4F1E9]/90" />
        </motion.div>
      </div>
    ),
    "05": (
      <div className="relative w-16 h-16 mx-auto" style={{ perspective: "600px" }}>
        <motion.div
          animate={{ rotateX: [-12, 12, -12], rotateY: [12, -12, 12] }}
          transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
          className="w-full h-full rounded-2xl bg-gradient-to-tr from-[#404744] to-[#71877B] shadow-lg p-3 flex items-end justify-between border border-[#C5A36B]/50"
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
