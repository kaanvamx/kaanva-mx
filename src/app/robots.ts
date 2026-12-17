// Archivo 1: src/app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://kaanva-mx.vercel.app';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/privacidad', '/terminos'],
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}


