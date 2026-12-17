"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ConsultaModal from "@/components/ConsultaModal";
import KaanvaOrbitalOS from "@/components/KaanvaOrbitalOS";
import FooterAuto from "@/components/FooterAuto";
import SeccionesInternas, { SERVICIOS_DATA } from "@/components/SeccionesInternas";
import { SITE_CONFIG, SeccionId } from "@/components/config/site";

const PALABRAS_PORTADA = ["Sitios web", "Catálogos automatizados", "Menús digitales", "Logotipos"];

export default function HomePage() {
  const [seccionActiva, setSeccionActiva] = useState<SeccionId>("inicio");
  const [modalConsultaAbierto, setModalConsultaAbierto] = useState(false);
  const [palabraIdx, setPalabraIdx] = useState(0);
  const [servicioDetalle, setServicioDetalle] = useState<(typeof SERVICIOS_DATA)[0] | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPalabraIdx((prev) => (prev + 1) % PALABRAS_PORTADA.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const abrirServicioDesdePortada = (srvId: string) => {
    const encontrado = SERVICIOS_DATA.find((s) => s.id === srvId) || null;
    setSeccionActiva("servicios");
    setServicioDetalle(encontrado);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cambiarSeccion = (id: SeccionId) => {
    setSeccionActiva(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-grecas-animadas text-[#F4F5F4] selection:bg-[#1ED796] selection:text-[#05060E] pb-28">
      <Navbar seccionActiva={seccionActiva} onSelectSeccion={cambiarSeccion} onOpenModal={() => setModalConsultaAbierto(true)} />
      <main className="pt-24 sm:pt-28 px-4 sm:px-8 max-w-7xl mx-auto">
        {seccionActiva === "inicio" && (
          <div className="space-y-16">
            <section className="flex flex-col items-center text-center space-y-6 pt-2">
              

              <h1 className="titulo-holograma text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight max-w-4xl drop-shadow-[0_4px_24px_rgba(5,6,14,0.9)]">
                Somos el elemento que{" "}
                <span className="texto-flujo-cuantico">
                  transforma tu marca
                </span>
              </h1>

              <div className="flex items-center justify-center gap-3 font-mono">
                
                <span key={palabraIdx} className="px-4 py-1.5 rounded-xl bg-[#0B0F1F] border border-[#1ED796]/60 text-base sm:text-xl font-bold text-[#1ED796] shadow-[0_0_20px_rgba(30,215,150,0.25)]">
                  {PALABRAS_PORTADA[palabraIdx]}
                </span>
              </div>

              <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center my-1">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#D8B46C]/50 animate-spin" style={{ animationDuration: "24s" }} />
                <div className="absolute inset-4 rounded-full border border-[#1ED796]/60 animate-spin" style={{ animationDuration: "16s", animationDirection: "reverse" }} />
                <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-3xl bg-[#0B0F1F]/90 border-2 border-[#D8B46C]/70 p-4 shadow-[0_0_50px_rgba(30,215,150,0.3)] flex items-center justify-center animate-float-slow">
                  <img src="/brand/greca-mitla-cuadro.png" alt="Códice KAANVA" className="w-full h-full object-contain drop-shadow-[0_0_16px_rgba(30,215,150,0.45)]" />
                </div>
              </div>

              <p className="text-sm sm:text-lg text-[#A3A8BD] max-w-2xl leading-relaxed">
                Modernizamos y automatizamos la atención con estrategias que convierten visitantes en clientes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 w-full pt-2">
                {SERVICIOS_DATA.map((srv, idx) => (
                  <button
                    key={srv.id}
                    onClick={() => abrirServicioDesdePortada(srv.id)}
                    className={`group p-5 rounded-2xl border text-center transition hover:-translate-y-1 cursor-pointer flex flex-col items-center justify-between gap-3 ${
                      idx === 0
                        ? "bg-[#131936]/95 border-[#1ED796] shadow-[0_0_25px_rgba(30,215,150,0.2)]"
                        : "bg-[#0B0F1F]/90 border-white/15 hover:border-[#D8B46C]"
                    }`}
                  >
                    <img src={srv.icono} alt={srv.titulo} className="w-9 h-9 object-contain group-hover:scale-110 transition-transform" />
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#F4F5F4] group-hover:text-[#1ED796] leading-snug">
                      {srv.titulo}
                    </h3>
                    <span className="inline-block px-3 py-1 rounded-full bg-[#05060E] border border-white/10 text-[10px] font-mono text-[#1ED796]">
                      Ver detalles →
                    </span>
                  </button>
                ))}
              </div>
            </section>
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#1ED796]">GARANTÍA KAANVA.MX</span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">¿Por qué deberías elegirnos?</h2>
                </div>
                <a href={SITE_CONFIG.waLink("Hola, quiero tener una agenda de llamada para contratar sus servicios.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#1ED796] hover:bg-[#19be84] text-[#05060E] font-extrabold text-xs sm:text-sm shadow-[0_0_22px_rgba(30,215,150,0.35)] transition">
                  Eleva tu negocio con herramientas digitales →
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { titulo: "Cero tecnicismos, 100% claridad", texto: "Sabes exactamente qué construimos, cuánto cuesta y cómo recuperas tu inversión." },
                  { titulo: "Sin rentas abusivas ni ataduras", texto: "Eres dueño de tu código, tu dominio y tu base de datos desde el primer día." },
                  { titulo: "Velocidad pensada para celular", texto: "Sistemas ligeros que cargan al instante incluso con señal limitada en carretera o costa." },
                  { titulo: "Diagnóstico antes de gastar", texto: "Auditamos tu negocio real durante 5 días antes de proponer una inversión mayor." },
                ].map((item) => (
                  <div key={item.titulo} className="p-5 rounded-2xl bg-[#0B0F1F]/85 border border-[#D8B46C]/35 hover:border-[#1ED796] transition hover:-translate-y-1 space-y-2">
                    <h3 className="text-base font-bold text-[#F4F5F4]">{item.titulo}</h3>
                    <p className="text-xs sm:text-sm text-[#A3A8BD] leading-relaxed">{item.texto}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-3xl bg-[#0B0F1F]/95 border border-[#D8B46C]/45 py-8 overflow-hidden space-y-6">
              <div className="px-6 text-center space-y-1">
                <span className="text-xs font-mono text-[#D8B46C]">IMPACTO COMPROBADO EN OAXACA</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold">Casos Reales en Operación</h2>
                <p className="text-xs sm:text-sm text-[#A3A8BD]">Proyectos construidos por KAANVA (haz clic en cualquier marca para visitarla)</p>
              </div>
              <div className="overflow-hidden">
                <div className="animate-marquee-right gap-8 items-center">
                  {[...SITE_CONFIG.casosReales, ...SITE_CONFIG.casosReales, ...SITE_CONFIG.casosReales].map((c, idx) => (
                    <a key={`r-${idx}`} href={c.url} target="_blank" rel="noopener noreferrer" title={c.nombre} className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#05060E]/80 border border-white/10 hover:border-[#1ED796] transition shrink-0">
                      <img src={c.logo} alt={c.nombre} className="h-10 w-auto object-contain brightness-0 invert opacity-85 hover:opacity-100 transition" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="overflow-hidden">
                <div className="animate-marquee-left gap-8 items-center">
                  {[...SITE_CONFIG.casosReales, ...SITE_CONFIG.casosReales, ...SITE_CONFIG.casosReales].reverse().map((c, idx) => (
                    <a key={`l-${idx}`} href={c.url} target="_blank" rel="noopener noreferrer" title={c.nombre} className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#05060E]/80 border border-white/10 hover:border-[#D8B46C] transition shrink-0">
                      <img src={c.logo} alt={c.nombre} className="h-10 w-auto object-contain brightness-0 invert opacity-85 hover:opacity-100 transition" />
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        <SeccionesInternas seccionActiva={seccionActiva} servicioDetalle={servicioDetalle} setServicioDetalle={setServicioDetalle} />
      </main>

      <ConsultaModal abierto={modalConsultaAbierto} onCerrar={() => setModalConsultaAbierto(false)} />
      <KaanvaOrbitalOS seccionActiva={seccionActiva} onSelectSeccion={cambiarSeccion} />
      <FooterAuto onSelectSeccion={cambiarSeccion} />
    </div>
  );
}


