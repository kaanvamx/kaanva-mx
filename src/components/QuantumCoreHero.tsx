'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Activity, Sparkles } from 'lucide-react';

export default function QuantumCoreHero() {
  return (
    <div className="relative z-20 obsidian-card rounded-3xl p-5 sm:p-7 border border-indigo-500/30 shadow-[0_0_45px_rgba(99,102,241,0.18)] overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#A3A8BD]">
          <Cpu className="w-3.5 h-3.5 text-[#1ED796]" />
          <span>NÚCLEO IA • OAXACA</span>
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#131936] border border-[#1ED796]/35 text-[#1ED796] text-[11px] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1ED796] animate-pulse" />
          <span>99.4% IA • Ready</span>
        </span>
      </div>

      <div className="relative h-60 sm:h-72 flex items-center justify-center my-2">
        <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-[#6366F1]/30 via-[#1ED796]/25 to-transparent blur-2xl" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          className="absolute w-52 h-52 sm:w-60 sm:h-60 rounded-full border border-dashed border-[#1ED796]/40"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[#6366F1]/55"
        />
        <motion.svg
          animate={{ y: [-6, 6, -6], rotate: [0, 8, -8, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          viewBox="0 0 200 200"
          className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_0_24px_rgba(30,215,150,0.45)]"
          fill="none"
        >
          <polygon points="100,18 172,60 172,140 100,182 28,140 28,60" stroke="#1ED796" strokeWidth="2.2" fill="rgba(30,215,150,0.06)" />
          <polygon points="100,42 150,71 150,129 100,158 50,129 50,71" stroke="#6366F1" strokeWidth="2" fill="rgba(99,102,241,0.09)" />
          <line x1="100" y1="18" x2="100" y2="182" stroke="#D8B46C" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="28" y1="60" x2="172" y2="140" stroke="#1ED796" strokeWidth="1.2" strokeOpacity="0.55" />
          <line x1="172" y1="60" x2="28" y2="140" stroke="#6366F1" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="100" cy="100" r="14" fill="#1ED796" fillOpacity="0.25" stroke="#1ED796" strokeWidth="2" />
          <circle cx="100" cy="100" r="5" fill="#F4F5F4" />
        </motion.svg>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
        <div className="rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
          <div className="flex items-center justify-center gap-1 text-[10px] text-[#A3A8BD]">
            <Activity className="w-3 h-3 text-[#1ED796]" />
            <span>Velocidad</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#F4F5F4] mt-0.5">0.4s Edge</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
          <div className="flex items-center justify-center gap-1 text-[10px] text-[#A3A8BD]">
            <Sparkles className="w-3 h-3 text-[#D8B46C]" />
            <span>Motor IA</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#1ED796] mt-0.5">24/7 Activo</p>
        </div>
        <div className="rounded-xl bg-white/[0.03] p-2.5 border border-white/5">
          <div className="flex items-center justify-center gap-1 text-[10px] text-[#A3A8BD]">
            <ShieldCheck className="w-3 h-3 text-indigo-400" />
            <span>Seguridad</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#F4F5F4] mt-0.5">SSL + Cloud</p>
        </div>
      </div>
    </div>
  );
}