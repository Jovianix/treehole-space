import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import type { TreeHoleClient } from '@treehole/api';

import { useCategories } from '../../forum-data';
import { categoryMarkerClass } from '../../shared/category-colors';
import { cn } from '../../shared/lib/cn';
import { LoadingState, RequestError } from '../../shared/ui/async-state';

interface CategoryPickerProps {
  readonly client: TreeHoleClient;
  readonly categoryId?: string;
}

export function CategoryPicker({ client, categoryId }: CategoryPickerProps) {
  const categories = useCategories(client);
  const [open, setOpen] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const selected = categories.data?.find((category) => category.id === categoryId);

  useEffect(() => {
    if (!open) return;

    function dismiss(event: Event) {
      if (!picker.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <div
      ref={picker}
      className="relative min-w-0"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex h-9 max-w-full items-center gap-1.5 rounded-md border border-line-strong px-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-expanded:border-brand',
          categoryId && 'border-brand text-brand',
        )}
      >
        {categoryId ? <CategoryMarker id={categoryId} /> : null}
        <span className="truncate">{selected?.name || categoryId || '板块'}</span>
        <ChevronDown size={16} aria-hidden="true" className="shrink-0 text-ink-muted" />
      </button>
      {open ? (
        <div
          id={menuId}
          className="absolute right-0 top-full z-30 mt-1.5 w-52 max-h-[min(20rem,45dvh)] overflow-y-auto overscroll-contain rounded-lg border border-line bg-surface shadow-lg sm:left-0 sm:right-auto sm:w-56"
        >
          {categories.isPending ? <LoadingState label="读取板块中…" /> : null}
          {categories.isError ? <RequestError error={categories.error} /> : null}
          {categories.data?.length === 0 ? (
            <p role="status" className="px-3 py-4 text-sm text-ink-muted">
              暂无板块
            </p>
          ) : null}
          {categories.data?.map((category) => (
            <NavLink
              key={category.id}
              to={`/category/${category.id}`}
              onClick={() => setOpen(false)}
              className="flex min-h-10 items-center gap-2.5 px-3 text-[15px] text-ink hover:bg-brand-soft focus-visible:bg-brand-soft aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand"
            >
              <CategoryMarker id={category.id} />
              {category.name || category.id}
            </NavLink>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function CategoryMarker({ id }: { readonly id: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('size-3.5 shrink-0 rounded-[3px]', categoryMarkerClass(id))}
    />
  );
}
