import { MetadataRoute } from 'next';
import { isDemoCatalog } from '@/lib/catalog';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(isDemoCatalog ? { disallow: '/' } : { allow: '/', disallow: ['/api/'] }),
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/sitemap.xml`,
  };
}
