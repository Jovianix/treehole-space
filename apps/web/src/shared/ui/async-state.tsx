import { describeRequestError } from '../../errors';
import { CircleAlert, LoaderCircle } from 'lucide-react';
import { Button } from './button';

export function LoadingState({ label = '加载中…' }: { readonly label?: string }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className="flex items-start gap-2.5 rounded-xl border border-line bg-surface-muted px-4 py-3 text-sm leading-6 text-ink-muted"
    >
      <LoaderCircle
        size={16}
        aria-hidden="true"
        className="mt-1 shrink-0 animate-spin motion-reduce:animate-none"
      />
      <span>{label}</span>
    </p>
  );
}

export function EmptyState({ label }: { readonly label: string }) {
  return (
    <p
      role="status"
      className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink-muted"
    >
      {label}
    </p>
  );
}

export function RequestError({ error }: { readonly error: unknown }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-danger dark:border-red-900 dark:bg-red-950/40"
    >
      <CircleAlert size={16} aria-hidden="true" className="mt-1 shrink-0" />
      <span className="min-w-0 break-words">{describeRequestError(error)}</span>
    </p>
  );
}

interface LoadMoreButtonProps {
  readonly hasNextPage: boolean;
  readonly isFetchingNextPage: boolean;
  readonly hasItems: boolean;
  readonly label: string;
  readonly onLoadMore: () => void;
}

export function LoadMoreButton({
  hasNextPage,
  isFetchingNextPage,
  hasItems,
  label,
  onLoadMore,
}: LoadMoreButtonProps) {
  if (hasNextPage) {
    return (
      <Button type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
        {isFetchingNextPage ? '加载中…' : label}
      </Button>
    );
  }

  return hasItems ? <EmptyState label="没有更多内容。" /> : null;
}
