import { jsPDF } from 'jspdf';
import { Product, Technique, money, techniques, isDemoCatalog } from './catalog';
import { estimate } from './pricing';

export function createQuotePdf(input: {
  product: Product;
  quantity: number;
  technique: Technique;
  color: string;
  mockup?: string;
  date?: Date;
}) {
  const { product, quantity, technique, color, mockup } = input;
  const quote = estimate(product, quantity, technique);
  const pdf = new jsPDF();
  const date = input.date || new Date();
  pdf.setFillColor(25, 58, 47);
  pdf.rect(0, 0, 210, 49, 'F');
  pdf.setTextColor(245, 247, 239);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(19);
  pdf.text('FORM & FIELD', 18, 22);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text('YOUR BRAND. MADE TANGIBLE.', 18, 34);
  pdf.setFontSize(10);
  pdf.text(date.toISOString().slice(0, 10), 192, 22, { align: 'right' });
  pdf.setTextColor(29, 49, 40);
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Your project estimate', 18, 66);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(98, 108, 100);
  pdf.text(
    isDemoCatalog
      ? 'DEMO PRICING - NON-BINDING - NOT A PROFORMA INVOICE'
      : 'NON-BINDING ESTIMATE - NOT A PROFORMA INVOICE',
    18,
    75
  );
  if (mockup) pdf.addImage(mockup, 'PNG', 18, 85, 79, 79);
  pdf.setTextColor(29, 49, 40);
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text(product.name, 107, 97);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  [
    `SKU: ${product.sku}`,
    `Color: ${color}`,
    `Branding: ${techniques[technique].label}`,
    `Quantity: ${quantity.toLocaleString('en-US')} units`,
  ].forEach((v, i) => pdf.text(v, 107, 109 + i * 9));
  pdf.setTextColor(98, 108, 100);
  pdf.setFontSize(9);
  pdf.text(
    pdf.splitTextToSize(
      'Concept visualization only. Final artwork and finish require sample approval.',
      83
    ),
    107,
    150
  );
  pdf.setFillColor(238, 242, 236);
  pdf.rect(18, 175, 174, 11, 'F');
  pdf.setTextColor(29, 49, 40);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text('ESTIMATE BREAKDOWN', 22, 182);
  const rows = [
    [
      'Products',
      `${quantity} x ${money(quote.baseUnitCents)}`,
      money(quantity * quote.baseUnitCents),
    ],
    [
      'Branding',
      `${quantity} x ${money(quote.brandingUnitCents)}`,
      money(quantity * quote.brandingUnitCents),
    ],
    ['One-time setup', '', money(quote.setupCents)],
    ['Freight, duties and taxes', '', 'Not included'],
  ];
  pdf.setFont('helvetica', 'normal');
  rows.forEach((row, i) => {
    const y = 197 + i * 10;
    pdf.text(row[0], 22, y);
    pdf.text(row[1], 100, y);
    pdf.text(row[2], 188, y, { align: 'right' });
  });
  pdf.setDrawColor(204, 214, 201);
  pdf.line(18, 233, 192, 233);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(13);
  pdf.text('Estimated goods subtotal', 22, 244);
  pdf.text(`${money(quote.subtotalCents)} USD`, 188, 244, { align: 'right' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(98, 108, 100);
  pdf.text(
    pdf.splitTextToSize(
      'Shipping, taxes, availability, branding compatibility and lead times must be confirmed in a formal quotation. This document is not an order, invoice or payment request.',
      174
    ),
    18,
    259
  );
  pdf.setFontSize(8);
  pdf.text('FORM & FIELD / PROJECT STUDIO', 18, 285);
  pdf.text('1 / 1', 192, 285, { align: 'right' });
  return pdf;
}
