import test from 'node:test';
import assert from 'node:assert/strict';
import { inquirySchema } from '../src/lib/inquiry';
const valid = {
  requestId: 'd876e89b-dfc9-476d-9f50-15b9ac78e567',
  intent: 'bulk',
  productSlug: 'nfc-tap-stand',
  name: 'Alex Example',
  email: 'alex@example.com',
  company: 'Example Company',
  country: 'United States',
  postalCode: '78701',
  quantity: 500,
  color: 'Forest',
  technique: 'screen',
  logo: null,
  notes: 'Test enquiry',
  consent: true,
  website: '',
};
test('accepts valid bulk and sample requests', () => {
  assert.equal(inquirySchema.safeParse(valid).success, true);
  assert.equal(inquirySchema.safeParse({ ...valid, intent: 'sample', quantity: 1 }).success, true);
});
test('rejects spoofed catalog fields, missing consent and invalid quantities', () => {
  for (const patch of [
    { productSlug: 'unknown' },
    { color: 'fake' },
    { technique: 'unknown' },
    { email: 'wrong' },
    { consent: false },
    { quantity: 99 },
    { quantity: 100.5 },
    { quantity: 100001 },
    { requestId: '../escape' },
  ])
    assert.equal(
      inquirySchema.safeParse({ ...valid, ...patch }).success,
      false,
      JSON.stringify(patch)
    );
  assert.equal(
    inquirySchema.safeParse({ ...valid, intent: 'sample', quantity: 11 }).success,
    false
  );
});
test('client-provided prices are stripped', () => {
  const parsed = inquirySchema.parse({ ...valid, subtotalCents: 1, unitCents: 1 });
  assert.equal('subtotalCents' in parsed, false);
  assert.equal('unitCents' in parsed, false);
});
test('only rasterized PNG artwork is accepted into an enquiry', () => {
  assert.equal(
    inquirySchema.safeParse({
      ...valid,
      logo: { dataUrl: 'data:image/svg+xml,<svg/>', x: 300, y: 280, size: 100 },
    }).success,
    false
  );
  assert.equal(
    inquirySchema.safeParse({
      ...valid,
      logo: { dataUrl: 'https://evil.example/logo.png', x: 300, y: 280, size: 100 },
    }).success,
    false
  );
});
