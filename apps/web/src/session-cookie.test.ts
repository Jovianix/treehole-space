import { describe, expect, it, vi } from 'vitest';

import { buildClearingCookie, buildSessionCookie, parseSessionCookie } from './session-cookie';

describe('session cookie helpers', () => {
  it('parses an encoded token without confusing similarly named cookies', () => {
    const token = 'token with spaces;and=separators';
    const cookieHeader = `other=value; treehole_session=${encodeURIComponent(token)}; treehole_session_old=old`;

    expect(parseSessionCookie(cookieHeader)).toBe(token);
  });

  it('returns null for a missing or malformed token cookie', () => {
    expect(parseSessionCookie('other=value')).toBeNull();
    expect(parseSessionCookie('treehole_session=%E0%A4%A')).toBeNull();
  });

  it('builds persistent same-site cookies and a matching clearing cookie', () => {
    expect(buildSessionCookie('raw-token', true)).toBe(
      'treehole_session=raw-token; Path=/; Max-Age=2147483647; SameSite=Lax; Secure',
    );
    expect(buildClearingCookie(true)).toBe(
      'treehole_session=; Path=/; Max-Age=0; SameSite=Lax; Secure',
    );
  });
});

it('restores the session token and accepts a new login', async () => {
  vi.stubGlobal('__TREEHOLE_DEV_TOKEN__', '');
  vi.stubGlobal('document', { cookie: 'treehole_session=demo' });
  try {
    const { useSessionStore } = await import('./session-store');
    expect(useSessionStore.getState().session?.token).toBe('demo');
    useSessionStore.getState().setSession({ token: 'new' });
    expect(useSessionStore.getState().session?.token).toBe('new');
  } finally {
    vi.unstubAllGlobals();
  }
});
