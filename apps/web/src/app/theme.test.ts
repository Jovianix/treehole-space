import { describe, expect, it } from 'vitest';

import { parseThemeMode, resolveThemeMode } from './theme';

describe('theme preferences', () => {
  it('accepts the three supported preferences and rejects unknown values', () => {
    expect(parseThemeMode('light')).toBe('light');
    expect(parseThemeMode('dark')).toBe('dark');
    expect(parseThemeMode('system')).toBe('system');
    expect(parseThemeMode('sepia')).toBe('system');
    expect(parseThemeMode(null)).toBe('system');
  });

  it('resolves fixed and system theme modes', () => {
    expect(resolveThemeMode('light', true)).toBe('light');
    expect(resolveThemeMode('dark', false)).toBe('dark');
    expect(resolveThemeMode('system', false)).toBe('light');
    expect(resolveThemeMode('system', true)).toBe('dark');
  });
});
