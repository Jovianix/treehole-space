import { describe, expect, it, vi } from 'vitest';

import {
  getInitialSidebarOpen,
  persistSidebarOpen,
  readStoredSidebarOpen,
  SIDEBAR_STORAGE_KEY,
} from './sidebar-state';

describe('sidebar preferences', () => {
  it('opens by default on desktop and closes by default on mobile', () => {
    const storage = { getItem: vi.fn(() => null) };

    expect(getInitialSidebarOpen(true, storage)).toBe(true);
    expect(getInitialSidebarOpen(false, storage)).toBe(false);
    expect(storage.getItem).toHaveBeenCalledWith(SIDEBAR_STORAGE_KEY);
  });

  it('restores the persisted desktop state without affecting mobile defaults', () => {
    const storage = { getItem: vi.fn(() => 'false') };

    expect(getInitialSidebarOpen(true, storage)).toBe(false);
    expect(getInitialSidebarOpen(false, storage)).toBe(false);
  });

  it('persists only desktop changes', () => {
    const storage = { setItem: vi.fn() };

    persistSidebarOpen(true, false, storage);
    persistSidebarOpen(false, true, storage);

    expect(storage.setItem).toHaveBeenCalledTimes(1);
    expect(storage.setItem).toHaveBeenCalledWith(SIDEBAR_STORAGE_KEY, 'false');
  });

  it('falls back safely when storage throws', () => {
    const storage = {
      getItem: vi.fn(() => {
        throw new Error('storage unavailable');
      }),
      setItem: vi.fn(() => {
        throw new Error('storage unavailable');
      }),
    };

    expect(readStoredSidebarOpen(storage)).toBe(true);
    expect(() => persistSidebarOpen(true, false, storage)).not.toThrow();
  });
});
