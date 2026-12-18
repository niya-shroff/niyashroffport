const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/;

/**
 * Returns true when a URL is a safe relative SPA route (starts with "/" but not "//").
 */
export function isSafeInternalPath(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || CONTROL_CHAR_REGEX.test(trimmed)) return false;
  return trimmed.startsWith('/') && !trimmed.startsWith('//');
}

/**
 * Validates external URLs and restricts them to HTTPS (or mailto: when enabled).
 * Returns null for insecure http:, javascript:, data:, or malformed URLs.
 */
export function sanitizeExternalUrl(
  url: unknown,
  options: { allowMailto?: boolean } = {}
): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed || CONTROL_CHAR_REGEX.test(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    if (options.allowMailto && parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Opens an external HTTPS URL safely in a new tab with noopener and noreferrer.
 */
export function openSafeExternalUrl(url: unknown): boolean {
  const safeUrl = sanitizeExternalUrl(url);
  if (!safeUrl) return false;
  window.open(safeUrl, '_blank', 'noopener,noreferrer');
  return true;
}
