import React from "react";

export default function KaanvaLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg viewBox="0 0 120 120" className="w-9 h-9 shrink-0 drop-shadow-[0_0_10px_rgba(30,215,150,0.45)]" fill="none">
        <ellipse cx="60" cy="60" rx="50" ry="18" transform="rotate(-28 60 60)" stroke="#D8B46C" strokeWidth="2.5" strokeDasharray="5 3" />
        <polygon points="60,14 100,37 100,83 60,106 20,83 20,37" fill="#0B0F1F" stroke="#1ED796" strokeWidth="3.5" />
        <polyline points="43,38 43,82" stroke="#F4F5F4" strokeWidth="5" strokeLinecap="round" />
        <polyline points="77,38 48,60 78,82" stroke="#1ED796" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="60" cy="14" r="4" fill="#67E8F9" />
        <circle cx="100" cy="37" r="4" fill="#1ED796" />
        <circle cx="60" cy="106" r="4" fill="#1ED796" />
      </svg>

      {!compact && (
        <div className="leading-none text-left">
          <div className="text-lg sm:text-xl font-extrabold tracking-[0.18em] text-[#F4F5F4]">
            K<span className="text-[#1ED796]">AA</span>NVA
          </div>
          <div className="text-[9px] font-mono tracking-[0.22em] text-[#A3A8BD] mt-0.5">
            CONSULTORÍA DIGITAL • IA
          </div>
        </div>
      )}
    </div>
  );
}
