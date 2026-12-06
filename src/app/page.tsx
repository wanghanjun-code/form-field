import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Check, Radio, Package, Fingerprint, PenTool, MessageSquare, Plus } from 'lucide-react';
import { products, money } from '@/lib/catalog';
import { ProductArt } from '@/components/product-art';

export default async function Home() {
  const t = await getTranslations('Home');
  return (
    <main id="main">
      <section className="hero page-width">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-line" />
            {t('eyebrow')}
          </div>
          <h1>
            {t('title')}
            <br />
            <em>{t('titleAccent')}</em>
          </h1>
          <p>{t('description')}</p>
          <div className="hero-actions">
            <Link href="#collection" className="button dark">
              {t('primary')}
            </Link>
            <Link href="/products/nfc-tap-stand#studio" className="text-link">
              {t('secondary')}
              <span className="link-line" />
            </Link>
          </div>
          <div className="hero-note">
            <span className="mini-icons">
              <Radio size={18} />
              <Fingerprint size={18} />
              <Package size={18} />
            </span>
            <span>Your logo. Your quantities. Your kind of brand.</span>
          </div>
        </div>
        <div className="hero-scene">
          <div className="scene-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="scene-label">THE EVERYDAY, REIMAGINED</span>
          <div className="hero-dock">
            <ProductArt kind="dock" color="#c4826a" />
          </div>
          <div className="hero-nfc">
            <ProductArt kind="nfc" color="#355c4d" />
          </div>
          <div className="scene-tag">
            <Radio size={19} />
            <div>
              One tap. More possibilities.<small>Meet your next brand touchpoint.</small>
            </div>
          </div>
          <span className="scene-caption">NFC TAP STAND / FOREST · CONCEPT RENDER</span>
          <span className="scene-star">✳</span>
        </div>
      </section>
      <div className="benefits page-width">
        <div>
          <Fingerprint />
          <span>
            Made for your identity<small>Explore two branding finishes</small>
          </span>
        </div>
        <div>
          <Package />
          <span>
            Start with a sample<small>See it before your bulk order</small>
          </span>
        </div>
        <div>
          <PenTool />
          <span>
            Try your logo, live<small>From an idea to a visual in minutes</small>
          </span>
        </div>
      </div>
      <section id="collection" className="collection page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow">A LITTLE TECH. A LOT OF POSSIBILITY.</div>
            <h2>
              Good things for
              <br />
              <em>everyday spaces.</em>
            </h2>
          </div>
          <p>
            For reception desks, welcome kits and people
            <br className="desktop-break" /> you want to leave an impression on.
          </p>
        </div>
        <div className="product-grid">
          {products.map((p, i) => (
            <Link href={`/products/${p.slug}`} className="product-card" key={p.slug}>
              <div className={`product-visual product-tone-${i}`}>
                <span className="product-badge">
                  {i === 0
                    ? 'THE CONNECTION STARTER'
                    : i === 1
                    ? 'A DESK, RECONSIDERED'
                    : 'TAKE YOUR BRAND ALONG'}
                </span>
                <ProductArt kind={p.kind} color={p.colors[0].hex} />
                <span className="product-open" aria-hidden="true">
                  <Plus size={20} />
                </span>
              </div>
              <div className="product-meta">
                <span>{p.category}</span>
                <span>MOQ {p.moq}</span>
              </div>
              <div className="product-title">
                <h3>{p.name}</h3>
                <span>from {money(p.tiers.at(-1)!.unitCents)}</span>
              </div>
              <p>{p.tagline}</p>
              <div className="color-dots" aria-label="Available concept colors">
                {p.colors.map((c) => (
                  <i key={c.name} style={{ background: c.hex }} title={c.name} />
                ))}
              </div>
            </Link>
          ))}
        </div>
        <p className="catalog-note">
          Illustrative USD prices for undecorated units at the highest listed quantity tier.
          Branding, freight and taxes are additional.
        </p>
      </section>
      <section className="studio-banner page-width">
        <div className="studio-demo">
          <div className="studio-window">
            <div className="window-toolbar">
              <span />
              <span />
              <span />
              <b>YOUR LOGO STUDIO</b>
            </div>
            <div className="demo-art">
              <ProductArt color="#e4e3db" />
              <div className="demo-selection">
                <span>
                  hello,
                  <br />
                  world.
                </span>
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="window-chip">
              <Check size={15} /> A little more you.
            </div>
          </div>
          <div className="floating-swatch">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="studio-banner-copy">
          <div className="eyebrow">SEE IT BEFORE YOU MAKE IT</div>
          <h2>
            Your brand.
            <br />
            <em>Right at home.</em>
          </h2>
          <p>
            A logo changes everything. Upload yours, find your color and try a finish. Then take
            your idea with you in a personalized estimate.
          </p>
          <Link href="/products/nfc-tap-stand#studio" className="button light">
            Open the logo studio
          </Link>
          <span className="quiet">No account. No commitment. Just possibilities.</span>
        </div>
      </section>
      <section id="process" className="process page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow">FROM FIRST IDEA TO EVERYDAY USE</div>
            <h2>
              A simple way
              <br />
              <em>to make it yours.</em>
            </h2>
          </div>
          <Link href="/products/nfc-tap-stand#studio" className="text-link">
            Let’s start with your idea
            <span className="link-line" />
          </Link>
        </div>
        <div className="process-grid">
          <article>
            <Fingerprint />
            <h3>Find your everyday.</h3>
            <p>
              Choose a useful object, explore the finishes and bring your brand to life in our logo
              studio.
            </p>
          </article>
          <article>
            <MessageSquare />
            <h3>Make a plan together.</h3>
            <p>
              Share your quantities and destination. Confirm artwork, a sample and a fully itemized
              quote.
            </p>
          </article>
          <article>
            <Package />
            <h3>Give it a place.</h3>
            <p>
              Approve your sample before production. Agree on the delivery plan and put your brand
              into the world.
            </p>
          </article>
        </div>
      </section>
      <section id="faq" className="faq page-width">
        <div>
          <div className="eyebrow">THE DETAILS MATTER</div>
          <h2>
            A few good
            <br />
            <em>questions.</em>
          </h2>
          <p>Thoughtful projects begin with clarity.</p>
        </div>
        <div className="faq-list">
          {[
            [
              'Can I see a sample before a bulk order?',
              'Yes. Use “Request a sample” on the product page to share your requirements. Sample availability, decoration, fees and delivery will be confirmed in writing before payment.',
            ],
            [
              'What is the minimum order quantity?',
              'The demo catalog starts at 100 units for stands and 200 units for cables. These are planning examples. Final minimum quantities depend on the supplier, finish and artwork.',
            ],
            [
              'Does the estimate include shipping and taxes?',
              'No. The calculator shows products, branding and setup only. Freight, duties and taxes require a destination postal code, shipment details and an agreed trade term. They are confirmed separately.',
            ],
            [
              'Can you program an NFC stand with my link?',
              'Include your destination URL and intended use in the enquiry. The chip, encoding method, device compatibility and whether the link should be editable must be confirmed on a physical sample.',
            ],
            [
              'Are these products ready to order?',
              'This is a concept storefront with illustrative products and pricing. Specifications, branding compatibility and compliance documentation must be verified with suppliers before any sale.',
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="closing">
        <span className="eyebrow">SOMETHING USEFUL. SOMETHING YOURS.</span>
        <h2>
          Let’s make a little
          <br />
          <em>more connection.</em>
        </h2>
        <Link href="/products/nfc-tap-stand#studio" className="button dark">
          Start your project
        </Link>
      </section>
    </main>
  );
}
