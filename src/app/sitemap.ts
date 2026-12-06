import { MetadataRoute } from 'next';
import { products, isDemoCatalog } from '@/lib/catalog';
export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemoCatalog) return [];
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return [
    { url: base, priority: 1 },
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, priority: 0.8 })),
  ];
}
