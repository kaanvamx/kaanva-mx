'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X } from 'lucide-react';

interface NavbarProps {
  onOpenModal: () => void;
}

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Auditoría 5 Días', href: '#auditoria' },
  { label: 'Planes', href: '#planes' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#2D3640] bg-[#0C0F12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Izquierda: Botón Agendar Consulta */}
        <button
          onClick={onOpenModal}
          className="flex items-center gap-2 rounded-lg border border-[#C8963E] bg-[#C8963E]/15 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#E5B869] transition hover:bg-[#C8963E] hover:text-[#0C0F12]"
        >
          <Calendar className="h-4 w-4" />
          <span>Agendar consulta</span>
        </button>

        {/* Centro: Botón Menú en forma de Grecas de Piedra de Cantera */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú de grecas"
          className="group flex items-center gap-2 rounded-lg border border-[#2D3640] bg-[#1A2026] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#C8963E]"
        >
          {menuOpen ? (
            <X className="h-5 w-5 text-[#C8963E]" />
          ) : (
            <svg width="28" height="18" viewBox="0 0 28 18" fill="none" className="text-[#C8963E]">
              <path
                d="M1 17V1H11V11H5V5H8M17 17V1H27V11H21V5H24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
          )}
          <span className="hidden sm:inline">Menú</span>
        </button>

        {/* Derecha: Logotipo animado con regreso al inicio */}
        <a
          href="#inicio"
          className="group flex items-center gap-2.5 text-right focus:outline-none"
        >
          <div>
            <span className="block text-lg font-extrabold tracking-widest text-white transition group-hover:text-[#C8963E]">
              KAANVA
            </span>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-slate-400">
              Consultoría Digital
            </span>
          </div>
          <motion.div
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.4 }}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#C8963E]/60 bg-[#1A2026] text-[#C8963E]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M4 4H20V20H8V8H16V16H12" stroke="currentColor" strokeWidth="2.2" />
            </svg>
          </motion.div>
        </a>
      </div>

      {/* Menú Desplegable con estética de Cantera Tallada */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-b-2 border-[#C8963E] bg-[#14191F] px-6 py-6 shadow-2xl"
          >
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#2D3640] bg-[#1A2026] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-[#C8963E] hover:text-[#C8963E]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#C8963E]/70">0{idx + 1}</span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
