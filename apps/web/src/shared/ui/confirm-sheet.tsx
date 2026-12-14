import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { useIsDesktop } from '../lib/use-media-query';
import { BottomSheet } from './bottom-sheet';
import { Button } from './button';

export interface ConfirmOptions {
  readonly title: string;
  readonly description?: string;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
  readonly tone?: 'default' | 'danger' | 'dangerSolid';
}

export type ConfirmFn = (options: ConfirmOptions) => Promise<boolean>;

/** Defaults live in one place so both layouts and tests agree on the copy. */
export function confirmActionLabels(options: ConfirmOptions): {
  readonly confirm: string;
  readonly cancel: string;
  readonly tone: NonNullable<ConfirmOptions['tone']>;
} {
  return {
    confirm: options.confirmLabel ?? '确定',
    cancel: options.cancelLabel ?? '取消',
    tone: options.tone ?? 'default',
  };
}

/** Plain-text rendering used when the provider is unavailable (native fallback). */
export function confirmMessage(options: ConfirmOptions): string {
  return options.description ? `${options.title} ${options.description}` : options.title;
}

const ConfirmContext = createContext<ConfirmFn | null>(null);

export function ConfirmProvider({ children }: { readonly children: ReactNode }) {
  const [request, setRequest] = useState<ConfirmOptions | null>(null);
  const pendingRef = useRef<((value: boolean) => void) | null>(null);

  const confirm = useCallback<ConfirmFn>((options) => {
    // Only one confirm can be visible at a time; a second request dismisses the first.
    pendingRef.current?.(false);
    return new Promise<boolean>((resolve) => {
      pendingRef.current = resolve;
      setRequest(options);
    });
  }, []);

  const settle = useCallback((value: boolean) => {
    const resolve = pendingRef.current;
    pendingRef.current = null;
    setRequest(null);
    resolve?.(value);
  }, []);

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      {request ? (
        <ConfirmSheet
          options={request}
          onConfirm={() => settle(true)}
          onCancel={() => settle(false)}
        />
      ) : null}
    </ConfirmContext.Provider>
  );
}

export function useConfirm(): ConfirmFn {
  const confirm = useContext(ConfirmContext);

  return useCallback<ConfirmFn>(
    (options) => {
      if (confirm) return confirm(options);
      if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
        return Promise.resolve(window.confirm(confirmMessage(options)));
      }
      return Promise.resolve(false);
    },
    [confirm],
  );
}

function ConfirmSheet({
  options,
  onConfirm,
  onCancel,
}: {
  readonly options: ConfirmOptions;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}) {
  const isDesktop = useIsDesktop();
  const labels = confirmActionLabels(options);

  if (isDesktop) {
    return (
      <DesktopConfirm options={options} labels={labels} onConfirm={onConfirm} onCancel={onCancel} />
    );
  }

  return (
    <BottomSheet open title={options.title} onClose={onCancel}>
      <div className="space-y-4 px-2 pb-1">
        {options.description ? (
          <p className="m-0 text-[13px] leading-relaxed text-ink-muted">{options.description}</p>
        ) : null}
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant={labels.tone === 'default' ? 'primary' : labels.tone}
            className="w-full"
            onClick={onConfirm}
          >
            {labels.confirm}
          </Button>
          <Button type="button" variant="secondary" className="w-full" onClick={onCancel}>
            {labels.cancel}
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}

function DesktopConfirm({
  options,
  labels,
  onConfirm,
  onCancel,
}: {
  readonly options: ConfirmOptions;
  readonly labels: ReturnType<typeof confirmActionLabels>;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [onCancel]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="关闭"
        onClick={onCancel}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40"
      />
      <ConfirmDialogPanel
        options={options}
        labels={labels}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </div>,
    document.body,
  );
}

/**
 * The centered card itself. Kept free of portal/media-query code so it can be
 * rendered directly in tests.
 */
export function ConfirmDialogPanel({
  options,
  labels = confirmActionLabels(options),
  onConfirm,
  onCancel,
}: {
  readonly options: ConfirmOptions;
  readonly labels?: ReturnType<typeof confirmActionLabels>;
  readonly onConfirm: () => void;
  readonly onCancel: () => void;
}) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={options.description ? descriptionId : undefined}
      className="relative w-full max-w-[22rem] animate-[sheet-in_140ms_ease-out] rounded-xl border border-line bg-surface p-5 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.45)]"
    >
      <h2 id={titleId} className="m-0 text-[15px] font-semibold leading-6 text-ink">
        {options.title}
      </h2>
      {options.description ? (
        <p id={descriptionId} className="m-0 mt-2 text-[13px] leading-relaxed text-ink-muted">
          {options.description}
        </p>
      ) : null}
      <div className="mt-5 flex justify-end gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={onCancel} autoFocus>
          {labels.cancel}
        </Button>
        <Button
          type="button"
          variant={labels.tone === 'default' ? 'primary' : labels.tone}
          size="sm"
          onClick={onConfirm}
        >
          {labels.confirm}
        </Button>
      </div>
    </div>
  );
}
