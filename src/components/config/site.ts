export type SeccionId =
  | "inicio"
  | "servicios"
  | "auditoria"
  | "planes"
  | "nosotros"
  | "contacto";

export const SITE_CONFIG = {
  nombre: "KAANVA.MX",
  eslogan: "Somos el elemento que transforma tu marca",
  whatsappNumero: "5219531285659",
  whatsappDisplay: "+52 953 128 5659",
  correo: "kaanvamx@gmail.com",
  email: "kaanvamx@gmail.com",
  ubicacion: "Región Mixteca de Oaxaca, México",
  horario: "Lunes a Viernes, 9:00 a 18:00 hrs.",
  waLink: (texto: string) =>
    ["https://wa.me", "5219531285659"].join("/") + "?text=" + encodeURIComponent(texto),
  menuNavegacion: [
    { id: "inicio" as SeccionId, label: "Inicio" },
    { id: "servicios" as SeccionId, label: "Servicios" },
    { id: "auditoria" as SeccionId, label: "Auditoría 5 Días" },
    { id: "planes" as SeccionId, label: "Planes" },
    { id: "nosotros" as SeccionId, label: "Nosotros" },
    { id: "contacto" as SeccionId, label: "Contacto" },
  ],
  sectoresFormulario: [
    "Turismo y Hospitalidad",
    "Bienes Raíces y Construcción",
    "Productos Regionales / Agroindustria / Mezcal",
    "Comercio Local y Servicios Profesionales",
    "Otro sector",
  ],
  casosReales: [
    {
      nombre: "Punto Gráfico",
      url: ["https://tinyurl.com", "puntografico"].join("/"),
      logo: "/brand/cliente-puntografico.png",
    },
    {
      nombre: "Veeñuusavi Bienes Raíces",
      url: ["https://", "veenuusavi-web", ".vercel.app/"].join(""),
      logo: "/brand/cliente-veenuusavi.png",
    },
    {
      nombre: "Ruta de Hongos Mixteca",
      url: ["https://", "rutadehongosmixteca", ".com.mx/"].join(""),
      logo: "/brand/cliente-hongos.png",
    },
    {
      nombre: "Nu'u México",
      url: ["https://", "nuumexico", ".mitienda" + "nube.com"].join(""),
      logo: "/brand/cliente-nuu.png",
    },
  ],
};



