'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles, Compass, Zap, ChevronRight, Wand2 } from 'lucide-react';

interface QuantumOSProps {
  onOpenModal: () => void;
}

const NAV_MODULES = [
  { id: 'top', label: 'Núcleo IA', icon: Cpu },
  { id: 'ecosistema', label: 'Ecosistema', icon: Layers },
  { id: 'proyectos', label: 'Proyectos', icon: Compass },
  { id: 'servicios', label: 'Servicios', icon: Zap },
  { id: 'planes', label: 'Planes', icon: Sparkles },
];

export default function QuantumOS({ onOpenModal }: QuantumOSProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });
  const [activeModule, setActiveModule] = useState('top');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const jumpToModule = (id: string) => {
    setActiveModule(id);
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
    const targetText = keywords[id];
    if (targetText) {
      const heading = Array.from(document.querySelectorAll('h2')).find((el) =>
        el.textContent?.includes(targetText)
      );
      if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const nextQuantumJump = () => {
    const idx = NAV_MODULES.findIndex((m) => m.id === activeModule);
    jumpToModule(NAV_MODULES[(idx + 1) % NAV_MODULES.length].id);
  };

  return (
    <>
      <div className="fixed inset-0 z-0 overflow-hidden bg-transparent pointer-events-none select-none" aria-hidden="true">
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background: `radial-gradient(580px circle at ${mousePos.x}% ${mousePos.y}%, rgba(30, 215, 150, 0.14), rgba(99, 102, 241, 0.1) 42%, transparent 75%)`,
          }}
        />
        <motion.div
          animate={{ x: [-35, 35, -35], y: [-15, 25, -15] }}
          transition={{ repeat: Infinity, duration: 15, ease: 'easeInOut' }}
          className="absolute -top-28 left-1/4 h-[420px] w-[620px] rounded-full bg-[#6366F1]/22 blur-3xl transform-gpu"
        />
        <motion.div
          animate={{ x: [25, -40, 25], y: [15, -25, 15] }}
          transition={{ repeat: Infinity, duration: 17, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-24 h-[380px] w-[480px] rounded-full bg-[#1ED796]/15 blur-3xl transform-gpu"
        />
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-75" fill="none">
          <defs>
            <linearGradient id="qWaveA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
              <stop offset="38%" stopColor="#6366F1" stopOpacity="0.85" />
              <stop offset="72%" stopColor="#1ED796" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#1ED796" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340"
            stroke="url(#qWaveA)"
            strokeWidth="2.2"
            animate={{
              d: [
                'M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340',
                'M-120,560 C280,720 560,390 910,580 C1180,710 1340,390 1560,450',
                'M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340',
              ],
            }}
            transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      <div className="md:hidden fixed bottom-[84px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 w-[92%] max-w-sm justify-center">
        <button
          type="button"
          onClick={onOpenModal}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#D8B46C] to-[#e7c986] text-[#05060E] text-xs font-extrabold shadow-[0_0_24px_rgba(216,180,108,0.45)] touch-manipulation active:scale-95 transition-transform"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>Diagnóstico IA →</span>
        </button>
        <button
          type="button"
          onClick={nextQuantumJump}
          className="flex items-center gap-1 py-2.5 px-3.5 rounded-full bg-[#0C0E1D]/90 backdrop-blur-xl border border-indigo-400/35 text-[#F4F5F4] text-xs font-semibold shadow-lg touch-manipulation active:scale-95 transition-transform"
        >
          <span>Siguiente</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#1ED796]" />
        </button>
      </div>

      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        aria-label="Navegación Espacial KAANVA"
        className="fixed bottom-0 md:bottom-4 left-1/2 -translate-x-1/2 z-50 w-full md:w-[95%] md:max-w-3xl pb-[env(safe-area-inset-bottom)]"
      >
        <div className="relative bg-[#090B18]/92 md:rounded-2xl rounded-t-3xl backdrop-blur-2xl border-t md:border border-indigo-500/35 px-2.5 py-2 shadow-[0_-8px_32px_rgba(5,6,14,0.92),0_0_28px_rgba(99,102,241,0.25)]">
          <div className="absolute top-0 left-6 right-6 h-[2px] bg-white/5 overflow-hidden rounded-full">
            <div className="h-full bg-gradient-to-r from-[#6366F1] via-[#1ED796] to-[#D8B46C]" style={{ width: `${scrollProgress}%` }} />
          </div>
          <div className="flex items-center justify-between gap-1">
            <div className="grid grid-cols-5 md:flex md:items-center gap-1 w-full md:w-auto">
              {NAV_MODULES.map((mod) => {
                const Icon = mod.icon;
                const isActive = activeModule === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => jumpToModule(mod.id)}
                    className={`flex flex-col md:flex-row items-center justify-center gap-1 md:gap-1.5 py-1.5 md:py-2 px-1.5 md:px-3 rounded-2xl md:rounded-xl text-[10px] md:text-xs font-semibold transition-all touch-manipulation ${
                      isActive ? 'text-[#1ED796]' : 'text-[#A3A8BD] hover:text-[#F4F5F4]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 md:w-auto md:h-auto rounded-full md:rounded-none flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-[#131936] md:bg-transparent border border-[#1ED796]/50 md:border-none shadow-[0_0_16px_rgba(30,215,150,0.35)] md:shadow-none'
                          : 'bg-white/[0.03] md:bg-transparent border border-white/10 md:border-none'
                      }`}
                    >
                      <Icon className="w-4 h-4 md:w-3.5 md:h-3.5" />
                    </span>
                    <span className="truncate max-w-[64px] md:max-w-none">{mod.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="hidden md:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={nextQuantumJump}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 text-xs font-semibold transition-all"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenModal}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D8B46C] text-[#05060E] text-xs font-bold hover:shadow-[0_0_20px_rgba(216,180,108,0.5)] transition-all"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Diagnóstico IA</span>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>
    </>
  );
}