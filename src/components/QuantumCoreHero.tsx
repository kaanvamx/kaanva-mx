'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, MapPin, Bot, CreditCard } from 'lucide-react';

const AI_MODULES = [
  { title: 'Catálogo / Web Dinámica IA', tag: 'AI Telemetry', icon: LayoutGrid, active: true },
  { title: 'Mapa Interactivo de Lotes 3D', tag: '98.4% IA • Ready', icon: MapPin, active: false },
  { title: 'Asistente Virtual IA 24/7', tag: 'NLP • WhatsApp', icon: Bot, active: false },
  { title: 'Pasarela de Pagos FinTech', tag: 'Stripe • SPEI', icon: CreditCard, active: false },
];

export default function QuantumCoreHero() {
  return (
    <div className="relative z-20 flex flex-col items-center w-full select-none">
      {/* CUBO / POLIEDRO NEURONAL HOLOGRÁFICO + TELEMETRÍA 99.4% */}
      <div className="relative w-full max-w-sm h-64 sm:h-72 flex items-center justify-center">
        <div className="absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#6366F1]/35 via-[#1ED796]/25 to-transparent blur-3xl pointer-events-none" />

        {/* Etiqueta flotante superior derecha idéntica al modelo */}
        <div className="absolute top-5 right-2 sm:right-4 z-20 flex flex-col items-end">
          <span className="text-sm font-extrabold text-[#F4F5F4] tracking-tight">99.4%</span>
          <span className="text-[10px] font-mono text-[#1ED796] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1ED796] animate-pulse" />
            IA • Ready
          </span>
        </div>

        {/* Cubo Isométrico Neuronal 3D */}
        <motion.svg
          animate={{ y: [-6, 6, -6], rotate: [0, 4, -4, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          viewBox="0 0 240 240"
          className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-[0_0_26px_rgba(30,215,150,0.45)]"
          fill="none"
        >
          <defs>
            <linearGradient id="cubeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1ED796" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#D8B46C" />
            </linearGradient>
          </defs>
          {/* Hexágono exterior del cubo */}
          <polygon points="120,24 202,72 202,168 120,216 38,168 38,72" stroke="url(#cubeGlow)" strokeWidth="2" fill="rgba(99,102,241,0.07)" />
          {/* Aristas internas 3D */}
          <line x1="120" y1="24" x2="120" y2="216" stroke="url(#cubeGlow)" strokeWidth="1.4" />
          <line x1="38" y1="72" x2="202" y2="168" stroke="url(#cubeGlow)" strokeWidth="1.4" />
          <line x1="202" y1="72" x2="38" y2="168" stroke="url(#cubeGlow)" strokeWidth="1.4" />
          {/* Cubo interior */}
          <polygon points="120,62 170,91 170,149 120,178 70,149 70,91" stroke="#1ED796" strokeWidth="1.5" strokeOpacity="0.85" />
          {/* Nodos en vértices */}
          {[ [ 120, 24 ], [ 202, 72 ], [ 202, 168 ], [ 120, 216 ], [ 38, 168 ], [ 38, 72 ], [ 120, 62 ], [ 170, 91 ], [ 170, 149 ], [ 120, 178 ], [ 70, 149 ], [ 70, 91 ] ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3.5" fill={i % 2 === 0 ? '#1ED796' : '#818CF8'} />
          ))}
          {/* Núcleo central */}
          <circle cx="120" cy="120" r="18" fill="rgba(30,215,150,0.22)" stroke="#1ED796" strokeWidth="1.8" />
          <circle cx="120" cy="120" r="6" fill="#F4F5F4" />
        </motion.svg>
      </div>

      {/* CARRUSEL HORIZONTAL DESLIZABLE DE MÓDULOS IA */}
      <div className="w-full overflow-x-auto pb-2 pt-1 flex gap-3 snap-x snap-mandatory">
        {AI_MODULES.map((mod, idx) => {
          const Icon = mod.icon;
          return (
            <div
              key={idx}
              className={`snap-start shrink-0 w-44 sm:w-48 rounded-2xl p-3.5 backdrop-blur-xl border transition-all ${
                mod.active
                  ? 'bg-[#0C1424]/90 border-[#1ED796]/55 shadow-[0_0_24px_rgba(30,215,150,0.2)]'
                  : 'bg-[#0B0E1D]/85 border-white/10'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-4 h-4 text-[#1ED796]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#1ED796]" />
              </div>
              <p className="text-xs font-bold text-[#F4F5F4] leading-snug mb-2">
                {mod.title}
              </p>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#131936] border border-[#1ED796]/30 text-[10px] font-mono text-[#1ED796]">
                • {mod.tag}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}