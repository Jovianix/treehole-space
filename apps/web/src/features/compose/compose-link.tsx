import { PenLine } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { cn } from '../../shared/lib/cn';

export const composeActionClass =
  'inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-brand text-[13.5px] font-medium text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-canvas';

interface ComposeLinkProps {
  readonly label: string;
  readonly categoryId?: string;
  readonly className?: string;
}

export function ComposeLink({ label, categoryId, className }: ComposeLinkProps) {
  const location = useLocation();
  return (
    <Link
      to={categoryId ? `/new?category=${encodeURIComponent(categoryId)}` : '/new'}
      state={{ background: location }}
      aria-label={label}
      title={label}
      className={cn(composeActionClass, className)}
    >
      <PenLine size={17} aria-hidden="true" className="shrink-0" />
      <span>{label}</span>
    </Link>
  );
}
