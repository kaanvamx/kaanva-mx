'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

const sectores = [
  'Turismo y Hospitalidad',
  'Bienes Raíces y Construcción',
  'Comercio Regional',
  'Productos regionales',
  'Mezcal / Café',
  'Servicios Profesionales / Otro sector',
];

interface Props {
  soloNosotros?: boolean;
  soloContacto?: boolean;
}

export default function NosotrosYContacto({ soloNosotros, soloContacto }: Props) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [sector, setSector] = useState(sectores[0]);
  const [necesidad, setNecesidad] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);

    try {
      await fetch('/api/prospectos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          telefono,
          empresa,
          sector,
          necesidad,
          origen: 'Formulario Contacto Web',
        }),
      });
    } catch {
      // Continúa hacia WhatsApp
    }

    const msg = encodeURIComponent(
      `Hola KAANVA, envío solicitud de contacto:\n• Nombre: ${nombre}\n• WhatsApp: ${telefono}\n• Empresa: ${empresa}\n• Sector: ${sector}\n• Necesidad: ${necesidad}`
    );
    setTimeout(() => {
      window.open(`https://api.whatsapp.com/send?phone=529531285659&text=${msg}`, '_blank');
      setEnviado(false);
    }, 1000);
  };

  return (
    <>
      {!soloContacto && (
        <section id="nosotros" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-[#2D3640] bg-[#1A2026] p-7"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">Identidad y Propósito</span>
              <h2 className="mt-2 text-2xl font-extrabold text-mineral-white">Kaanva: Hablar Bien (To’on Ndavi)</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                En lengua mixteca baja, <strong className="text-[#E5B869]">Kaanva</strong> significa hablar bien: comunicación clara y efectiva. Traducimos el potencial de las empresas de Oaxaca al lenguaje digital moderno.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#2D3640] bg-[#0C0F12] p-4">
                  <h3 className="text-xs font-bold uppercase text-gold-sheen">Misión</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Transformamos el potencial de las empresas oaxaqueñas en sistemas digitales claros, rápidos y automatizados que convierten visitantes en clientes reales.
                  </p>
                </div>
                <div className="rounded-xl border border-[#2D3640] bg-[#0C0F12] p-4">
                  <h3 className="text-xs font-bold uppercase text-gold-sheen">Visión</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Ser la firma referente en estrategia y tecnología comercial en el sur-sureste de México, impulsando marcas locales hacia estándares de competencia nacional e internacional.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between space-y-4"
            >
              <div className="rounded-2xl border border-[#2D3640] bg-[#14191F] p-5">
                <h4 className="text-sm font-bold text-[#E5B869]">01 • Hablar bien (Kaanva)</h4>
                <p className="mt-1 text-xs text-slate-300">
                  Comunicamos con claridad absoluta: qué hacemos, cuánto cuesta y cómo contribuirá al crecimiento real de tu negocio.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2D3640] bg-[#14191F] p-5">
                <h4 className="text-sm font-bold text-[#E5B869]">02 • Raíz con estándar global</h4>
                <p className="mt-1 text-xs text-slate-300">
                  Honramos nuestra identidad, cercanía y palabra, operando con tecnología y métricas de firmas internacionales.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2D3640] bg-[#14191F] p-5">
                <h4 className="text-sm font-bold text-[#E5B869]">03 • Alianza honesta</h4>
                <p className="mt-1 text-xs text-slate-300">
                  Trabajamos como socios estratégicos del empresario oaxaqueño, cuidando su inversión como propia y recomendando únicamente lo que su negocio realmente necesita en cada etapa.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {!soloNosotros && (
        <section id="contacto" className="border-t border-[#2D3640] bg-[#11161B] py-20 px-4 sm:px-6">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-sheen">Contacto Directo</span>
              <h2 className="mt-2 text-3xl font-extrabold text-mineral-white">Hablemos de tu negocio</h2>
              <p className="mt-2 text-sm font-semibold text-[#E5B869]">Da el primer paso hacia tus ventas directas.</p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Atendemos empresas en Región Mixteca Alta y Baja, Oaxaca de Juárez, la Costa y todo el sur-sureste de México.
              </p>

              <div className="mt-6 space-y-3 text-xs text-slate-300">
                <p className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-gold-sheen" /> WhatsApp Directo: +52 953 128 5659</p>
                <p className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-gold-sheen" /> Correo Oficial: kaanvamx@gmail.com</p>
                <p className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-gold-sheen" /> Heroica Ciudad de Tlaxiaco / Oaxaca, México</p>
                <p className="flex items-center gap-2.5"><Clock className="h-4 w-4 text-gold-sheen" /> Lunes a Viernes, 9:00 a 18:00 hrs.</p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#2D3640] bg-[#1A2026] p-6 lg:col-span-7">
              {enviado ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#2E6F5E]" />
                  <p className="mt-3 text-sm font-bold text-mineral-white">
                    ¡Solicitud registrada! Abriendo WhatsApp para atención directa...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300">Tu nombre *</label>
                      <input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300">WhatsApp / Teléfono *</label>
                      <input type="tel" required value={telefono} onChange={(e) => setTelefono(e.target.value)} className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300">Nombre de tu empresa *</label>
                      <input type="text" required value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300">Sector *</label>
                      <select value={sector} onChange={(e) => setSector(e.target.value)} className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none">
                        {sectores.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300">¿Qué necesitas resolver hoy?</label>
                    <textarea rows={2} value={necesidad} onChange={(e) => setNecesidad(e.target.value)} className="mt-1 w-full rounded-lg border border-[#2D3640] bg-[#0C0F12] px-3 py-2 text-mineral-white focus:border-gold-sheen focus:outline-none" />
                  </div>

                  <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E6F5E] py-3 text-sm font-bold text-mineral-white transition hover:bg-[#255A4C]">
                    <Send className="h-4 w-4" />
                    <span>Enviar solicitud y abrir WhatsApp →</span>
                  </button>
                  <p className="text-center text-[11px] text-silver-sheen">
                    Tus datos se utilizan exclusivamente para preparar tu diagnóstico comercial conforme a nuestro aviso de confidencialidad.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
