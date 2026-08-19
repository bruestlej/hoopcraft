/**
 * Expo Router always tries to open a deep link as a page. Auth callbacks
 * (`hoopcraft://auth/callback?code=…`) are protocol endpoints, not screens,
 * and the host/path parse can also look like `/callback`. Rewrite them to the
 * real `/auth/callback` route so users never hit Unmatched Route.
 */
export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  try {
    const normalized = path.replace('#', '?');
    if (
      normalized.includes('auth/callback') ||
      /(?:\?|&)code=/.test(normalized) ||
      /(?:\?|&)access_token=/.test(normalized)
    ) {
      const queryIndex = normalized.indexOf('?');
      const query = queryIndex >= 0 ? normalized.slice(queryIndex) : '';
      return `/auth/callback${query}`;
    }
    return path;
  } catch {
    return '/';
  }
}
