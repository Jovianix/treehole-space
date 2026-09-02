import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  flattenPostPages,
  flattenThreadPages,
  useSearchThreads,
  useThread,
  useThreadFeed,
  useThreadPosts,
} from './forum-data';
import { PostInteractionControls, ThreadInteractionControls } from './interaction-controls';
import type { TreeHoleClient } from '@treehole/api';
import { PostList, ThreadList } from './features/forum/forum-components';
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';

interface ThreadFeedPageProps {
  readonly client: TreeHoleClient;
  readonly title: string;
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

export function ThreadFeedPage({ client, title, mode, categoryId, tagId }: ThreadFeedPageProps) {
  const query = useThreadFeed(client, { mode, categoryId, tagId });
  const threads = flattenThreadPages(query.data);

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      {query.isPending ? <LoadingState label="加载主题中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? (
        <EmptyState label="暂无主题。" />
      ) : null}
      <ThreadList
        threads={threads}
        keyPrefix={mode}
        renderActions={(thread) => <ThreadInteractionControls client={client} thread={thread} />}
      />
      {query.hasNextPage ? (
        <Button
          type="button"
          onClick={() => void query.fetchNextPage()}
          disabled={query.isFetchingNextPage}
        >
          {query.isFetchingNextPage ? '加载中…' : '加载更多'}
        </Button>
      ) : threads.length > 0 ? (
        <p>没有更多主题。</p>
      ) : null}
    </section>
  );
}

export function ThreadPage({
  client,
  threadId,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
}) {
  const [onlyAuthor, setOnlyAuthor] = useState(false);
  const thread = useThread(client, threadId);
  const posts = useThreadPosts(client, threadId, onlyAuthor);
  const postItems = flattenPostPages(posts.data);

  return (
    <section className="space-y-5">
      <p className="text-sm">
        <Link className="font-medium" to="/">
          ← 返回时间线
        </Link>
      </p>
      {thread.isPending ? <LoadingState label="加载主题中…" /> : null}
      {thread.isError ? <RequestError error={thread.error} /> : null}
      {thread.data ? (
        <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {thread.data.title || `主题 ${thread.data.id || threadId}`}
          </h2>
          {thread.data.categoryName ? (
            <p className="mt-2 text-xs font-medium text-brand">版块：{thread.data.categoryName}</p>
          ) : null}
          <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-ink-muted">
            {thread.data.content || thread.data.preview}
          </p>
          <ThreadInteractionControls client={client} thread={thread.data} />
        </article>
      ) : null}

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-ink">回复</h3>
        <label className="inline-flex items-center gap-2 text-sm text-ink-muted">
          <input
            className="size-4 accent-brand"
            type="checkbox"
            checked={onlyAuthor}
            onChange={(event) => setOnlyAuthor(event.target.checked)}
          />{' '}
          只看楼主
        </label>
        {posts.isPending ? <LoadingState label="加载回复中…" /> : null}
        {posts.isError ? <RequestError error={posts.error} /> : null}
        <PostList
          posts={postItems}
          keyPrefix={threadId}
          renderActions={(post) => (
            <PostInteractionControls client={client} threadId={threadId} post={post} />
          )}
        />
        {posts.hasNextPage ? (
          <Button
            type="button"
            onClick={() => void posts.fetchNextPage()}
            disabled={posts.isFetchingNextPage}
          >
            {posts.isFetchingNextPage ? '加载中…' : '加载更多回复'}
          </Button>
        ) : postItems.length > 0 ? (
          <p className="text-sm text-ink-muted">没有更多回复。</p>
        ) : !posts.isPending && !posts.isError ? (
          <EmptyState label="暂无回复。" />
        ) : null}
      </section>
    </section>
  );
}

export function SearchPage({ client }: { readonly client: TreeHoleClient }) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState('');
  const results = useSearchThreads(client, submitted);

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">搜索主题</h2>
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(input.trim());
        }}
      >
        <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm font-medium text-ink">
          关键词
          <input
            className="min-h-10 rounded-lg border border-line bg-surface px-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            required
          />
        </label>{' '}
        <Button type="submit" variant="primary">
          搜索
        </Button>
      </form>
      {results.isPending && submitted ? <LoadingState label="搜索中…" /> : null}
      {results.isError ? <RequestError error={results.error} /> : null}
      {results.data ? (
        results.data.length > 0 ? (
          <ul className="m-0 space-y-2 p-0">
            {results.data.map((thread, index) => (
              <li
                key={thread.id || `search-${index}`}
                className="list-none rounded-xl border border-line bg-surface px-4 py-3 shadow-sm"
              >
                <Link className="font-medium" to={`/thread/${thread.id}`}>
                  {thread.title || `主题 ${thread.id}`}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState label="没有匹配的主题。" />
        )
      ) : null}
    </section>
  );
}
