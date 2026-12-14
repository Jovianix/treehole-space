import { Moon } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface InfiniteScrollTriggerProps {
  readonly hasMore: boolean | undefined;
  readonly isLoading: boolean;
  readonly showLoading?: boolean;
  readonly showEnd: boolean;
  readonly endLabel: string;
  readonly onLoadMore: () => void;
}

export function InfiniteScrollTrigger({
  hasMore,
  isLoading,
  showLoading = true,
  showEnd,
  endLabel,
  onLoadMore,
}: InfiniteScrollTriggerProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || hasMore !== true || isLoading || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: '0px 0px 320px' },
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [hasMore, isLoading, onLoadMore]);

  return (
    <div ref={sentinelRef} aria-live="polite">
      {showLoading && isLoading && (
        <p className="py-4 text-center text-xs text-ink-muted">加载中…</p>
      )}
      {showEnd && hasMore === false ? <EndOfList label={endLabel} /> : null}
    </div>
  );
}

function EndOfList({ label }: { readonly label: string }) {
  return (
    <div className="flex items-center gap-3 py-6 text-ink-muted" role="status">
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      <Moon size={17} aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
    </div>
  );
}
