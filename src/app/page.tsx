"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import LogosMarquee from "@/components/LogosMarquee";
import ServiciosSection from "@/components/ServiciosSection";
import ProyectosCarrusel from "@/components/ProyectosCarrusel";
import AuditoriaYPlanes from "@/components/AuditoriaYPlanes";
import NosotrosYContacto from "@/components/NosotrosYContacto";
import ConsultaModal from "@/components/ConsultaModal";
import { KaanvaHeroHolografico, KaanvaDialOrbital, ModuloKaanva } from "@/components/KaanvaOrbitalOS";

export default function HomePage() {
  const [modulo, setModulo] = useState<ModuloKaanva>("nucleo");
  const [servicioId, setServicioId] = useState<string | null>(null);
  const [modal, setModal] = useState(false);

  return (
    <div
      className="h-screen w-screen overflow-hidden bg-[#05060E] text-[#F4F5F4] relative flex flex-col"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(30,215,150,0.16), transparent 48%), radial-gradient(circle at 85% 88%, rgba(99,102,241,0.22), transparent 40%), linear-gradient(rgba(30,215,150,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(30,215,150,0.04) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 36px 36px, 36px 36px",
      }}
    >
      <Navbar onOpenModal={() => setModal(true)} />

      <main className="flex-1 overflow-y-auto">
        {modulo === "nucleo" && (
          <KaanvaHeroHolografico onSelectModulo={setModulo} onOpenModal={() => setModal(true)} />
        )}

        {modulo === "ecosistema" && (
          <div className="pt-28 pb-24 max-w-6xl mx-auto px-4 space-y-8">
            <LogosMarquee onOpenModal={() => setModal(true)} />
            <AuditoriaYPlanes />
          </div>
        )}

        {modulo === "proyectos" && (
          <div className="pt-28 pb-24 max-w-6xl mx-auto px-4">
            <ProyectosCarrusel />
          </div>
        )}

        {modulo === "servicios" && (
          <div className="pt-28 pb-24 max-w-6xl mx-auto px-4">
            <ServiciosSection servicioExternoId={servicioId} onClearExterno={() => setServicioId(null)} />
          </div>
        )}

        {modulo === "planes" && (
          <div className="pt-28 pb-24 max-w-6xl mx-auto px-4">
            <AuditoriaYPlanes />
          </div>
        )}

        {modulo === "contacto" && (
          <div className="pt-28 pb-24 max-w-6xl mx-auto px-4 space-y-6">
            <NosotrosYContacto />
            <footer className="border-t border-white/10 pt-6 text-center text-xs text-slate-400">
              <div className="flex flex-wrap justify-center gap-6">
                <a href="/privacidad" className="hover:text-[#D8B46C]">Aviso de Privacidad</a>
                <a href="/terminos" className="hover:text-[#D8B46C]">Términos y Condiciones</a>
                <a href="/admin" className="hover:text-[#D8B46C]">Acceso Admin</a>
              </div>
            </footer>
          </div>
        )}
      </main>

      <KaanvaDialOrbital modulo={modulo} onSelectModulo={setModulo} />
      <ConsultaModal isOpen={modal} onClose={() => setModal(false)} />
    </div>
  );
}