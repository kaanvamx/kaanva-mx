'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Globe, FolderKanban, Zap, Diamond, Wand2, X, Atom } from 'lucide-react';

interface QuantumOSProps {
  onOpenModal: () => void;
}

const ORBIT_ITEMS = [
  { id: 'top', label: 'Núcleo IA', code: '01 // NÚCLEO', icon: Cpu, x: -165, y: -185, color: '#1ED796' },
  { id: 'ecosistema', label: 'Ecosistema', code: '02 // ECO', icon: Globe, x: -205, y: -140, color: '#818CF8' },
  { id: 'proyectos', label: 'Proyectos', code: '03 // PROY', icon: FolderKanban, x: -225, y: -90, color: '#818CF8' },
  { id: 'servicios', label: 'Servicios', code: '04 // SERV', icon: Zap, x: -232, y: -40, color: '#60A5FA' },
  { id: 'planes', label: 'Planes', code: '05 // PLAN', icon: Diamond, x: -220, y: 12, color: '#D8B46C' },
];

export default function QuantumOS({ onOpenModal }: QuantumOSProps) {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState('top');

  const navigateTo = (id: string) => {
    setActiveId(id);
    if (window.innerWidth < 768) setOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const keywords: Record<string, string> = {
      ecosistema: 'Ecosistema',
      proyectos: 'Proyectos construidos',
      servicios: 'Sistemas diseñados',
      planes: 'Tres niveles para escalar',
    };
    const byId = document.getElementById(id);
    if (byId) {
      byId.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const text = keywords[id];
    if (text) {
      const target = Array.from(document.querySelectorAll('h2')).find((el) =>
        el.textContent?.includes(text)
      );
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* FONDO OBSIDIANA CUÁNTICA CON CUADRÍCULA Y NEBULOSAS */}
      <div
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
        style={{
          backgroundColor: '#05060E',
          backgroundImage: `
            radial-gradient(circle at 50% 28%, rgba(30, 215, 150, 0.16) 0%, transparent 45%),
            radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.2) 0%, transparent 50%),
            linear-gradient(to right, rgba(30, 215, 150, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(30, 215, 150, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 36px 36px, 36px 36px',
        }}
      />

      {/* ORBE CUÁNTICO RADIAL SIEMPRE VISIBLE Y NITIDO */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center justify-center">
        <AnimatePresence>
          {open && (
            <div className="relative">
              <motion.svg
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35 }}
                viewBox="-320 -300 360 360"
                className="pointer-events-none absolute -top-[300px] -left-[320px] w-[360px] h-[360px] overflow-visible"
                fill="none"
              >
                <circle cx="0" cy="0" r="78" stroke="#1ED796" strokeOpacity="0.45" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="115" stroke="#1ED796" strokeOpacity="0.25" strokeWidth="6" strokeDasharray="1.5 6" />
                <circle cx="0" cy="0" r="155" stroke="#818CF8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="0" cy="0" r="220" stroke="#1ED796" strokeOpacity="0.3" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="275" stroke="#D8B46C" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="6 6" />

                <text x="-85" y="-128" fill="#A3A8BD" fontSize="7" fontFamily="monospace" transform="rotate(-35 -85 -128)">01 // NÚCLEO</text>
                <text x="-135" y="-65" fill="#A3A8BD" fontSize="7" fontFamily="monospace" transform="rotate(-22 -135 -65)">02 // ECO</text>

                {ORBIT_ITEMS.map((item) => (
                  <line
                    key={item.id}
                    x1="0"
                    y1="0"
                    x2={item.x + 55}
                    y2={item.y}
                    stroke={item.color}
                    strokeOpacity="0.65"
                    strokeWidth="1.3"
                  />
                ))}
              </motion.svg>

              {/* Píldora Dorada: Diagnóstico IA -> */}
              <motion.button
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, x: -115, y: -232 }}
                exit={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                onClick={onOpenModal}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#C89F53] via-[#E2C27D] to-[#C89F53] text-[#05060E] text-xs font-extrabold shadow-[0_0_28px_rgba(216,180,108,0.7)] whitespace-nowrap touch-manipulation"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Diagnóstico IA →</span>
              </motion.button>

              {/* Píldoras Orbitales de Navegación */}
              {ORBIT_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activeId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, x: item.x, y: item.y }}
                    exit={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 21, delay: idx * 0.03 }}
                    onClick={() => navigateTo(item.id)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 px-3.5 py-2 rounded-full backdrop-blur-xl border text-xs font-bold whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.85)] touch-manipulation transition-all ${
                      isSelected
                        ? 'bg-[#0E1E24]/95 border-[#1ED796] text-[#F4F5F4] shadow-[0_0_22px_rgba(30,215,150,0.5)]'
                        : 'bg-[#0B0E1E]/92 border-indigo-400/40 text-[#E5E7EB] hover:border-[#1ED796]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: item.color }} />
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* ESFERA ORBE PRINCIPAL */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Alternar Órbita Cuántica"
          className="relative w-16 h-16 rounded-full bg-[#090D1C] border-2 border-[#1ED796]/85 shadow-[0_0_38px_rgba(30,215,150,0.65),inset_0_0_22px_rgba(99,102,241,0.75)] flex items-center justify-center touch-manipulation"
        >
          <span className="absolute -inset-2 rounded-full border border-[#1ED796]/40 animate-pulse pointer-events-none" />
          <Atom className="w-7 h-7 text-[#1ED796] drop-shadow-[0_0_12px_rgba(30,215,150,0.95)]" />
          {open && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#131936] border border-[#D8B46C]/60 flex items-center justify-center">
              <X className="w-3 h-3 text-[#D8B46C]" />
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
}