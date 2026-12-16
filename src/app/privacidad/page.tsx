// Archivo 1: src/app/privacidad/page.tsx
export default function PrivacidadPage() {
    return (
      <main className="min-h-screen bg-[#0C0F12] px-6 py-20 text-slate-300">
        <div className="relative z-10 mx-auto max-w-3xl space-y-4">
          <a href="/" className="text-xs font-bold text-gold-sheen">← Volver al inicio</a>
          <h1 className="text-3xl font-extrabold text-mineral-white">Aviso de Privacidad</h1>
          <p className="text-xs text-silver-sheen">Última actualización: 2026 • KAANVA Consultoría Digital</p>
          <p className="text-sm leading-relaxed">
            Con fundamento en la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) en México,
            KAANVA Consultoría Digital, con domicilio operativo en Heroica Ciudad de Tlaxiaco, Oaxaca, informa que los datos recabados
            (nombre, teléfono WhatsApp, empresa y sector) se utilizan exclusivamente para elaborar diagnósticos comerciales, cotizaciones
            y seguimiento de servicios solicitados.
          </p>
          <p className="text-sm leading-relaxed">
            No vendemos ni transferimos sus datos a terceros. Usted puede ejercer sus derechos ARCO (Acceso, Rectificación, Cancelación
            u Oposición) enviando un correo electrónico a <strong className="text-mineral-white">kaanvamx@gmail.com</strong>.
          </p>
        </div>
      </main>
    );
  }  