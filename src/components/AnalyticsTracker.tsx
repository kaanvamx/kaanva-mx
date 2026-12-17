"use client";
import { useEffect } from "react";
import { Analytics, track } from "@vercel/analytics/react";

export default function AnalyticsTracker() {
  useEffect(() => {
    const manejarClic = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const enlace = target?.closest("a");
      if (!enlace) return;
      const href = enlace.getAttribute("href") || "";
      if (href.includes("wa.me")) {
        const textoBoton = (enlace.textContent || "Boton WhatsApp").trim().slice(0, 60);
        track("clic_whatsapp", { boton: textoBoton });
      }
    };
    document.addEventListener("click", manejarClic);
    return () => document.removeEventListener("click", manejarClic);
  }, []);

  return <Analytics />;
}
