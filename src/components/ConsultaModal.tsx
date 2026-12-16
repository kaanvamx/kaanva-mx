'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface ConsultaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sectores = [
  'Turismo y Hospitalidad',
  'Bienes Raíces y Construcción',
  'Comercio Regional',
  'Productos regionales',
  'Mezcal / Café',
  'Servicios Profesionales / Otro sector',
];

export default function ConsultaModal({ isOpen, onClose }: ConsultaModalProps) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [sector, setSector] = useState(sectores[0]);
  const [necesidad, setNecesidad] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);

    const mensaje = encodeURIComponent(
      `Hola KAANVA, quiero agendar una consulta.\n` +
      `• Nombre: ${nombre}\n` +
      `• Empresa: ${empresa}\n` +
      `• Teléfono: ${telefono}\n` +
      `• Sector: ${sector}\n` +
      `• Necesidad: ${necesidad || 'Diagnóstico general'}`
    );

    setTimeout(() => {
      window.open(`https://api.whatsapp.com/send?phone=529531285659&text=${mensaje}`, '_blank');
      setEnviado(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative w-full max-w-lg rounded-2xl border border-[#2D3640] bg-[#14191F] p-6 text-slate-100 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 rounded-lg p-1.5 text-silver-sheen hover:bg-[#1A2026] hover:text-mineral-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="text-xl font-bold text-mineral-white">Agendar Consulta Estratégica</h3>
            <p className="mt-1 text-xs text-silver-sheen">
              Completa tus datos para preparar tu diagnóstico comercial.
            </p>

            {enviado ? (
              <div className="my-8 flex flex-col items-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#2E6F5E]" />
                <p className="mt-3 text-base font-bold text-mineral-white">
                  ¡Solicitud registrada! Abriendo WhatsApp para atención directa...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-slate-300">Tu nombre *</label>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2.5 text-mineral-white focus:border-gold-sheen focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300">WhatsApp / Teléfono *</label>
                    <input
                      type="tel"
                      required
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2.5 text-mineral-white focus:border-gold-sheen focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300">Nombre de tu empresa *</label>
                    <input
                      type="text"
                      required
                      value={empresa}
                      onChange={(e) => setEmpresa(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2.5 text-mineral-white focus:border-gold-sheen focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300">Sector *</label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2.5 text-mineral-white focus:border-gold-sheen focus:outline-none"
                  >
                    {sectores.map((sec) => (
                      <option key={sec} value={sec}>{sec}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300">¿Qué necesitas resolver hoy?</label>
                  <textarea
                    rows={2}
                    value={necesidad}
                    onChange={(e) => setNecesidad(e.target.value)}
                    placeholder="Ej. Quiero modernizar mi catálogo, mejorar atención en WhatsApp..."
                    className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3.5 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E6F5E] py-3 text-sm font-bold text-mineral-white transition hover:bg-[#255A4C]"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar solicitud y abrir WhatsApp →</span>
                </button>

                <p className="text-center text-[11px] text-silver-sheen">
                  Tus datos se utilizan exclusivamente para preparar tu diagnóstico comercial conforme a nuestro aviso de confidencialidad.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
