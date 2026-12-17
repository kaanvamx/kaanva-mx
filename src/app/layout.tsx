import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const schemaLocalJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "KAANVA.MX | Consultoría Digital",
  url: "https://vercel.app",
  logo: "https://vercel.app",
  image: "https://vercel.app",
  description:
    "Consultoría digital en la Región Mixteca de Oaxaca: diseño web de alto rendimiento, catálogos automatizados, CRM por WhatsApp e identidad de marca.",
  email: "kaanvamx@gmail.com",
  telephone: "+529531285659",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Oaxaca",
    addressLocality: "Región Mixteca",
    addressCountry: "MX",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Región Mixteca, Oaxaca" },
    { "@type": "AdministrativeArea", name: "Oaxaca, México" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vercel.app"),
  title: "KAANVA.MX | Consultoría Digital, Sitios Web y Automatización en Oaxaca",
  description:
    "Hablamos claro, generamos resultados. Modernizamos empresas, hoteles, comercios e inmobiliarias en Oaxaca y la Región Mixteca con sitios web rápidos, CRM y automatización.",
  keywords: [
    "consultoría digital Oaxaca",
    "diseño web Oaxaca",
    "páginas web Región Mixteca de Oaxaca",
    "automatización WhatsApp CRM",
    "catálogos digitales Oaxaca",
    "KAANVA.MX",
  ],
  alternates: {
    canonical: "https://vercel.app",
  },
  openGraph: {
    title: "KAANVA.MX • Consultoría Digital en Oaxaca",
    description:
      "Transformamos el potencial de tu empresa en sistemas digitales claros y automatizados que convierten visitantes en clientes.",
    url: "https://vercel.app",
    siteName: "KAANVA.MX",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-kaanva.jpg",
        width: 1200,
        height: 630,
        alt: "KAANVA.MX Consultoría Digital Oaxaca",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KAANVA.MX | Consultoría Digital en Oaxaca",
    description: "Sitios web, catálogos automatizados, CRM y estrategia comercial.",
    images: ["/og-kaanva.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-[#05060E] font-sans text-slate-100 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalJsonLd) }}
        />
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}




