import type { ButtonHTMLAttributes } from 'react';

import { cn } from '../lib/cn';

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'
  | 'dangerSolid'
  | 'like'
  | 'hate'
  | 'appreciate';
type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border border-brand bg-brand text-white shadow-sm hover:border-brand-strong hover:bg-brand-strong dark:text-canvas',
  secondary: 'border border-line bg-surface text-ink hover:border-brand hover:text-brand',
  ghost:
    'border border-transparent bg-transparent text-ink-muted hover:bg-surface-muted hover:text-ink',
  danger:
    'border border-red-200 bg-white text-danger hover:bg-red-50 dark:border-red-900 dark:bg-surface dark:hover:bg-red-950/40',
  dangerSolid:
    'border border-red-600 bg-red-600 text-white shadow-sm hover:border-red-700 hover:bg-red-700 focus-visible:outline-red-600',
  like: 'border border-rose-200 bg-rose-50 text-like hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:hover:bg-rose-900/40',
  hate: 'border border-violet-200 bg-violet-50 text-hate hover:bg-violet-100 dark:border-violet-900 dark:bg-violet-950/40 dark:hover:bg-violet-900/40',
  appreciate:
    'border border-amber-200 bg-amber-50 text-appreciate hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/40 dark:hover:bg-amber-900/40',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-2.5 text-xs',
  md: 'min-h-10 px-3.5 text-sm',
};

export function Button({ className, variant = 'secondary', size = 'md', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
