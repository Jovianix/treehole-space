/**
 * Link handling for the forum: inbound links from known Tree Hole hosts are
 * normalized to site paths, outbound URLs follow the current origin and
 * Vite `BASE_URL` so sub-path deployments keep working.
 */

export const KNOWN_HOSTS = [
  'treehole.space',
  'web.treehole.space',
  'treehole-web.vercel.app',
] as const;

export interface LinkContext {
  readonly origin: string;
  readonly basePath: string;
  readonly hosts: readonly string[];
}

export interface ParsedThreadShortcut {
  readonly threadId: string;
  readonly floor?: number;
}

/** Site routes that a pasted URL must land on to be treated as internal. */
const STATIC_ROUTES = new Set([
  '/',
  '/trend',
  '/search',
  '/boards',
  '/new',
  '/notifications',
  '/me',
  '/me/settings',
  '/me/threads',
  '/me/posts',
  '/me/favorites',
  '/me/identities',
]);

const DYNAMIC_ROUTE = /^\/(?:thread|category|tag)\/[^/]+$/;

function normalizeBasePath(base: string | undefined): string {
  if (!base || base === './') return '/';
  const withLeading = base.startsWith('/') ? base : `/${base}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function runtimeOrigin(): string {
  return typeof window !== 'undefined' ? window.location.origin : 'https://treehole.space';
}

function runtimeHosts(): string[] {
  if (typeof window === 'undefined') return [];
  return [window.location.host, window.location.hostname].filter(Boolean);
}

/** Merge runtime host/origin with test overrides in one place. */
export function createLinkContext(overrides: Partial<LinkContext> = {}): LinkContext {
  return {
    origin: (overrides.origin ?? runtimeOrigin()).replace(/\/+$/, ''),
    basePath: normalizeBasePath(overrides.basePath ?? import.meta.env.BASE_URL ?? '/'),
    hosts: overrides.hosts ?? [...KNOWN_HOSTS, ...runtimeHosts()].map((host) => host.toLowerCase()),
  };
}

function stripBasePath(pathname: string, basePath: string): string {
  if (basePath === '/') return pathname;
  const base = basePath.replace(/\/+$/, '');
  if (!base) return pathname;
  if (pathname === base) return '/';
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length);
  return pathname;
}

function normalizePathname(pathname: string): string {
  const withLeading = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : withLeading;
}

function isInternalRoute(pathname: string): boolean {
  return STATIC_ROUTES.has(pathname) || DYNAMIC_ROUTE.test(pathname);
}

function isKnownHost(url: URL, context: LinkContext): boolean {
  const host = url.host.toLowerCase();
  const hostname = url.hostname.toLowerCase();
  return context.hosts.some((candidate) => {
    const value = candidate.toLowerCase();
    return value === host || value === hostname;
  });
}

/** Absolute URL for a site path, respecting `BASE_URL` on sub-path deploys. */
export function buildAppUrl(path: string, overrides?: Partial<LinkContext>): string {
  const context = createLinkContext(overrides);
  const relative = path.replace(/^\/+/, '');
  return context.origin + context.basePath + relative;
}

export function buildThreadUrl(
  id: string | number,
  floor?: number,
  overrides?: Partial<LinkContext>,
): string {
  const query = floor !== undefined && Number.isFinite(floor) ? `?floor=${Math.trunc(floor)}` : '';
  return buildAppUrl(`/thread/${encodeURIComponent(String(id))}${query}`, overrides);
}

/**
 * Turns a pasted forum URL (or an already-relative path) into a router path.
 * Returns `null` for other hosts, non-http(s) schemes and non-forum routes.
 */
export function parseInternalLink(raw: string, overrides?: Partial<LinkContext>): string | null {
  const value = raw.trim();
  if (!value) return null;

  const context = createLinkContext(overrides);
  const absolute = /^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('//');

  let url: URL;
  try {
    // A placeholder base keeps relative paths parseable without a DOM.
    url = new URL(value, 'https://internal.invalid');
  } catch {
    return null;
  }

  if (absolute) {
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!isKnownHost(url, context)) return null;
  }

  const pathname = normalizePathname(stripBasePath(url.pathname, context.basePath));
  if (!isInternalRoute(pathname)) return null;

  return `${pathname}${url.search}${url.hash}`;
}

/**
 * Recognizes the search box's `#123` shorthand as well as pasted thread URLs
 * from any known host, keeping an explicit `floor` when present.
 */
export function parseThreadShortcut(
  input: string,
  overrides?: Partial<LinkContext>,
): ParsedThreadShortcut | null {
  const value = input.trim();
  if (!value) return null;

  const shorthand = /^#?(\d{1,6})$/.exec(value);
  if (shorthand) return { threadId: String(Number(shorthand[1])) };

  const internal = parseInternalLink(value, overrides);
  if (!internal) return null;

  const url = new URL(internal, 'https://internal.invalid');
  const match = /^\/thread\/([^/]+)$/.exec(url.pathname);
  if (!match || !/^\d{1,20}$/.test(match[1])) return null;

  const floorParam = url.searchParams.get('floor');
  const floor = floorParam && /^\d{1,20}$/.test(floorParam) ? Number(floorParam) : undefined;

  return {
    threadId: String(BigInt(match[1])),
    ...(floor !== undefined && Number.isSafeInteger(floor) ? { floor } : {}),
  };
}
