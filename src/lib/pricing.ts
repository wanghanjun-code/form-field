import { Product, Technique, techniques } from './catalog';

// Integer cents are used on both the client and server. Freight/tax are never guessed.
export function estimate(product: Product, quantity: number, technique: Technique) {
  if (!Number.isSafeInteger(quantity) || quantity < product.moq || quantity > 100000) {
    throw new Error(`Enter a whole quantity between ${product.moq} and 100,000.`);
  }
  const tier = [...product.tiers].reverse().find((t) => quantity >= t.min)!;
  const branding = techniques[technique];
  if (!branding) throw new Error('Choose a valid branding method.');
  const unitCents = tier.unitCents + branding.unitCents;
  return {
    quantity,
    baseUnitCents: tier.unitCents,
    brandingUnitCents: branding.unitCents,
    unitCents,
    setupCents: branding.setupCents,
    subtotalCents: quantity * unitCents + branding.setupCents,
    shippingCents: null,
    taxCents: null,
    currency: 'USD' as const,
  };
}
