import { NextResponse } from 'next/server';
import { inquirySchema } from '@/lib/inquiry';
import { isAllowedOrigin } from '@/lib/origin';
import { storeInquiry, InboxUnavailable, TooManyInquiries } from '@/lib/store-inquiry';

export const runtime = 'nodejs';
const rateBuckets = new Map<string, { count: number; until: number }>();
const MAX_BYTES = 1000000;
function reply(body: unknown, status: number, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...extra } });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (
    !isAllowedOrigin(
      origin,
      request.url,
      request.headers.get('host'),
      process.env.NEXT_PUBLIC_SITE_URL
    )
  )
    return reply({ error: 'This form must be submitted from the storefront.' }, 403);
  if (!request.headers.get('content-type')?.includes('application/json'))
    return reply({ error: 'Expected a JSON request.' }, 415);
  if (Number(request.headers.get('content-length') || 0) > MAX_BYTES)
    return reply({ error: 'Your enquiry is too large. Use a smaller logo.' }, 413);
  const ip = (
    request.headers.get('x-vercel-forwarded-for') ||
    request.headers.get('x-forwarded-for') ||
    'local'
  )
    .split(',')[0]
    .trim();
  const now = Date.now();
  for (const [key, bucket] of rateBuckets) {
    if (bucket.until <= now) rateBuckets.delete(key);
  }
  if (rateBuckets.size >= 5000 && !rateBuckets.has(ip))
    return reply({ error: 'Please try again shortly.' }, 429, { 'Retry-After': '60' });
  const bucket = rateBuckets.get(ip) || { count: 0, until: now + 60000 };
  if (bucket.count >= 10)
    return reply({ error: 'Too many attempts. Please wait a minute.' }, 429, {
      'Retry-After': '60',
    });
  bucket.count++;
  rateBuckets.set(ip, bucket);
  let json: unknown;
  try {
    if (!request.body) return reply({ error: 'Your enquiry is empty.' }, 400);
    const reader = request.body.getReader();
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return reply({ error: 'Your enquiry is too large. Use a smaller logo.' }, 413);
      }
      chunks.push(value);
    }
    json = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return reply({ error: 'Your enquiry could not be read. Please try again.' }, 400);
  }
  const parsed = inquirySchema.safeParse(json);
  if (!parsed.success)
    return reply(
      { error: parsed.error.issues[0]?.message || 'Please check your enquiry details.' },
      400
    );
  if (parsed.data.website) return reply({ error: 'This request could not be accepted.' }, 400);
  try {
    return reply(await storeInquiry(parsed.data, ip), 201);
  } catch (error) {
    if (error instanceof TooManyInquiries)
      return reply(
        { error: 'You have sent several enquiries. Please try again in 15 minutes.' },
        429,
        { 'Retry-After': '900' }
      );
    if (error instanceof InboxUnavailable)
      return reply(
        { error: error.message || 'The enquiry inbox is unavailable. Please try again later.' },
        503
      );
    // Never log the payload, email or artwork.
    console.error('Inquiry storage failed');
    return reply(
      { error: 'We could not save your enquiry. Your request has not been confirmed.' },
      500
    );
  }
}
