import { ChevronRight, Hash } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { TreeHoleClient } from '@treehole/api';

import { useBrowsableTags, useCategories } from '../../forum-data';
import { describeRequestError } from '../../errors';
import { categoryMarkerClass } from '../../shared/category-colors';
import { cn } from '../../shared/lib/cn';
import { EmptyState, LoadingState } from '../../shared/ui/async-state';

export function BoardsPage({ client }: { readonly client: TreeHoleClient }) {
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);

  return (
    <section className="space-y-8">
      <header>
        <h2 className="text-[22px] font-semibold tracking-tight text-ink">板块</h2>
        <p className="mt-1 text-sm text-ink-muted">按板块或标签浏览主题。</p>
      </header>

      <section aria-label="板块目录" className="space-y-3">
        <h3 className="text-[11px] font-semibold tracking-[0.08em] text-ink-subtle">板块</h3>
        {categories.isPending ? <LoadingState label="读取板块中…" /> : null}
        {categories.isError ? (
          <p role="alert" className="text-sm text-danger">
            {describeRequestError(categories.error)}
          </p>
        ) : null}
        {categories.data && categories.data.length === 0 ? <EmptyState label="暂无板块。" /> : null}
        {categories.data && categories.data.length > 0 ? (
          <ul className="m-0 divide-y divide-line border-y border-line p-0">
            {categories.data.map((category) => (
              <li key={category.id} className="list-none">
                <Link
                  to={`/category/${category.id}`}
                  className="flex min-h-12 items-center gap-3 px-1 text-[15px] text-ink transition-colors hover:bg-surface-muted"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-2.5 shrink-0 rounded-full',
                      categoryMarkerClass(category.id),
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate">{category.name || category.id}</span>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-ink-subtle">
                    /{category.id}
                  </span>
                  <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-ink-subtle" />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section aria-label="标签目录" className="space-y-3">
        <h3 className="text-[11px] font-semibold tracking-[0.08em] text-ink-subtle">标签</h3>
        {tags.isPending ? <LoadingState label="读取标签中…" /> : null}
        {tags.isError ? (
          <p role="alert" className="text-sm text-danger">
            {describeRequestError(tags.error)}
          </p>
        ) : null}
        {tags.data && tags.data.length === 0 ? <EmptyState label="暂无标签。" /> : null}
        {tags.data && tags.data.length > 0 ? (
          <ul className="m-0 flex flex-wrap gap-2 p-0">
            {tags.data.map((tag) => (
              <li key={tag.id} className="list-none">
                <Link
                  to={`/tag/${tag.id}`}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] text-ink-muted transition-colors hover:border-line-strong hover:bg-surface-muted hover:text-ink"
                >
                  <Hash size={13} aria-hidden="true" className="shrink-0 text-ink-subtle" />
                  <span className="max-w-48 truncate">{tag.name || tag.id}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </section>
  );
}
