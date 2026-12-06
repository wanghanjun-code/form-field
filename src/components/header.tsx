import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Globe2, Asterisk } from 'lucide-react';
import { isDemoCatalog } from '@/lib/catalog';
export async function Header() {
  const t = await getTranslations('Navigation');
  return (
    <>
      {isDemoCatalog && (
        <div className="demo-bar">
          A work in progress, made tangible. <span>Concept products & illustrative prices.</span>
        </div>
      )}
      <header className="header">
        <Link href="/" className="wordmark" aria-label="Form and Field home">
          <Asterisk size={29} strokeWidth={1.6} /> FORM <span>&</span> FIELD
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#collection">{t('products')}</Link>
          <Link href="/products/nfc-tap-stand#studio">{t('customize')}</Link>
          <Link href="/#process">{t('process')}</Link>
        </nav>
        <div className="header-right">
          <span className="locale">
            <Globe2 size={16} /> EN / USD
          </span>
          <Link className="button small dark" href="/products/nfc-tap-stand#studio">
            {t('quote')}
          </Link>
        </div>
      </header>
    </>
  );
}
