import { describe, expect, it } from 'vitest';

import {
  buildAppUrl,
  buildThreadUrl,
  createLinkContext,
  parseInternalLink,
  parseThreadShortcut,
} from './links';

const subPath = { basePath: '/treehole/', origin: 'https://self-hosted.test' } as const;

describe('link building', () => {
  it('builds root-deployed thread URLs from the current origin', () => {
    expect(buildAppUrl('/thread/123', { origin: 'https://treehole.space', basePath: '/' })).toBe(
      'https://treehole.space/thread/123',
    );
    expect(buildThreadUrl('123', 5, { origin: 'https://treehole.space', basePath: '/' })).toBe(
      'https://treehole.space/thread/123?floor=5',
    );
  });

  it('keeps the sub-path prefix when BASE_URL is not /', () => {
    expect(buildThreadUrl(123, 5, subPath)).toBe(
      'https://self-hosted.test/treehole/thread/123?floor=5',
    );
    expect(buildAppUrl('/me/settings', subPath)).toBe(
      'https://self-hosted.test/treehole/me/settings',
    );
  });

  it('omits the floor query when no floor is given', () => {
    expect(buildThreadUrl(7, undefined, { origin: 'https://treehole.space' })).toBe(
      'https://treehole.space/thread/7',
    );
  });

  it('normalizes a BASE_URL without a trailing slash', () => {
    expect(buildAppUrl('/thread/1', { ...subPath, basePath: '/treehole' })).toBe(
      'https://self-hosted.test/treehole/thread/1',
    );
  });
});

describe('internal link parsing', () => {
  it('accepts every known Tree Hole host', () => {
    expect(parseInternalLink('https://treehole.space/thread/123')).toBe('/thread/123');
    expect(parseInternalLink('https://web.treehole.space/category/2')).toBe('/category/2');
    expect(parseInternalLink('https://treehole-web.vercel.app/tag/news')).toBe('/tag/news');
  });

  it('keeps query and hash while dropping the host', () => {
    expect(parseInternalLink('https://treehole.space/thread/123?floor=5#post-floor-5')).toBe(
      '/thread/123?floor=5#post-floor-5',
    );
  });

  it('strips a sub-path BASE_URL from pasted URLs', () => {
    expect(
      parseInternalLink('https://treehole.space/treehole/thread/123?floor=5', {
        basePath: '/treehole/',
      }),
    ).toBe('/thread/123?floor=5');
  });

  it('still accepts the unprefixed path when BASE_URL is a sub-path', () => {
    expect(parseInternalLink('https://treehole.space/thread/123', { basePath: '/treehole/' })).toBe(
      '/thread/123',
    );
  });

  it('handles protocol-relative and already-relative links', () => {
    expect(parseInternalLink('//web.treehole.space/thread/9')).toBe('/thread/9');
    expect(parseInternalLink('/thread/9?floor=1')).toBe('/thread/9?floor=1');
  });

  it('accepts the configured runtime host', () => {
    expect(
      parseInternalLink('http://localhost:5173/thread/1', {
        hosts: ['localhost:5173', 'localhost'],
      }),
    ).toBe('/thread/1');
  });

  it('rejects unknown hosts, non-forum paths and unsafe URLs', () => {
    expect(parseInternalLink('https://example.com/thread/123')).toBeNull();
    expect(parseInternalLink('https://treehole.space/about')).toBeNull();
    expect(parseInternalLink('javascript:alert(1)')).toBeNull();
    expect(parseInternalLink('not a url')).toBeNull();
    expect(parseInternalLink('')).toBeNull();
  });

  it('rejects hosts that merely end with a known domain', () => {
    expect(parseInternalLink('https://evil-treehole.space/thread/1')).toBeNull();
  });
});

describe('thread shortcut parsing', () => {
  it('accepts bare numbers and the # prefix', () => {
    expect(parseThreadShortcut('#000123')).toEqual({ threadId: '123' });
    expect(parseThreadShortcut('42')).toEqual({ threadId: '42' });
    expect(parseThreadShortcut(' #7 ')).toEqual({ threadId: '7' });
  });

  it('extracts thread and floor from pasted URLs', () => {
    expect(parseThreadShortcut('https://treehole.space/thread/123?floor=5')).toEqual({
      threadId: '123',
      floor: 5,
    });
    expect(
      parseThreadShortcut('https://web.treehole.space/treehole/thread/000123', {
        basePath: '/treehole/',
      }),
    ).toEqual({ threadId: '123' });
  });

  it('keeps an explicit zero floor', () => {
    expect(parseThreadShortcut('https://treehole.space/thread/1?floor=0')).toEqual({
      threadId: '1',
      floor: 0,
    });
  });

  it('ignores links that are not thread pages', () => {
    expect(parseThreadShortcut('https://treehole.space/category/1')).toBeNull();
    expect(parseThreadShortcut('https://example.com/thread/1')).toBeNull();
    expect(parseThreadShortcut('关键词')).toBeNull();
    expect(parseThreadShortcut('')).toBeNull();
  });
});

describe('link context', () => {
  it('normalizes the runtime base path and keeps known hosts', () => {
    const context = createLinkContext({ basePath: 'treehole', origin: 'https://x.test/' });

    expect(context.origin).toBe('https://x.test');
    expect(context.basePath).toBe('/treehole/');
    expect(context.hosts).toContain('treehole.space');
  });
});
