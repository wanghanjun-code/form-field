import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { products, findProduct } from '@/lib/catalog';
import { Customizer } from '@/components/customizer';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = findProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} — Custom branded ${
      p.kind === 'nfc'
        ? 'NFC desktop stand'
        : p.kind === 'dock'
        ? 'magnetic phone stand'
        : 'USB-C cable'
    }`,
    description: p.description,
    alternates: { canonical: `/products/${p.slug}` },
  };
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  return (
    <main id="main" className="page-width product-page">
      <div className="breadcrumbs">
        <Link href="/">Home</Link>
        <ChevronRight size={13} />
        <Link href="/#collection">The collection</Link>
        <ChevronRight size={13} />
        <span>{product.name}</span>
      </div>
      <Customizer key={product.slug} product={product} />
      <section className="product-closing">
        <span className="eyebrow">MADE FOR YOUR EVERYDAY</span>
        <h2>
          Different objects.
          <br />
          <em>The same thoughtful approach.</em>
        </h2>
        <div className="other-products">
          {products
            .filter((p) => p.slug !== product.slug)
            .map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`}>
                <span>{p.category}</span>
                <strong>{p.name}</strong>
                <p>{p.tagline}</p>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
