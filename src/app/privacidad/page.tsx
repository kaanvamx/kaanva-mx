import React from "react";
import Link from "next/link";
import KaanvaLogo from "@/components/KaanvaLogo";

export const metadata = {
  title: "Aviso de Privacidad | KAANVA.mx",
  description: "Aviso de Privacidad Integral de KAANVA Consultoría Digital en Región Mixteca de Oaxaca, Oaxaca.",
};

export default function PrivacidadPage() {
  return (
    <div
      className="min-h-screen bg-[#05060E] text-[#F4F5F4] px-4 sm:px-8 py-12"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(216,180,108,0.12), transparent 45%), linear-gradient(rgba(30,215,150,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(30,215,150,0.03) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Cabecera */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8B46C]/30 pb-6">
          <Link href="/">
            <KaanvaLogo />
          </Link>
          <Link
            href="/"
            className="px-4 py-2 rounded-full bg-[#131936] border border-[#D8B46C]/50 text-xs font-bold text-[#D8B46C] hover:border-[#1ED796] hover:text-[#1ED796] transition"
          >
            ← Volver a KAANVA.mx
          </Link>
        </header>

        {/* Contenedor Legal */}
        <article className="bg-[#0B0F1F]/90 backdrop-blur-md border border-[#D8B46C]/35 rounded-3xl p-6 sm:p-10 space-y-6 shadow-[0_0_40px_rgba(0,0,0,0.6)]">
          <div className="space-y-2 border-b border-white/10 pb-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#131936] border border-[#D8B46C]/40 text-[11px] font-mono text-[#D8B46C]">
              DOCUMENTO LEGAL • LFPDPPP MÉXICO
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#F4F5F4]">
              Aviso de <span className="text-[#D8B46C]">Privacidad Integral</span>
            </h1>
            <p className="text-xs font-mono text-[#A3A8BD]">
              Última actualización: Diciembre de 2026 • Vigente para kaanva.mx
            </p>
          </div>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">1. Identidad y Domicilio del Responsable</h2>
            <p>
              <strong className="text-[#F4F5F4]">KAANVA Consultoría Digital</strong> (en adelante “KAANVA”), con sede operativa en la{" "}
              <strong className="text-[#D8B46C]">Región Mixteca de Oaxaca, México</strong>, y portal oficial en{" "}
              <span className="text-[#1ED796]">https://kaanva.mx</span>, es responsable del tratamiento, uso y protección de los datos personales que nos proporciones.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">2. Datos Personales que Recabamos</h2>
            <p>
              Para brindarte servicios de desarrollo web de alta conversión, catálogos dinámicos, mapas interactivos de lotes 3D, agentes con Inteligencia Artificial y consultoría digital, recabamos: nombre completo, número telefónico / WhatsApp, correo electrónico, nombre o giro de tu proyecto o empresa, y datos fiscales únicamente cuando solicitas factura.
            </p>
            <p className="p-3.5 rounded-2xl bg-[#131936]/80 border border-[#1ED796]/30 text-xs sm:text-sm text-[#F4F5F4]">
              <strong className="text-[#1ED796]">Seguridad financiera:</strong> KAANVA no almacena ni procesa directamente números de tarjetas bancarias. Los cobros digitales se gestionan a través de plataformas certificadas como <strong className="text-[#D8B46C]">Mercado Pago</strong> o transferencia electrónica (SPEI).
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">3. Finalidades del Tratamiento</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Elaborar diagnósticos digitales con IA, propuestas técnicas y cotizaciones a medida.</li>
              <li>Dar seguimiento comercial y soporte técnico vía WhatsApp, correo electrónico o videollamada.</li>
              <li>Gestionar anticipos, liquidaciones de proyectos y emisión de comprobantes fiscales.</li>
              <li>Configurar y entrenar asistentes virtuales, mapas 3D o sitios web contratados.</li>
            </ul>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">4. Transferencia y Protección de Datos</h2>
            <p>
              KAANVA no vende, alquila ni cede tus datos personales a terceros. Aplicamos cifrado SSL/TLS en todas nuestras comunicaciones y controles de acceso restringido para resguardar tu información.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">5. Derechos ARCO y Contacto</h2>
            <p>
              Puedes ejercer tus derechos de Acceso, Rectificación, Cancelación u Oposición (ARCO) enviando un correo a{" "}
              <a href="mailto:kaanvamx@gmail.com" className="text-[#1ED796] underline font-semibold">
                kaanvamx@gmail.com
              </a>{" "}
              con el asunto <strong className="text-[#F4F5F4]">“Solicitud Derechos ARCO”</strong>, indicando tu nombre completo y medio de contacto. Atenderemos tu solicitud en un plazo máximo de 10 días hábiles.
            </p>
          </section>
        </article>

        {/* Pie legal cruzado */}
        <footer className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#A3A8BD] px-2">
          <span>© 2026 KAANVA Consultoría Digital • Región Mixteca de Oaxaca, Oaxaca.</span>
          <div className="flex gap-5">
            <Link href="/terminos" className="text-[#D8B46C] hover:underline">
              Términos y Condiciones
            </Link>
            
          </div>
        </footer>
      </div>
    </div>
  );
}


