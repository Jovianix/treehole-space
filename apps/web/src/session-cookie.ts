const SESSION_COOKIE_NAME = 'treehole_session';
// Cookies have no literal "never expires" value. Use the largest broadly
// supported signed 32-bit Max-Age; browsers may still apply a shorter cap.
const SESSION_COOKIE_MAX_AGE_SECONDS = 2_147_483_647;

/** Read the token from the browser-owned, JavaScript-readable session cookie. */
export function loadSessionToken(): string | null {
  if (typeof document === 'undefined') {
    return null;
  }

  return parseSessionCookie(document.cookie);
}

export function saveSessionToken(token: string): void {
  const normalizedToken = token.trim();
  if (!normalizedToken) {
    throw new Error('session token must not be empty');
  }

  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = buildSessionCookie(normalizedToken, isSecureContext());
}

export function clearSessionToken(): void {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = buildClearingCookie(isSecureContext());
}

export function parseSessionCookie(cookieHeader: string): string | null {
  for (const cookie of cookieHeader.split(';')) {
    const separator = cookie.indexOf('=');
    if (separator < 0 || cookie.slice(0, separator).trim() !== SESSION_COOKIE_NAME) {
      continue;
    }

    const encodedValue = cookie.slice(separator + 1).trim();
    if (!encodedValue) {
      return null;
    }

    try {
      const value = decodeURIComponent(encodedValue);
      return value || null;
    } catch {
      return null;
    }
  }

  return null;
}

export function buildSessionCookie(token: string, secure: boolean): string {
  const attributes = ['Path=/', `Max-Age=${SESSION_COOKIE_MAX_AGE_SECONDS}`, 'SameSite=Lax'];
  if (secure) {
    attributes.push('Secure');
  }

  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; ${attributes.join('; ')}`;
}

export function buildClearingCookie(secure: boolean): string {
  const attributes = ['Path=/', 'Max-Age=0', 'SameSite=Lax'];
  if (secure) {
    attributes.push('Secure');
  }

  return `${SESSION_COOKIE_NAME}=; ${attributes.join('; ')}`;
}

function isSecureContext(): boolean {
  return typeof window !== 'undefined' && window.location.protocol === 'https:';
}
