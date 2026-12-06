export type ProductKind = 'nfc' | 'dock' | 'cable';
export type Technique = 'screen' | 'laser';
export type Product = {
  slug: string;
  sku: string;
  name: string;
  category: string;
  kind: ProductKind;
  tagline: string;
  description: string;
  moq: number;
  tiers: { min: number; unitCents: number }[];
  colors: { name: string; hex: string }[];
  specs: { label: string; value: string }[];
};
export const products: Product[] = [
  {
    slug: 'nfc-tap-stand',
    sku: 'FF-NFC-01',
    name: 'The Tap Stand',
    category: 'NFC CONNECTIONS',
    kind: 'nfc',
    tagline: 'A small tap. A new connection.',
    description:
      'Bring a menu, contact page or brand story to the counter. A customizable desktop NFC stand with a clean, generous space for your identity.',
    moq: 100,
    tiers: [
      { min: 100, unitCents: 680 },
      { min: 300, unitCents: 590 },
      { min: 500, unitCents: 530 },
      { min: 1000, unitCents: 480 },
    ],
    colors: [
      { name: 'Forest', hex: '#355c4d' },
      { name: 'Chalk', hex: '#e4e3db' },
      { name: 'Graphite', hex: '#3b4044' },
      { name: 'Clay', hex: '#c4826a' },
    ],
    specs: [
      { label: 'Concept material', value: 'ABS shell with weighted base' },
      { label: 'Concept dimensions', value: '100 × 65 × 125 mm' },
      { label: 'NFC specification', value: 'Chip and compatibility to be confirmed' },
      { label: 'Branding area', value: 'Approx. 50 × 50 mm' },
      { label: 'Application', value: 'Countertops, reception and events' },
      { label: 'Certification', value: 'Supplier documentation pending' },
    ],
  },
  {
    slug: 'magnetic-desk-stand',
    sku: 'FF-MAG-01',
    name: 'The Mag Stand',
    category: 'DESK ESSENTIALS',
    kind: 'dock',
    tagline: 'A better place for your phone.',
    description:
      'A sculptural magnetic phone stand for a considered workspace. This concept is a passive holder; it does not include wireless charging.',
    moq: 100,
    tiers: [
      { min: 100, unitCents: 1190 },
      { min: 300, unitCents: 1040 },
      { min: 500, unitCents: 960 },
      { min: 1000, unitCents: 890 },
    ],
    colors: [
      { name: 'Graphite', hex: '#3b4044' },
      { name: 'Chalk', hex: '#e4e3db' },
      { name: 'Forest', hex: '#355c4d' },
    ],
    specs: [
      { label: 'Concept material', value: 'Aluminum alloy' },
      { label: 'Concept dimensions', value: '95 × 95 × 145 mm' },
      { label: 'Function', value: 'Passive magnetic holder; no charging' },
      { label: 'Compatibility', value: 'Magnetic phone case; sample verification needed' },
      { label: 'Branding area', value: 'Approx. 30 × 15 mm' },
      { label: 'Certification', value: 'Supplier documentation pending' },
    ],
  },
  {
    slug: 'everyday-usb-c-cable',
    sku: 'FF-CAB-01',
    name: 'The Everyday Cable',
    category: 'ON THE GO',
    kind: 'cable',
    tagline: 'The everyday, a little more considered.',
    description:
      'A braided USB-C cable concept with a matching branded organizer. A useful addition to welcome kits, team gifts and everyday carry.',
    moq: 200,
    tiers: [
      { min: 200, unitCents: 360 },
      { min: 500, unitCents: 290 },
      { min: 1000, unitCents: 260 },
      { min: 3000, unitCents: 240 },
    ],
    colors: [
      { name: 'Clay', hex: '#c4826a' },
      { name: 'Forest', hex: '#355c4d' },
      { name: 'Graphite', hex: '#3b4044' },
    ],
    specs: [
      { label: 'Concept material', value: 'Braided jacket with silicone organizer' },
      { label: 'Concept length', value: '1 m' },
      { label: 'Connectors', value: 'USB-C to USB-C' },
      { label: 'Power / data rating', value: 'Pending supplier and sample verification' },
      { label: 'Branding area', value: 'Approx. 30 × 10 mm on organizer' },
      { label: 'Certification', value: 'Supplier documentation pending' },
    ],
  },
];
export const techniques: Record<
  Technique,
  { label: string; unitCents: number; setupCents: number }
> = {
  screen: { label: 'Screen print', unitCents: 45, setupCents: 2000 },
  laser: { label: 'Laser engraving', unitCents: 70, setupCents: 3500 },
};
export const isDemoCatalog = process.env.NEXT_PUBLIC_LIVE_CATALOG !== 'true';
export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const money = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
