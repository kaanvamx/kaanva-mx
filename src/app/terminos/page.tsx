export default function TerminosPage() {
    return (
      <main className="min-h-screen bg-[#0C0F12] px-6 py-20 text-slate-300">
        <div className="relative z-10 mx-auto max-w-3xl space-y-4">
          <a href="/" className="text-xs font-bold text-gold-sheen">← Volver al inicio</a>
          <h1 className="text-3xl font-extrabold text-mineral-white">Términos y Condiciones</h1>
          <p className="text-sm leading-relaxed">
            1. Todos los proyectos de desarrollo web y sistemas digitales requieren un 50 % de anticipo para iniciar y 50 % contra entrega antes de la liberación en el dominio definitivo del cliente.
          </p>
          <p className="text-sm leading-relaxed">
            2. El Diagnóstico Ejecutivo de 5 días ($3,500 MXN) es 100 % bonificable al contratar el Nivel 02 (Sistema Digital de Ventas) dentro de los 15 días naturales posteriores a la entrega del reporte.
          </p>
          <p className="text-sm leading-relaxed">
            3. Una vez liquidado el proyecto, el cliente conserva la titularidad total sobre su código fuente, dominio y bases de datos.
          </p>
        </div>
      </main>
    );
  }
  