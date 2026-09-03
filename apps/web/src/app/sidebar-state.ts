export const SIDEBAR_STORAGE_KEY = 'treehole-sidebar-open';
export const SIDEBAR_DESKTOP_QUERY = '(min-width: 1024px)';

export interface SidebarStorage {
  readonly getItem: (key: string) => string | null;
  readonly setItem: (key: string, value: string) => void;
}

export function readStoredSidebarOpen(storage?: Pick<SidebarStorage, 'getItem'>): boolean {
  if (!storage) return true;

  try {
    return storage.getItem(SIDEBAR_STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

export function getInitialSidebarOpen(
  isDesktop: boolean,
  storage?: Pick<SidebarStorage, 'getItem'>,
): boolean {
  return isDesktop ? readStoredSidebarOpen(storage) : false;
}

export function persistSidebarOpen(
  isDesktop: boolean,
  open: boolean,
  storage?: Pick<SidebarStorage, 'setItem'>,
): void {
  if (!isDesktop || !storage) return;

  try {
    storage.setItem(SIDEBAR_STORAGE_KEY, String(open));
  } catch {
    // The sidebar still works if persistent browser storage is unavailable.
  }
}
