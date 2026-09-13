import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useIsMutating } from '@tanstack/react-query';
import { Bell, MessageCircle, Pin, Plus } from 'lucide-react';
import { model } from '@treehole/proto';

import {
  flattenPostPages,
  flattenThreadPages,
  useSearchThreads,
  useThread,
  useThreadFeed,
  useThreadPosts,
} from './forum-data';
import { PostInteractionControls, ThreadInteractionControls } from './interaction-controls';
import type { PostView, TreeHoleClient } from '@treehole/api';
import { SubscriptionPanel } from './features/notifications/subscription-panel';
import { ReplyComposer } from './features/compose/composers';
import { isThreadNotFound } from './errors';
import {
  AuthorBadge,
  ThreadCategoryLabel,
  ThreadList,
  ThreadReplyList,
  ThreadStats,
} from './features/forum/forum-components';
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { formatDateTime } from './shared/date';
import { cn } from './shared/lib/cn';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';
import { MarkdownContent } from './shared/markdown/markdown-content';

interface ThreadFeedPageProps {
  readonly client: TreeHoleClient;
  readonly title: string;
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

export function ThreadFeedPage({ client, title, mode, categoryId, tagId }: ThreadFeedPageProps) {
  const location = useLocation();
  const deletedThreadId = location.state?.deletedThreadId;
  const query = useThreadFeed(client, { mode, categoryId, tagId });
  const threads = flattenThreadPages(query.data);

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
        <Link
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-strong dark:text-canvas"
          to={categoryId ? `/new?category=${encodeURIComponent(categoryId)}` : '/new'}
        >
          <Plus size={16} aria-hidden="true" />
          新建主题
        </Link>
      </div>
      {deletedThreadId ? (
        <p role="status" className="rounded-lg bg-brand-soft p-3 text-sm text-brand-strong">
          主题 #{deletedThreadId} 已删除。{' '}
          <Link to={`/thread/${deletedThreadId}`}>重新读取主题</Link>
        </p>
      ) : null}
      {query.isPending ? <LoadingState label="加载主题中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? (
        <EmptyState label="暂无主题。" />
      ) : null}
      <ThreadList threads={threads} keyPrefix={mode} />
      <InfiniteScrollTrigger
        hasMore={query.isPending || query.isError ? undefined : query.hasNextPage}
        isLoading={query.isFetchingNextPage}
        showEnd={threads.length > 0}
        endLabel="没有更多主题"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

export function ThreadPage({
  client,
  threadId,
  initialFloor = '0',
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly initialFloor?: string;
}) {
  const [targetFloor, setTargetFloor] = useState(initialFloor);
  const scrolledFloor = useRef<string | null>(null);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const subscriptionPending = useIsMutating({ mutationKey: ['subscription-write', threadId] }) > 0;
  const [onlyAuthor, setOnlyAuthor] = useState(false);
  const [postSort, setPostSort] = useState(model.Sort.SORTASC);
  const [replyTarget, setReplyTarget] = useState<PostView | null | undefined>(undefined);
  const [sentPost, setSentPost] = useState<PostView | null>(null);
  const [replyPending, setReplyPending] = useState(false);
  const interactionPending = useIsMutating({ mutationKey: ['thread-interaction', threadId] }) > 0;
  const creationPending = useIsMutating({ mutationKey: ['create-post', threadId] }) > 0;
  const moderationPending = useIsMutating({ mutationKey: ['moderation', threadId] }) > 0;
  const thread = useThread(client, threadId);
  const missing = isThreadNotFound(thread.error);
  const posts = useThreadPosts(client, threadId, onlyAuthor, postSort, !missing, targetFloor);
  const postItems = flattenPostPages(posts.data);
  const currentReplyTarget = replyTarget
    ? (postItems.find((post) => post.id === replyTarget.id) ?? replyTarget)
    : null;

  useEffect(() => {
    if (replyTarget !== undefined) {
      document.getElementById('reply-composer')?.scrollIntoView({ block: 'start' });
    }
  }, [replyTarget]);

  useEffect(() => {
    if (targetFloor === '0' || scrolledFloor.current === targetFloor) return;
    const element = document.getElementById('post-floor-' + targetFloor);
    if (element) {
      element.scrollIntoView({ block: 'start' });
      scrolledFloor.current = targetFloor;
    }
  }, [targetFloor, posts.data]);

  if (missing) {
    return (
      <section className="space-y-4">
        <EmptyState label={`主题 #${threadId} 不存在。`} />
        <Link to="/">返回时间线</Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      {thread.isPending ? <LoadingState label="加载主题中…" /> : null}
      {thread.isError ? <RequestError error={thread.error} /> : null}
      {thread.data ? (
        <article className="space-y-0">
          <header className="space-y-3 border-b border-line pb-4">
            <h2 className="m-0 flex items-center gap-2 text-3xl font-semibold tracking-tight text-ink">
              {thread.data.isTop ? (
                <Pin
                  size={21}
                  aria-hidden="true"
                  className="shrink-0 text-ink-muted"
                  fill="currentColor"
                />
              ) : null}
              <span className="min-w-0">
                {thread.data.title || `主题 ${thread.data.id || threadId}`}
              </span>
            </h2>
            <ThreadCategoryLabel
              categoryId={thread.data.categoryId}
              categoryName={thread.data.categoryName}
            />
          </header>
          <div className="pt-4">
            <header className="flex items-center justify-between gap-3 text-sm">
              <p className="m-0 flex min-w-0 items-center gap-2 text-ink">
                <span className="truncate text-base font-semibold">
                  {thread.data.identityName || '未知身份'}
                </span>
                <AuthorBadge />
              </p>
              <time
                className="shrink-0 text-xs text-ink-muted"
                dateTime={thread.data.createdAt || undefined}
              >
                {formatDateTime(thread.data.createdAt)}
              </time>
            </header>
            <MarkdownContent
              className="mt-3"
              content={thread.data.content || thread.data.preview}
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
            <ThreadStats thread={thread.data} />
            <ThreadInteractionControls
              client={client}
              thread={thread.data}
              disabled={
                replyPending ||
                creationPending ||
                interactionPending ||
                moderationPending ||
                subscriptionPending
              }
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-xs">
            <span className="text-ink-muted">主题 #{thread.data.id}</span>
            <div className="ml-auto flex items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded-full px-2 aria-expanded:bg-brand-soft aria-expanded:text-brand aria-expanded:hover:text-brand-strong"
                aria-expanded={replyTarget !== undefined}
                disabled={
                  thread.data.isReadOnly ||
                  replyPending ||
                  creationPending ||
                  interactionPending ||
                  moderationPending ||
                  subscriptionPending
                }
                onClick={() => setReplyTarget(null)}
              >
                <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                {thread.data.isReadOnly ? '本主题帖禁止回复' : '回复主题'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded-full px-2 aria-expanded:bg-brand-soft aria-expanded:text-brand aria-expanded:hover:text-brand-strong"
                aria-expanded={subscriptionOpen}
                disabled={
                  replyPending ||
                  creationPending ||
                  interactionPending ||
                  moderationPending ||
                  subscriptionPending
                }
                onClick={() => setSubscriptionOpen((value) => !value)}
              >
                <Bell size={16} aria-hidden="true" className="shrink-0" />
                订阅设置
              </Button>
            </div>
          </div>
        </article>
      ) : null}
      {thread.data ? <div role="separator" aria-hidden="true" className="h-px bg-line" /> : null}

      {thread.data && subscriptionOpen ? (
        <SubscriptionPanel
          client={client}
          threadId={threadId}
          disabled={replyPending || creationPending || interactionPending || moderationPending}
          onClose={() => setSubscriptionOpen(false)}
        />
      ) : null}
      {thread.data && replyTarget !== undefined ? (
        <ReplyComposer
          client={client}
          thread={thread.data}
          replyTo={
            currentReplyTarget?.status === model.PostStatus.POSTSTATUSKILLED
              ? null
              : currentReplyTarget
          }
          disabled={
            moderationPending || creationPending || interactionPending || subscriptionPending
          }
          onSelectReply={setReplyTarget}
          onPendingChange={setReplyPending}
          onClose={() => setReplyTarget(undefined)}
          onSent={(post) => {
            setTargetFloor('0');
            setSentPost(post);
            setReplyTarget(undefined);
            setOnlyAuthor(false);
            setPostSort(model.Sort.SORTDESC);
          }}
        />
      ) : null}
      {sentPost ? (
        <p role="status" className="rounded-lg bg-brand-soft p-3 text-sm text-brand-strong">
          已发送第 {sentPost.floor} 楼（回复编号 {sentPost.id}），回复列表已切换为最新排序。
        </p>
      ) : null}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="m-0 text-xl font-semibold text-ink">回复</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <Button
              type="button"
              size="sm"
              disabled={
                posts.isFetching ||
                replyPending ||
                creationPending ||
                interactionPending ||
                moderationPending ||
                subscriptionPending
              }
              onClick={() => void posts.refetch()}
            >
              {posts.isFetching ? '读取中…' : '刷新回复'}
            </Button>
            <button
              type="button"
              aria-pressed={onlyAuthor}
              className={cn(
                'border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                onlyAuthor ? 'font-semibold text-ink' : 'text-ink-muted hover:text-ink',
              )}
              onClick={() => {
                setTargetFloor('0');
                setOnlyAuthor((value) => !value);
              }}
            >
              只看楼主
            </button>
            <button
              type="button"
              aria-pressed={postSort === model.Sort.SORTASC}
              className={cn(
                'border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                postSort === model.Sort.SORTASC
                  ? 'font-semibold text-ink'
                  : 'text-ink-muted hover:text-ink',
              )}
              onClick={() => {
                setTargetFloor('0');
                setPostSort(model.Sort.SORTASC);
              }}
            >
              最早
            </button>
            <button
              type="button"
              aria-pressed={postSort === model.Sort.SORTDESC}
              className={cn(
                'border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                postSort === model.Sort.SORTDESC
                  ? 'font-semibold text-ink'
                  : 'text-ink-muted hover:text-ink',
              )}
              onClick={() => {
                setTargetFloor('0');
                setPostSort(model.Sort.SORTDESC);
              }}
            >
              最新
            </button>
          </div>
        </div>
        {targetFloor !== '0' ? (
          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
            <span>
              通知目标：第 {targetFloor} 楼。
              {!posts.isFetching &&
              !posts.isError &&
              !postItems.some((post) => post.floor === targetFloor)
                ? '当前读取范围内未找到目标楼层。'
                : ''}
            </span>
            <Button type="button" size="sm" onClick={() => setTargetFloor('0')}>
              从第 1 楼查看
            </Button>
          </div>
        ) : null}
        {posts.isPending ? <LoadingState label="加载回复中…" /> : null}
        {posts.isError ? <RequestError error={posts.error} /> : null}
        <ThreadReplyList
          posts={postItems}
          keyPrefix={threadId}
          authorIdentityName={thread.data?.identityName}
          renderActions={(post) => (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded-full px-2 aria-expanded:bg-brand-soft aria-expanded:text-brand aria-expanded:hover:text-brand-strong"
                aria-expanded={currentReplyTarget?.id === post.id}
                disabled={
                  !thread.data ||
                  thread.data.isReadOnly ||
                  replyPending ||
                  creationPending ||
                  interactionPending ||
                  moderationPending ||
                  subscriptionPending
                }
                onClick={() => setReplyTarget(post)}
              >
                <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                回复
              </Button>
              <PostInteractionControls
                client={client}
                threadId={threadId}
                post={post}
                disabled={
                  replyPending ||
                  creationPending ||
                  interactionPending ||
                  moderationPending ||
                  subscriptionPending
                }
              />
            </div>
          )}
        />
        {!posts.isPending && !posts.isError && postItems.length === 0 ? (
          <EmptyState label="暂无回复。" />
        ) : null}
        <InfiniteScrollTrigger
          hasMore={posts.isPending || posts.isError ? undefined : posts.hasNextPage}
          isLoading={posts.isFetchingNextPage}
          showEnd={postItems.length > 0}
          endLabel="没有更多回复"
          onLoadMore={() => void posts.fetchNextPage()}
        />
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
