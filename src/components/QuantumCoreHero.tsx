'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function QuantumCoreHero() {
  const nodes = [
    { cx: 130, cy: 36, r: 4, c: '#1ED796' },
    { cx: 206, cy: 76, r: 4.5, c: '#818CF8' },
    { cx: 212, cy: 168, r: 4, c: '#1ED796' },
    { cx: 130, cy: 222, r: 4.5, c: '#D8B46C' },
    { cx: 48, cy: 168, r: 4, c: '#818CF8' },
    { cx: 54, cy: 76, r: 4.5, c: '#1ED796' },
    { cx: 130, cy: 84, r: 3.5, c: '#F4F5F4' },
    { cx: 172, cy: 130, r: 3.5, c: '#1ED796' },
    { cx: 88, cy: 130, r: 3.5, c: '#818CF8' },
    { cx: 130, cy: 174, r: 3.5, c: '#1ED796' },
  ];

  const links = [, [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
, [1, 6], [1, 7], [2, 7], [2, 9], [3, 9],
, [4, 9], [5, 8], [5, 6], [6, 7], [7, 9], [9, 8], [8, 6],
  ];

  return (
    <div className="relative z-20 flex flex-col items-center justify-center py-2 select-none">
      {/* Resplandor neuronal trasero */}
      <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#6366F1]/35 via-[#1ED796]/25 to-[#D8B46C]/15 blur-3xl pointer-events-none" />

      {/* Órbita exterior con telemetría */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-dashed border-[#1ED796]/35 pointer-events-none"
      />

      {/* Órbita intermedia violeta */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 19, ease: 'linear' }}
        className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-[#818CF8]/45 pointer-events-none"
      />

      {/* Red Neuronal Holográfica 3D */}
      <motion.svg
        animate={{ y: [-7, 7, -7], scale: [0.98, 1.02, 0.98] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
        viewBox="0 0 260 260"
        className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 drop-shadow-[0_0_28px_rgba(99,102,241,0.55)]"
        fill="none"
      >
        <defs>
          <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1ED796" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#818CF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D8B46C" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="corePulse" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4F5F4" stopOpacity="1" />
            <stop offset="35%" stopColor="#1ED796" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#6366F1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Anillos elípticos tipo giroscopio */}
        <ellipse cx="130" cy="130" rx="108" ry="42" transform="rotate(-24 130 130)" stroke="url(#neuralGrad)" strokeWidth="1.2" strokeOpacity="0.6" />
        <ellipse cx="130" cy="130" rx="108" ry="42" transform="rotate(24 130 130)" stroke="url(#neuralGrad)" strokeWidth="1.2" strokeOpacity="0.6" />

        {/* Conexiones sinápticas */}
        {links.map(([a, b], idx) => (
          <line
            key={idx}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="url(#neuralGrad)"
            strokeWidth="1.4"
            strokeOpacity="0.78"
          />
        ))}

        {/* Nodos iluminados */}
        {nodes.map((n, idx) => (
          <g key={idx}>
            <circle cx={n.cx} cy={n.cy} r={n.r * 2.4} fill={n.c} fillOpacity="0.22" />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.c} />
          </g>
        ))}

        {/* Núcleo central energético */}
        <circle cx="130" cy="130" r="32" fill="url(#corePulse)" />
        <circle cx="130" cy="130" r="7" fill="#F4F5F4" />
      </motion.svg>

      {/* Píldora flotante de telemetría */}
      <div className="mt-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C0E1D]/85 backdrop-blur-xl border border-[#1ED796]/35 text-[11px] font-mono text-[#1ED796] shadow-[0_0_20px_rgba(30,215,150,0.2)]">
        <span className="w-2 h-2 rounded-full bg-[#1ED796] animate-pulse" />
        <span>NÚCLEO NEURONAL • 99.4% IA READY</span>
      </div>
    </div>
  );
}