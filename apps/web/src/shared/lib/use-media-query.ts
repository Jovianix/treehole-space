import { useSyncExternalStore } from 'react';

import { SIDEBAR_DESKTOP_QUERY } from '../../app/sidebar-state';

const desktopQuery =
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(SIDEBAR_DESKTOP_QUERY)
    : undefined;

function subscribe(onChange: () => void) {
  desktopQuery?.addEventListener('change', onChange);
  return () => desktopQuery?.removeEventListener('change', onChange);
}

function getSnapshot() {
  return desktopQuery?.matches ?? false;
}

export function useIsDesktop() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
