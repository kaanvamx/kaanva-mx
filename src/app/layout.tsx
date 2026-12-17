import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['600', '700', '800'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kaanva-mx.vercel.app'),
  title: 'KAANVA.mx | Consultoría Digital, Sitios Web y Estrategia en Oaxaca',
  description:
    'Hablamos claro, generamos resultados. Modernizamos y automatizamos empresas, hoteles e inmobiliarias en Oaxaca con sitios web rápidos, CRM y estrategia comercial.',
  keywords: [
    'consultoría digital Oaxaca',
    'diseño web Oaxaca',
    'páginas web Región Mixteca de Oaxaca',
    'automatización WhatsApp CRM',
    'marketing digital Oaxaca',
    'KAANVA',
  ],
  openGraph: {
    title: 'KAANVA Consultoría Digital • Estrategia Global, Identidad Oaxaqueña',
    description:
      'Transformamos el potencial de tu empresa en sistemas digitales claros y automatizados que convierten visitantes en clientes.',
    url: 'https://kaanva-mx.vercel.app',
    siteName: 'KAANVA.mx',
    locale: 'es_MX',
    type: 'website',
    images: [
      {
        url: '/og-kaanva.png',
        width: 1200,
        height: 630,
        alt: 'KAANVA Consultoría Digital Oaxaca',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KAANVA.mx | Consultoría Digital en Oaxaca',
    description: 'Sitios web, catálogos automatizados, CRM y estrategia comercial.',
    images: ['/og-kaanva.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-[#0C0F12] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

