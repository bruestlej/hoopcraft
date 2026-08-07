/**
 * Parse API_CORS_ORIGIN into a Fastify CORS `origin` option.
 *
 * - unset / `*` / `true` → allow all (convenient for local; avoid in production)
 * - comma-separated list → allowlist; requests with no Origin (native apps, curl) are allowed
 */
export function resolveCorsOrigin(
  raw: string | undefined,
): boolean | string[] | ((origin: string | undefined) => Promise<boolean>) {
  const value = (raw ?? '').trim();

  if (!value || value === '*' || value.toLowerCase() === 'true') {
    if (process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production') {
      console.warn(
        '[hoopcraft-api] API_CORS_ORIGIN is open (*). Set a comma-separated allowlist for production browsers.',
      );
    }
    return true;
  }

  if (value.toLowerCase() === 'false') {
    return false;
  }

  const allowed = value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return async (origin) => {
    // Native React Native / Expo Go and server-to-server usually send no Origin.
    if (!origin) return true;
    return allowed.includes(origin);
  };
}
