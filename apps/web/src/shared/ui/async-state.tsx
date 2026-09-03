import { describeRequestError } from '../../errors';
import { Button } from './button';

export function LoadingState({ label = '加载中…' }: { readonly label?: string }) {
  return (
    <p
      role="status"
      aria-live="polite"
      className="rounded-xl border border-line bg-surface-muted px-4 py-3 text-sm text-ink-muted"
    >
      {label}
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
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger dark:border-red-900 dark:bg-red-950/40"
    >
      {describeRequestError(error)}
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
