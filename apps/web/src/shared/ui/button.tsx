import type { ButtonHTMLAttributes } from 'react';

import { cn } from '../lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'like' | 'hate' | 'appreciate';
type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border border-brand bg-brand text-white shadow-sm hover:border-brand-strong hover:bg-brand-strong',
  secondary: 'border border-line bg-surface text-ink hover:border-brand hover:text-brand',
  ghost:
    'border border-transparent bg-transparent text-ink-muted hover:bg-surface-muted hover:text-ink',
  danger: 'border border-red-200 bg-white text-danger hover:bg-red-50',
  like: 'border border-rose-200 bg-rose-50 text-like hover:bg-rose-100',
  hate: 'border border-violet-200 bg-violet-50 text-hate hover:bg-violet-100',
  appreciate: 'border border-amber-200 bg-amber-50 text-appreciate hover:bg-amber-100',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-2.5 text-xs',
  md: 'min-h-10 px-3.5 text-sm',
};

export function Button({ className, variant = 'secondary', size = 'md', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
