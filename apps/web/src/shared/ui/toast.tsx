import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { cn } from '../lib/cn';

type ShowToast = (message: string) => void;

const ToastContext = createContext<ShowToast | null>(null);

let visibleToasts = 0;
const visibilityListeners = new Set<() => void>();

function emitVisibility() {
  for (const listener of visibilityListeners) listener();
}

function subscribeVisibility(listener: () => void) {
  visibilityListeners.add(listener);
  return () => {
    visibilityListeners.delete(listener);
  };
}

/**
 * Lets fixed chrome (the PWA update card) move out of the way while a toast is
 * on screen, so neither one covers the other.
 */
export function useToastVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    () => visibleToasts > 0,
    () => false,
  );
}

export function ToastProvider({ children }: { readonly children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  const show = useCallback<ShowToast>((message) => {
    if (!message) return;
    setToast((previous) => ({ id: (previous?.id ?? 0) + 1, message }));
  }, []);

  useEffect(() => {
    if (!toast) return;

    visibleToasts += 1;
    emitVisibility();
    const timer = window.setTimeout(() => setToast(null), 2600);

    return () => {
      window.clearTimeout(timer);
      visibleToasts = Math.max(0, visibleToasts - 1);
      emitVisibility();
    };
  }, [toast]);

  const value = useMemo(() => show, [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(88px_+_env(safe-area-inset-bottom))] z-[55] flex justify-center px-4 lg:bottom-6 lg:justify-end lg:px-6"
      >
        {toast ? (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'toast-enter pointer-events-auto max-w-md rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-canvas shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)]',
            )}
          >
            {toast.message}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ShowToast {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
