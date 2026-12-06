'use client';
import { useRef, useState } from 'react';
import {
  Upload,
  Download,
  Check,
  RotateCcw,
  Move,
  X,
  LoaderCircle,
  Minus,
  Plus,
  MessageCircle,
} from 'lucide-react';
import { Product, Technique, techniques, money, isDemoCatalog } from '@/lib/catalog';
import { estimate } from '@/lib/pricing';
import { prepareLogo, renderMockup } from '@/lib/logo';
import { ProductArt, Logo } from './product-art';
import { InquiryDialog } from './inquiry-dialog';

export function Customizer({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [technique, setTechnique] = useState<Technique>('screen');
  const [quantity, setQuantity] = useState(String(product.moq));
  const [logo, setLogo] = useState<Logo | null>(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [dialog, setDialog] = useState<'bulk' | 'sample' | null>(null);
  const artRef = useRef<SVGSVGElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragOffset = useRef<{ x: number; y: number } | null>(null);
  const q = Number(quantity);
  let quote: ReturnType<typeof estimate> | null = null;
  try {
    quote = estimate(product, q, technique);
  } catch {}
  const origin = {
    x: product.kind === 'nfc' ? 297 : product.kind === 'dock' ? 296 : 300,
    y: product.kind === 'nfc' ? 280 : product.kind === 'dock' ? 232 : 308,
  };
  const maxSize = product.kind === 'nfc' ? 130 : product.kind === 'dock' ? 86 : 50;
  function clampLogo(next: Logo) {
    const bounds =
      product.kind === 'nfc'
        ? { left: 222, right: 372, top: 215, bottom: 350 }
        : product.kind === 'dock'
        ? { left: 222, right: 372, top: 188, bottom: 278 }
        : { left: 228, right: 372, top: 280, bottom: 336 };
    return {
      ...next,
      x: Math.max(bounds.left + next.size / 2, Math.min(bounds.right - next.size / 2, next.x)),
      y: Math.max(bounds.top + next.size / 2, Math.min(bounds.bottom - next.size / 2, next.y)),
    };
  }
  async function upload(file?: File) {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const dataUrl = await prepareLogo(file);
      setLogo({ ...origin, size: Math.min(100, maxSize), dataUrl });
      setFileName(file.name);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to read this file.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * 600) / rect.width,
      y: ((e.clientY - rect.top) * 600) / rect.height,
    };
  }
  async function download() {
    if (!quote || !artRef.current) return;
    setWorking(true);
    setError('');
    try {
      const mockup = await renderMockup(artRef.current);
      const { createQuotePdf } = await import('@/lib/quote-pdf');
      createQuotePdf({ product, quantity: q, technique, color: color.name, mockup }).save(
        `form-field-${product.slug}-${q}-estimate.pdf`
      );
    } catch {
      setError('The PDF could not be generated. Please try again.');
    } finally {
      setWorking(false);
    }
  }
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  return (
    <>
      <div className="studio-layout" id="studio">
        <div className="preview-column">
          <div className="studio-preview">
            <div className="preview-top">
              <span>THE LOGO STUDIO</span>
              <span>{color.name.toUpperCase()}</span>
            </div>
            <ProductArt
              ref={artRef}
              kind={product.kind}
              color={color.hex}
              logo={logo}
              technique={technique}
              showArea={!!logo}
              className={logo ? 'draggable-art' : ''}
              onPointerDown={(e) => {
                if (!logo) return;
                const p = point(e);
                if (
                  Math.abs(p.x - logo.x) > logo.size / 2 + 10 ||
                  Math.abs(p.y - logo.y) > logo.size / 2 + 10
                )
                  return;
                dragOffset.current = { x: p.x - logo.x, y: p.y - logo.y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!logo || !dragOffset.current) return;
                const p = point(e);
                setLogo(
                  clampLogo({
                    ...logo,
                    x: p.x - dragOffset.current.x,
                    y: p.y - dragOffset.current.y,
                  })
                );
              }}
              onPointerUp={() => {
                dragOffset.current = null;
              }}
              onPointerCancel={() => {
                dragOffset.current = null;
              }}
            />
            <div className="preview-bottom">
              <span>
                {logo ? (
                  <>
                    <Move size={15} /> Drag your logo to position
                  </>
                ) : (
                  <>
                    <Upload size={15} /> Your brand belongs here
                  </>
                )}
              </span>
              <button
                type="button"
                className="icon-button"
                title="Reset design"
                aria-label="Reset design"
                onClick={() => {
                  setLogo(null);
                  setFileName('');
                  setColor(product.colors[0]);
                  setTechnique('screen');
                  setError('');
                }}
              >
                <RotateCcw size={17} />
              </button>
            </div>
          </div>
          <p className="preview-note">
            Concept visualization. Colors, print placement and finish are approximate; confirm on a
            physical sample.
          </p>
          <div className="product-details">
            <h3>A little more detail.</h3>
            <p>{product.description}</p>
            <dl>
              {product.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="config-column">
          <div className="eyebrow">{product.category}</div>
          <h1>{product.name}</h1>
          <p className="product-subtitle">{product.tagline}</p>
          <div className="product-price">
            From {money(product.tiers.at(-1)!.unitCents)} <span>/ unit · before branding</span>
          </div>
          <div className="product-labels">
            <span>MOQ {product.moq} units</span>
            <span>{isDemoCatalog ? 'Illustrative pricing' : 'USD estimates'}</span>
          </div>
          <div className="config-group">
            <div className="control-heading">
              <label>Choose your color</label>
              <span>{color.name}</span>
            </div>
            <div className="color-options">
              {product.colors.map((c) => (
                <button
                  type="button"
                  key={c.name}
                  aria-label={`Select ${c.name}`}
                  aria-pressed={c.name === color.name}
                  title={c.name}
                  style={{ background: c.hex }}
                  className={c.name === color.name ? 'active' : ''}
                  onClick={() => setColor(c)}
                >
                  {c.name === color.name && (
                    <Check size={18} color={c.name === 'Chalk' ? '#234537' : '#fff'} />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="config-group">
            <div className="control-heading">
              <label htmlFor="logo-upload">Add your logo</label>
              <span>Optional</span>
            </div>
            <input
              ref={inputRef}
              id="logo-upload"
              className="sr-only"
              type="file"
              accept="image/png,image/svg+xml"
              onChange={(e) => upload(e.target.files?.[0])}
            />
            <button
              type="button"
              className="upload-zone"
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                upload(e.dataTransfer.files[0]);
              }}
              disabled={uploading}
            >
              {uploading ? <LoaderCircle size={22} className="spin" /> : <Upload size={22} />}
              <strong>
                {uploading ? 'Preparing your logo…' : logo ? fileName : 'Upload or drop your logo'}
              </strong>
              <span>PNG or simple SVG · up to 2 MB</span>
            </button>
            {logo && (
              <div className="logo-controls">
                <label>
                  Logo size
                  <input
                    aria-label="Logo size"
                    type="range"
                    min="30"
                    max={maxSize}
                    value={logo.size}
                    onChange={(e) => setLogo(clampLogo({ ...logo, size: Number(e.target.value) }))}
                  />
                </label>
                <div className="position-controls">
                  <label>
                    Horizontal
                    <input
                      aria-label="Logo horizontal position"
                      type="range"
                      min="222"
                      max="372"
                      value={logo.x}
                      onChange={(e) => setLogo(clampLogo({ ...logo, x: Number(e.target.value) }))}
                    />
                  </label>
                  <label>
                    Vertical
                    <input
                      aria-label="Logo vertical position"
                      type="range"
                      min={product.kind === 'nfc' ? 215 : product.kind === 'dock' ? 188 : 280}
                      max={product.kind === 'nfc' ? 350 : product.kind === 'dock' ? 278 : 336}
                      value={logo.y}
                      onChange={(e) => setLogo(clampLogo({ ...logo, y: Number(e.target.value) }))}
                    />
                  </label>
                </div>
                <button
                  type="button"
                  className="remove-logo"
                  onClick={() => {
                    setLogo(null);
                    setFileName('');
                  }}
                >
                  <X size={14} /> Remove logo
                </button>
              </div>
            )}
          </div>
          <div className="config-group">
            <div className="control-heading">
              <label>Choose a finish</label>
            </div>
            <div className="finish-options">
              {(Object.keys(techniques) as Technique[]).map((key) => (
                <button
                  type="button"
                  key={key}
                  aria-pressed={key === technique}
                  className={key === technique ? 'selected' : ''}
                  onClick={() => setTechnique(key)}
                >
                  <span>
                    {techniques[key].label}
                    {key === technique && <Check size={15} />}
                  </span>
                  <small>+{money(techniques[key].unitCents)} / unit</small>
                </button>
              ))}
            </div>
            <p className="micro-copy">
              Finish compatibility and artwork are subject to sample approval.
            </p>
          </div>
          <div className="config-group">
            <div className="control-heading">
              <label htmlFor="quantity">How many are you thinking?</label>
              <span>Min. {product.moq}</span>
            </div>
            <div className="quantity-row">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="icon-button"
                disabled={!quote || q <= product.moq}
                onClick={() => setQuantity(String(Math.max(product.moq, q - 100)))}
              >
                <Minus size={18} />
              </button>
              <input
                id="quantity"
                type="number"
                min={product.moq}
                max="100000"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                className="icon-button"
                disabled={!quote || q >= 100000}
                onClick={() => setQuantity(String(Math.min(100000, q + 100)))}
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="tier-table">
              {product.tiers.map((tier, i) => (
                <button
                  type="button"
                  key={tier.min}
                  className={
                    quote &&
                    q >= tier.min &&
                    (i === product.tiers.length - 1 || q < product.tiers[i + 1].min)
                      ? 'current'
                      : ''
                  }
                  onClick={() => setQuantity(String(tier.min))}
                >
                  <span>{tier.min.toLocaleString()}+</span>
                  <strong>{money(tier.unitCents)}</strong>
                </button>
              ))}
            </div>
            <span className="micro-copy">
              Base unit prices · select a tier to update your estimate.
            </span>
          </div>
          <div className="estimate-box" aria-live="polite">
            {quote ? (
              <>
                <div>
                  <span>Products + branding</span>
                  <span>
                    {money(quote.unitCents)} × {q.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span>One-time setup</span>
                  <span>{money(quote.setupCents)}</span>
                </div>
                <div className="estimate-total">
                  <span>Estimated subtotal</span>
                  <strong>
                    {money(quote.subtotalCents)}
                    <small> USD</small>
                  </strong>
                </div>
                <p>Freight, duties & taxes are not included.</p>
              </>
            ) : (
              <p role="alert">Enter a whole quantity from {product.moq} to 100,000.</p>
            )}
          </div>
          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}
          <button
            type="button"
            className="button dark full"
            disabled={!quote}
            onClick={() => setDialog('bulk')}
          >
            Request a tailored quote
          </button>
          <div className="secondary-actions">
            <button type="button" onClick={download} disabled={!quote || working}>
              {working ? <LoaderCircle size={16} className="spin" /> : <Download size={16} />}{' '}
              {working ? 'Preparing PDF…' : 'Download estimate'}
            </button>
            <button type="button" onClick={() => setDialog('sample')}>
              Request a sample
            </button>
          </div>
          {whatsapp && /^\d{8,15}$/.test(whatsapp) && (
            <a
              className="whatsapp-link"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                `Hi, I am interested in ${q} units of ${product.name}, ${color.name}, ${techniques[technique].label}. Please confirm a formal quote.`
              )}`}
            >
              <MessageCircle size={16} /> Talk on WhatsApp
            </a>
          )}
          <p className="config-disclaimer">
            A starting point for your project, not a binding offer. Final pricing, availability and
            delivery are confirmed in writing.
          </p>
        </div>
      </div>
      <InquiryDialog
        open={!!dialog}
        onClose={() => setDialog(null)}
        product={product}
        quantity={quote ? q : product.moq}
        color={color.name}
        technique={technique}
        logo={logo}
        intent={dialog || 'bulk'}
      />
    </>
  );
}
