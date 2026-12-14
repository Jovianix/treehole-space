import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

import { cn } from '../../shared/lib/cn';
import { useIsDesktop } from '../../shared/lib/use-media-query';
import { BottomSheet } from '../../shared/ui/bottom-sheet';

interface PickerProps {
  readonly label: string;
  readonly title: string;
  readonly disabled?: boolean;
  readonly listbox?: boolean;
  readonly className: string;
  readonly trigger: ReactNode;
  readonly children: (close: () => void) => ReactNode;
}

export function ComposerPicker({
  label,
  title,
  disabled,
  listbox,
  className,
  trigger,
  children,
}: PickerProps) {
  const desktop = useIsDesktop();
  const picker = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);

  function close() {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open || !desktop) return;
    function dismiss(event: Event) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [desktop, open]);

  return (
    <div
      ref={picker}
      className="relative min-w-0"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          close();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup={!desktop ? 'dialog' : listbox ? 'listbox' : undefined}
        disabled={disabled}
        className={cn(className, 'aria-expanded:border-brand')}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setAbove(rect.top > window.innerHeight - rect.bottom);
          setOpen(!open);
        }}
        onKeyDown={(event) => {
          if (listbox && !open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
            event.preventDefault();
            event.currentTarget.click();
          }
        }}
      >
        {trigger}
      </button>
      {open &&
        (desktop ? (
          <div
            id={panelId}
            className={cn(
              'absolute left-0 z-10 max-h-[min(16rem,40dvh)] w-full min-w-40 overflow-auto overscroll-contain rounded-lg border border-line bg-surface p-1 shadow-lg',
              above ? 'bottom-full mb-1' : 'top-full mt-1',
            )}
          >
            {children(close)}
          </div>
        ) : (
          <BottomSheet open title={title} onClose={close}>
            <div id={panelId}>{children(close)}</div>
          </BottomSheet>
        ))}
    </div>
  );
}

interface Choice {
  readonly id: string;
  readonly name: string;
  readonly marker?: string;
}

export function ComposerSelect({
  label,
  placeholder,
  value,
  options,
  onChange,
  disabled,
  className,
}: {
  readonly label: string;
  readonly placeholder: string;
  readonly value: string;
  readonly options: readonly Choice[];
  readonly onChange: (id: string) => void;
  readonly disabled?: boolean;
  readonly className: string;
}) {
  const selected = options.find((item) => item.id === value);

  return (
    <ComposerPicker
      listbox
      label={label}
      title={`选择${label}`}
      disabled={disabled}
      className={cn(className, 'flex w-full items-center gap-2 text-left')}
      trigger={
        <>
          {selected?.marker && (
            <span
              aria-hidden="true"
              className={cn('size-3 shrink-0 rounded-[2px]', selected.marker)}
            />
          )}
          <span className="truncate">{selected?.name ?? placeholder}</span>
          <ChevronDown size={16} aria-hidden="true" className="ml-auto shrink-0 text-ink-muted" />
        </>
      }
    >
      {(close) => (
        <div
          role="listbox"
          aria-label={label}
          onKeyDown={(event) => {
            const { key, target } = event;
            if (!(target instanceof HTMLButtonElement)) return;
            const list = event.currentTarget;
            const destinations: Record<string, Element | null> = {
              ArrowDown: target.nextElementSibling ?? list.firstElementChild,
              ArrowUp: target.previousElementSibling ?? list.lastElementChild,
              Home: list.firstElementChild,
              End: list.lastElementChild,
            };
            const next = destinations[key];
            if (next instanceof HTMLButtonElement) {
              event.preventDefault();
              next.focus();
            }
          }}
        >
          {options.map(({ id, name, marker }, index) => {
            const active = selected ? selected.id === id : index === 0;
            return (
              <button
                key={id}
                type="button"
                role="option"
                aria-selected={selected?.id === id}
                tabIndex={active ? 0 : -1}
                autoFocus={active}
                onClick={() => {
                  close();
                  if (id !== value) onChange(id);
                }}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm text-ink-muted hover:bg-surface-muted focus-visible:bg-surface-muted focus-visible:outline-none aria-selected:bg-brand-soft aria-selected:text-brand lg:py-2"
              >
                {marker && (
                  <span
                    aria-hidden="true"
                    className={cn('size-3 shrink-0 rounded-[2px]', marker)}
                  />
                )}
                <span className={cn('truncate', !marker && 'font-mono')}>{name}</span>
                {selected?.id === id && (
                  <Check size={16} aria-hidden="true" className="ml-auto shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </ComposerPicker>
  );
}
