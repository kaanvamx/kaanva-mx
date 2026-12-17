import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vercel.app";
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/privacidad`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/terminos`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
  ];
}
