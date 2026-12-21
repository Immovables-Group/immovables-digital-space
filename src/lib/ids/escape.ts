/** Escape a value for safe insertion into email HTML. */
export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Single-line text for email subjects and headers. */
export function headerSafe(value: unknown, max = 120): string {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

/** Escape every string field (and join string arrays) of a submitted form. */
export function escapeFields<T extends object>(input: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries((input || {}) as Record<string, unknown>)) {
    if (typeof value === 'string') out[key] = escapeHtml(value);
    else if (Array.isArray(value) && value.every((v) => typeof v === 'string')) out[key] = value.map(escapeHtml);
    else out[key] = value;
  }
  return out as T;
}

/** Only allow http(s) links in emails. */
export function safeUrl(value: unknown): string {
  const v = String(value ?? '').trim();
  return /^https?:\/\//i.test(v) ? v : '';
}
