import { describeRequestError } from '../../errors';

export function LoadingState({ label = '加载中…' }: { readonly label?: string }) {
  return <p role="status" aria-live="polite">{label}</p>;
}

export function EmptyState({ label }: { readonly label: string }) {
  return <p role="status">{label}</p>;
}

export function RequestError({ error }: { readonly error: unknown }) {
  return <p role="alert">{describeRequestError(error)}</p>;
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
      <button type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
        {isFetchingNextPage ? '加载中…' : label}
      </button>
    );
  }

  return hasItems ? <EmptyState label="没有更多内容。" /> : null;
}
