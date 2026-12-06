'use client';
import { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, LoaderCircle } from 'lucide-react';
import type { Product, Technique } from '@/lib/catalog';
import { techniques } from '@/lib/catalog';
import type { Logo } from './product-art';

export function InquiryDialog({
  open,
  onClose,
  product,
  quantity,
  color,
  technique,
  logo,
  intent,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
  quantity: number;
  color: string;
  technique: Technique;
  logo: Logo | null;
  intent: 'bulk' | 'sample';
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<{ id: string; mode: string } | null>(null);
  const requestId = useRef('');
  useEffect(() => {
    if (open) {
      requestId.current = crypto.randomUUID();
      setReceipt(null);
      setError('');
      ref.current?.showModal();
    } else ref.current?.close();
  }, [open]);
  async function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const fd = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId: requestId.current,
          intent,
          productSlug: product.slug,
          name: fd.get('name'),
          email: fd.get('email'),
          company: fd.get('company'),
          country: fd.get('country'),
          postalCode: fd.get('postalCode'),
          quantity: Number(fd.get('quantity')),
          color,
          technique,
          logo,
          notes: fd.get('notes'),
          consent: fd.get('consent') === 'on',
          website: fd.get('website'),
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || 'We could not save your request. Please try again.');
      setReceipt({ id: data.id, mode: data.mode });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={ref}
      className="inquiry-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current && !busy) onClose();
      }}
    >
      <button
        type="button"
        className="icon-button modal-close"
        onClick={onClose}
        aria-label="Close enquiry"
      >
        <X size={21} />
      </button>
      {receipt ? (
        <div className="receipt">
          <CheckCircle2 size={42} />
          <div className="eyebrow">
            {receipt.mode === 'local' ? 'SAVED ON THIS COMPUTER' : 'REQUEST RECEIVED'}
          </div>
          <h2>{receipt.mode === 'local' ? 'Your demo is saved.' : 'Your project starts here.'}</h2>
          <p>
            {receipt.mode === 'local'
              ? 'This request was stored locally for testing. It has not been sent to a supplier, and no email or payment was triggered.'
              : 'Your request has been saved for review. This is not an order confirmation. Pricing, sample availability and delivery still need to be agreed.'}
          </p>
          <div className="receipt-reference">Reference: {receipt.id}</div>
          <button className="button dark" onClick={onClose}>
            Back to the studio
          </button>
        </div>
      ) : (
        <>
          <div className="eyebrow">LET’S MAKE IT TANGIBLE</div>
          <h2>{intent === 'sample' ? 'Start with a sample.' : 'Tell us about your project.'}</h2>
          <p className="modal-intro">
            {intent === 'sample'
              ? 'Request 1–10 samples. Fees and shipping will be confirmed before payment.'
              : 'Share a few details so your quote can include the right quantities and delivery options.'}
          </p>
          <div className="inquiry-summary">
            <strong>{product.name}</strong>
            <span>
              {color} · {techniques[technique].label}
              {logo ? ' · Logo attached' : ''}
            </span>
          </div>
          <form key={open ? `${intent}-${quantity}` : 'closed'} onSubmit={submit}>
            <div className="form-grid">
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Alex Morgan"
                />
              </label>
              <label>
                Work email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="alex@company.com"
                />
              </label>
              <label>
                Company
                <input
                  name="company"
                  autoComplete="organization"
                  required
                  minLength={2}
                  maxLength={160}
                  placeholder="Your company"
                />
              </label>
              <label>
                {intent === 'sample' ? 'Sample quantity' : 'Order quantity'}
                <input
                  name="quantity"
                  type="number"
                  min={intent === 'sample' ? 1 : product.moq}
                  max={intent === 'sample' ? 10 : 100000}
                  step="1"
                  defaultValue={intent === 'sample' ? 1 : quantity}
                  required
                />
              </label>
              <label>
                Destination country
                <input
                  name="country"
                  autoComplete="country-name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="United States"
                />
              </label>
              <label>
                Postal code
                <input
                  name="postalCode"
                  autoComplete="postal-code"
                  required
                  minLength={2}
                  maxLength={20}
                  placeholder="78701"
                />
              </label>
            </div>
            <label>
              Anything else we should know?
              <textarea
                name="notes"
                rows={3}
                maxLength={2000}
                placeholder="Your timeline, NFC destination URL, packaging or delivery requirements…"
              />
            </label>
            <label className="honey" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="consent">
              <input name="consent" type="checkbox" required />
              <span>
                I agree to have these details and my uploaded logo stored to handle this enquiry.{' '}
                <a href="/privacy" target="_blank" rel="noreferrer">
                  Privacy details
                </a>
              </span>
            </label>
            <p className="form-note">
              This demo saves enquiries to a local or connected inbox. Your confirmation will show
              where it was saved. No email is sent, no order is placed and no payment is taken.
            </p>
            {error && (
              <p role="alert" className="error-message">
                {error}
              </p>
            )}
            <button type="submit" className="button dark full" disabled={busy}>
              {busy ? (
                <>
                  <LoaderCircle size={18} className="spin" />
                  Saving your request…
                </>
              ) : intent === 'sample' ? (
                'Request a sample'
              ) : (
                'Request my quote'
              )}
            </button>
          </form>
        </>
      )}
    </dialog>
  );
}
