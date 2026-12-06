import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { MoreHorizontal } from 'lucide-react';

import { useIsDesktop } from '../lib/use-media-query';
import { BottomSheet } from './bottom-sheet';

/**
 * Secondary actions live in a lightweight popover on desktop and in a bottom
 * sheet on mobile, where anchored menus tend to run off the screen edge.
 */
export function ActionMenu({
  label,
  children,
}: {
  readonly label: string;
  readonly children: ReactNode;
}) {
  const isDesktop = useIsDesktop();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    if (!open || !isDesktop) return;

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open, isDesktop]);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  const closeAfterAction = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button:not(:disabled)')) setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <MoreHorizontal size={17} aria-hidden="true" />
      </button>
      {open && isDesktop ? (
        <div
          role="menu"
          onClick={closeAfterAction}
          className="absolute right-0 top-full z-30 mt-1 grid min-w-40 gap-0.5 rounded-xl border border-line bg-surface p-1.5 shadow-lg [&>button]:justify-start"
        >
          {children}
        </div>
      ) : null}
      {!isDesktop ? (
        <BottomSheet open={open} title={label} onClose={() => setOpen(false)}>
          <div
            onClick={closeAfterAction}
            className="grid gap-0.5 [&>button]:justify-start [&>button]:py-2.5"
          >
            {children}
          </div>
        </BottomSheet>
      ) : null}
    </div>
  );
}
