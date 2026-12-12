import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function GrecaFrieze({ className = "", variant = "light" }) {
  const isDark = variant === "dark";
  return (
    <div
      className={`w-full overflow-hidden py-4 select-none relative border-y border-[#C5A36B]/20 ${
        isDark ? "bg-[#404744]/10" : "bg-[#71877B]/5"
      } ${className}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#C5A36B]/20 to-transparent pointer-events-none z-10"
      />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        className="flex w-[200%] opacity-85"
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
                    animate={{
                      opacity: [0.35, 1, 0.35],
                      scale: [0.85, 1.25, 0.85],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      delay: (i % 5) * 0.2,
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
      style={{ perspective: 900 }}
      className={`w-36 h-36 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: [0.45, 0.85, 0.45],
          rotateZ: [0, 4, -4, 0],
          rotateY: [-14, 14, -14],
          rotateX: [8, -8, 8],
          scale: [0.96, 1.05, 0.96],
        }}
        transition={{
          repeat: Infinity,
          duration: 6.5,
          ease: "easeInOut",
        }}
        viewBox="0 0 140 140"
        className="w-full h-full drop-shadow-[0_6px_16px_rgba(197,163,107,0.2)]"
        fill="none"
      >
        <motion.path
          d="M8 132 V8 H132 M22 118 V22 H118 M36 104 V36 H104 V64 H68 V50 H86 M36 78 H56 V104"
          stroke="#71877B"
          strokeWidth="2.6"
          initial={{ pathLength: 0.2 }}
          animate={{ pathLength: [0.55, 1, 0.55] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        />
        <motion.rect
          x="50"
          y="50"
          width="10"
          height="10"
          fill="#C5A36B"
          animate={{ rotate: 360, scale: [0.85, 1.25, 0.85] }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
        />
        <motion.circle
          cx="104"
          cy="104"
          r="4.5"
          fill="#C5A36B"
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        />
      </motion.svg>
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
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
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
          animate={{ rotateZ: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          style={{ transform: "translateZ(45px) rotateY(62deg)" }}
          className="absolute inset-5 rounded-full border border-[#71877B]/70"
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
              strokeWidth="3.4"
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
              animate={{
                scale: [0.85, 1.3, 0.85],
                opacity: [0.7, 1, 0.7],
              }}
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

export function Service3DGraphic() {
  return (
    <div className="relative w-16 h-16 mx-auto shrink-0" style={{ perspective: "700px" }}>
      <motion.div
        animate={{
          rotateY: [-18, 18, -18],
          rotateX: [12, -12, 12],
          y: [-3, 3, -3],
        }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="w-full h-full rounded-2xl bg-gradient-to-br from-[#71877B] to-[#404744] shadow-lg flex items-center justify-center border border-[#C5A36B]/50 relative overflow-hidden"
      >
        <motion.div
          animate={{ rotateZ: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="w-9 h-9 rounded-xl border border-dashed border-[#C5A36B]/80 flex items-center justify-center"
        >
          <div className="w-4 h-4 rounded-sm bg-[#C5A36B]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
