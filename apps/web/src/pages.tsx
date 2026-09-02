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
    <section>
      <h2>{title}</h2>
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
        <button
          type="button"
          onClick={() => void query.fetchNextPage()}
          disabled={query.isFetchingNextPage}
        >
          {query.isFetchingNextPage ? '加载中…' : '加载更多'}
        </button>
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
    <section>
      <p>
        <Link to="/">返回时间线</Link>
      </p>
      {thread.isPending ? <LoadingState label="加载主题中…" /> : null}
      {thread.isError ? <RequestError error={thread.error} /> : null}
      {thread.data ? (
        <article>
          <h2>{thread.data.title || `主题 ${thread.data.id || threadId}`}</h2>
          {thread.data.categoryName ? <p>版块：{thread.data.categoryName}</p> : null}
          <p>{thread.data.content || thread.data.preview}</p>
          <ThreadInteractionControls client={client} thread={thread.data} />
        </article>
      ) : null}

      <section>
        <h3>回复</h3>
        <label>
          <input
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
          <button
            type="button"
            onClick={() => void posts.fetchNextPage()}
            disabled={posts.isFetchingNextPage}
          >
            {posts.isFetchingNextPage ? '加载中…' : '加载更多回复'}
          </button>
        ) : postItems.length > 0 ? (
          <p>没有更多回复。</p>
        ) : !posts.isPending && !posts.isError ? (
          <p>暂无回复。</p>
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
    <section>
      <h2>搜索主题</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(input.trim());
        }}
      >
        <label>
          关键词
          <input value={input} onChange={(event) => setInput(event.target.value)} required />
        </label>{' '}
        <button type="submit">搜索</button>
      </form>
      {results.isPending && submitted ? <LoadingState label="搜索中…" /> : null}
      {results.isError ? <RequestError error={results.error} /> : null}
      {results.data ? (
        results.data.length > 0 ? (
          <ul>
            {results.data.map((thread, index) => (
              <li key={thread.id || `search-${index}`}>
                <Link to={`/thread/${thread.id}`}>{thread.title || `主题 ${thread.id}`}</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>没有匹配的主题。</p>
        )
      ) : null}
    </section>
  );
}
