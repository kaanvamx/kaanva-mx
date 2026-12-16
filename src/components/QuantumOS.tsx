'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Layers, Sparkles, Compass, Rocket, ChevronRight, Zap } from 'lucide-react';

interface QuantumOSProps {
  onOpenModal: () => void;
}

const NAV_MODULES = [
  { id: 'top', label: 'Núcleo 3D', icon: Cpu },
  { id: 'ecosistema', label: 'Ecosistema IA', icon: Layers },
  { id: 'proyectos', label: 'Proyectos', icon: Compass },
  { id: 'servicios', label: 'Servicios', icon: Zap },
  { id: 'planes', label: 'Planes', icon: Sparkles },
];

export default function QuantumOS({ onOpenModal }: QuantumOSProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });
  const [activeModule, setActiveModule] = useState('top');

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    if (!window.matchMedia('(pointer: fine)').matches) return;
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const jumpToModule = (id: string) => {
    setActiveModule(id);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const keywords: Record<string, string> = {
      ecosistema: 'Ecosistema Modular',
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
    const next = NAV_MODULES[(idx + 1) % NAV_MODULES.length];
    jumpToModule(next.id);
  };

  return (
    <>
      <div
        className="fixed inset-0 z-0 overflow-hidden bg-transparent pointer-events-none select-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(560px circle at ${mousePos.x}% ${mousePos.y}%, rgba(30, 215, 150, 0.16), rgba(99, 102, 241, 0.11) 40%, transparent 75%)`,
          }}
        />
        <motion.div
          animate={{ x: [-40, 40, -40], y: [-20, 30, -20], scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/4 h-[480px] w-[680px] rounded-full bg-[#6366F1]/25 blur-3xl transform-gpu"
        />
        <motion.div
          animate={{ x: [30, -50, 30], y: [20, -30, 20], scale: [1.1, 0.95, 1.1] }}
          transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-24 h-[440px] w-[540px] rounded-full bg-[#1ED796]/18 blur-3xl transform-gpu"
        />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-90"
          fill="none"
        >
          <defs>
            <linearGradient id="quantumWave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
              <stop offset="35%" stopColor="#6366F1" stopOpacity="0.95" />
              <stop offset="70%" stopColor="#1ED796" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1ED796" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="quantumWave2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1ED796" stopOpacity="0" />
              <stop offset="45%" stopColor="#6366F1" stopOpacity="0.85" />
              <stop offset="80%" stopColor="#D8B46C" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340"
            stroke="url(#quantumWave1)"
            strokeWidth="3"
            animate={{
              d: [
                'M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340',
                'M-120,560 C280,720 560,390 910,580 C1180,710 1340,390 1560,450',
                'M-120,620 C240,420 520,780 880,520 C1140,330 1320,460 1560,340',
              ],
            }}
            transition={{ repeat: Infinity, duration: 11, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-100,260 C310,460 610,140 960,360 C1220,510 1380,220 1560,290"
            stroke="url(#quantumWave2)"
            strokeWidth="2.5"
            animate={{
              d: [
                'M-100,260 C310,460 610,140 960,360 C1220,510 1380,220 1560,290',
                'M-100,340 C260,180 640,480 990,260 C1240,120 1380,380 1560,240',
                'M-100,260 C310,460 610,140 960,360 C1220,510 1380,220 1560,290',
              ],
            }}
            transition={{ repeat: Infinity, duration: 13, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-80,760 C340,640 680,860 1060,670 C1280,560 1420,720 1560,640"
            stroke="url(#quantumWave1)"
            strokeWidth="1.8"
            strokeDasharray="8 12"
            animate={{ strokeDashoffset: [0, -160] }}
            transition={{ repeat: Infinity, duration: 9, ease: 'linear' }}
          />
        </svg>
      </div>

      <motion.nav
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        aria-label="Navegación Espacial KAANVA"
        className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 w-[96%] max-w-3xl pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center justify-between gap-1.5 rounded-2xl bg-[#0C0E1D]/90 backdrop-blur-xl border border-indigo-500/35 px-2.5 py-2 shadow-[0_12px_40px_rgba(5,6,14,0.9),0_0_24px_rgba(99,102,241,0.28)]">
          <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto">
            {NAV_MODULES.map((mod) => {
              const Icon = mod.icon;
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => jumpToModule(mod.id)}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl touch-manipulation text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#131936] text-[#1ED796] border border-[#1ED796]/40 shadow-[0_0_15px_rgba(30,215,150,0.25)]'
                      : 'text-[#A3A8BD] hover:text-[#F4F5F4] hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">{mod.label}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={nextQuantumJump}
              className="hidden sm:flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-xl touch-manipulation bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 text-xs font-semibold transition-all"
            >
              <span className="hidden md:inline">Siguiente</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onOpenModal}
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl touch-manipulation bg-[#D8B46C] text-[#05060E] text-xs font-bold hover:shadow-[0_0_20px_rgba(216,180,108,0.5)] transition-all"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Diagnóstico</span>
            </button>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
