import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { createHmac } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Inquiry } from './inquiry';
import { findProduct, isDemoCatalog } from './catalog';
import { estimate } from './pricing';

export class InboxUnavailable extends Error {}
export class TooManyInquiries extends Error {}
export async function storeInquiry(inquiry: Inquiry, ip: string) {
  const product = findProduct(inquiry.productSlug)!;
  const { website, ...details } = inquiry;
  const payload = {
    ...details,
    sku: product.sku,
    createdAt: new Date().toISOString(),
    isDemo: isDemoCatalog,
    estimate:
      inquiry.intent === 'bulk' ? estimate(product, inquiry.quantity, inquiry.technique) : null,
  };
  const url = process.env.SUPABASE_URL,
    key = process.env.SUPABASE_SECRET_KEY;
  if (url && key) {
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const fingerprint = createHmac('sha256', key).update(ip).digest('hex');
    const { error } = await db.rpc('submit_inquiry', {
      p_id: inquiry.requestId,
      p_payload: payload,
      p_fingerprint: fingerprint,
    });
    if (error) {
      if (error.message.includes('RATE_LIMITED')) throw new TooManyInquiries();
      throw new InboxUnavailable('The connected inbox could not save this enquiry.');
    }
    return { id: inquiry.requestId, mode: 'connected' };
  }
  const localEnabled =
    !process.env.VERCEL &&
    (process.env.LOCAL_INQUIRY_STORAGE === 'true' ||
      (process.env.NODE_ENV === 'development' && process.env.LOCAL_INQUIRY_STORAGE !== 'false'));
  if (!localEnabled)
    throw new InboxUnavailable(
      'The enquiry inbox is not connected yet. Please download your estimate and try again later.'
    );
  const folder = path.join(process.cwd(), '.data', 'inquiries');
  await mkdir(folder, { recursive: true, mode: 0o700 });
  try {
    await writeFile(
      path.join(folder, `${inquiry.requestId}.json`),
      JSON.stringify(payload, null, 2),
      { encoding: 'utf8', flag: 'wx', mode: 0o600 }
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
  }
  return { id: inquiry.requestId, mode: 'local' };
}
