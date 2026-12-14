import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface BottomSheetProps {
  readonly open: boolean;
  readonly title: string;
  readonly hideHeader?: boolean;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/**
 * Mobile-only sheet: closes on overlay tap or Escape, keeps focus inside the
 * panel, and leaves room for the iOS home indicator at the bottom edge.
 */
export function BottomSheet({ open, title, hideHeader, onClose, children }: BottomSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="关闭"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/45 backdrop-blur-[1px]"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="absolute inset-x-0 bottom-0 flex max-h-[78dvh] animate-[sheet-in_180ms_ease-out] flex-col overflow-hidden rounded-t-2xl border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] shadow-[0_-16px_48px_-16px_rgba(0,0,0,0.45)] outline-none"
      >
        <div
          className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-line-strong"
          aria-hidden="true"
        />
        {!hideHeader && (
          <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3">
            <p className="m-0 text-sm font-semibold text-ink">{title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭面板"
              className="inline-flex size-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
