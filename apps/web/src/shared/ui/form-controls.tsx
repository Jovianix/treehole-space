import type { ReactNode } from 'react';

export const formControlClass =
  'w-full min-w-0 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm leading-6 text-ink outline-none transition-colors placeholder:text-ink-muted/70 hover:border-ink-muted/40 focus:border-brand focus:ring-3 focus:ring-brand/10 disabled:cursor-not-allowed disabled:opacity-50';

export function ToggleField({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  readonly label: string;
  readonly description?: ReactNode;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex min-w-0 cursor-pointer items-center justify-between gap-4 py-3 text-sm has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
      <span className="min-w-0">
        <span className="block font-medium leading-6 text-ink">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs leading-5 text-ink-muted">{description}</span>
        ) : null}
      </span>
      <span className="relative inline-flex h-6 w-10 shrink-0">
        <input
          type="checkbox"
          role="switch"
          className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-inherit opacity-0"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span
          aria-hidden="true"
          className="h-6 w-10 rounded-full bg-line transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-brand peer-checked:[&>span]:translate-x-4"
        >
          <span className="m-0.5 block size-5 rounded-full bg-white shadow-sm transition-transform" />
        </span>
      </span>
    </label>
  );
}
