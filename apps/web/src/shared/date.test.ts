import { describe, expect, it } from 'vitest';

import { formatDateTime, formatRelativeTime } from './date';

const now = new Date('2026-12-06T12:00:00.000Z').getTime();

describe('formatRelativeTime', () => {
  it('labels very recent activity as just now', () => {
    expect(formatRelativeTime(new Date(now - 20_000).toISOString(), now)).toBe('刚刚');
  });

  it('counts minutes and hours', () => {
    expect(formatRelativeTime(new Date(now - 5 * 60_000).toISOString(), now)).toBe('5 分钟前');
    expect(formatRelativeTime(new Date(now - 3 * 3_600_000).toISOString(), now)).toBe('3 小时前');
  });

  it('counts days within the last week', () => {
    expect(formatRelativeTime(new Date(now - 2 * 86_400_000).toISOString(), now)).toBe('2 天前');
  });

  it('falls back to the absolute date after a week', () => {
    const value = new Date(now - 30 * 86_400_000).toISOString();
    expect(formatRelativeTime(value, now)).toBe(formatDateTime(value).slice(0, 10));
  });

  it('keeps future timestamps from clock skew readable', () => {
    expect(formatRelativeTime(new Date(now + 60_000).toISOString(), now)).toBe('刚刚');
  });

  it('returns a fallback for empty or invalid values', () => {
    expect(formatRelativeTime('', now)).toBe('未知时间');
    expect(formatRelativeTime('not-a-date', now)).toBe('未知时间');
  });
});
