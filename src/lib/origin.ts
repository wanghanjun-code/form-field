export function isAllowedOrigin(
  origin: string | null,
  requestUrl: string,
  host: string | null,
  configuredSite?: string
) {
  if (!origin) return true; // Non-browser clients still pass schema and rate-limit checks.
  try {
    const source = new URL(origin);
    if (!['http:', 'https:'].includes(source.protocol) || source.origin !== origin) return false;
    return (
      source.origin === new URL(requestUrl).origin ||
      source.origin === configuredSite ||
      source.host === host
    );
  } catch {
    return false;
  }
}
