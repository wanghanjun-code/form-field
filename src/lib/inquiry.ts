import { z } from 'zod';
import { findProduct } from './catalog';
export const inquirySchema = z
  .object({
    requestId: z.string().uuid(),
    intent: z.enum(['bulk', 'sample']),
    productSlug: z.string().max(80),
    name: z.string().trim().min(2).max(100),
    email: z.email().max(254),
    company: z.string().trim().min(2).max(160),
    country: z.string().trim().min(2).max(100),
    postalCode: z.string().trim().min(2).max(20),
    quantity: z.number().int().min(1).max(100000),
    color: z.string().max(30),
    technique: z.enum(['screen', 'laser']),
    logo: z
      .object({
        dataUrl: z
          .string()
          .max(900000)
          .regex(/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/),
        x: z.number().min(0).max(600),
        y: z.number().min(0).max(600),
        size: z.number().min(30).max(160),
      })
      .nullable(),
    notes: z.string().trim().max(2000),
    consent: z.literal(true),
    website: z.string().max(200).optional(),
  })
  .superRefine((v, ctx) => {
    const product = findProduct(v.productSlug);
    if (!product)
      ctx.addIssue({ code: 'custom', path: ['productSlug'], message: 'Unknown product.' });
    else {
      if (!product.colors.some((c) => c.name === v.color))
        ctx.addIssue({ code: 'custom', path: ['color'], message: 'Invalid color.' });
      if (v.intent === 'bulk' && v.quantity < product.moq)
        ctx.addIssue({
          code: 'custom',
          path: ['quantity'],
          message: `Minimum order is ${product.moq} units.`,
        });
    }
    if (v.intent === 'sample' && v.quantity > 10)
      ctx.addIssue({ code: 'custom', path: ['quantity'], message: 'Request 1–10 samples.' });
  });
export type Inquiry = z.infer<typeof inquirySchema>;
