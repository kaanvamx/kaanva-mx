import React from "react";
import Link from "next/link";
import KaanvaLogo from "@/components/KaanvaLogo";

export const metadata = {
  title: "Términos y Condiciones | KAANVA.mx",
  description: "Términos y Condiciones de contratación y uso de servicios digitales de KAANVA.mx.",
};

export default function TerminosPage() {
  return (
    <div
      className="min-h-screen bg-[#05060E] text-[#F4F5F4] px-4 sm:px-8 py-12"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(30,215,150,0.12), transparent 45%), linear-gradient(rgba(30,215,150,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(30,215,150,0.03) 1px, transparent 1px)",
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
            <span className="inline-block px-3 py-1 rounded-full bg-[#131936] border border-[#1ED796]/40 text-[11px] font-mono text-[#1ED796]">
              MARCO DE SERVICIO • KAANVA.MX
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#F4F5F4]">
              Términos y <span className="text-[#D8B46C]">Condiciones</span>
            </h1>
            <p className="text-xs font-mono text-[#A3A8BD]">
              Última actualización: Diciembre de 2026 • Aplicable en México
            </p>
          </div>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">1. Aceptación de los Términos</h2>
            <p>
              Al acceder a <span className="text-[#1ED796]">https://kaanva.mx</span>, utilizar nuestras herramientas interactivas de diagnóstico o contratar soluciones de desarrollo web, mapas de lotes 3D o automatización con Inteligencia Artificial, aceptas quedar sujeto a los presentes Términos y Condiciones.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">2. Alcance de los Servicios Digitales</h2>
            <p>
              <strong className="text-[#F4F5F4]">KAANVA Consultoría Digital</strong> diseña e implementa sitios web de alta velocidad, catálogos interactivos, planos inmobiliarios 3D, agentes virtuales para WhatsApp y flujos de automatización. Los entregables exactos, plazos y requerimientos técnicos se especifican por escrito en la propuesta o cotización aprobada por el cliente.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">3. Pagos, Anticipos y Mercado Pago</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Todo desarrollo requiere un anticipo inicial (generalmente del <strong className="text-[#F4F5F4]">50%</strong>) para reservar agenda e iniciar arquitectura, y el <strong className="text-[#F4F5F4]">50% restante</strong> contra validación funcional previa al despliegue final.
              </li>
              <li>
                Los pagos pueden efectuarse por transferencia bancaria (SPEI) o mediante enlaces seguros de <strong className="text-[#D8B46C]">Mercado Pago</strong> (tarjetas de crédito, débito y meses sin intereses sujetos a las condiciones vigentes de dicha plataforma).
              </li>
              <li>
                Servicios recurrentes de terceros (dominios, alojamiento en nube o consumo de APIs de IA) se cotizan con total transparencia antes de su activación.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">4. Propiedad Intelectual</h2>
            <p>
              Liquidado el 100% del proyecto, el cliente adquiere la titularidad y derechos de uso comercial sobre su sitio web, catálogo o interfaz entregada. KAANVA conserva los derechos sobre sus arquitecturas base, componentes internos reutilizables y la identidad de marca de <strong className="text-[#F4F5F4]">KAANVA.mx</strong>.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base text-[#A3A8BD] leading-relaxed">
            <h2 className="text-lg font-bold text-[#F4F5F4]">5. Garantía Técnica y Jurisdicción</h2>
            <p>
              Nuestros desarrollos incluyen <strong className="text-[#1ED796]">30 días naturales de garantía técnica</strong> posterior al lanzamiento para corregir cualquier incidencia de programación atribuible a KAANVA. Para cualquier controversia, las partes se someten a las leyes vigentes en México y a los tribunales competentes del Estado de Oaxaca.
            </p>
          </section>
        </article>

        {/* Pie legal cruzado */}
        <footer className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#A3A8BD] px-2">
          <span>© 2026 KAANVA Consultoría Digital • Región Mixteca de Oaxaca, Oaxaca.</span>
          <div className="flex gap-5">
            <Link href="/privacidad" className="text-[#D8B46C] hover:underline">
              Aviso de Privacidad
            </Link>
            
          </div>
        </footer>
      </div>
    </div>
  );
}


