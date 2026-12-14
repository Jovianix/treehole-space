import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useIsMutating, useQueryClient } from '@tanstack/react-query';
import { Pin } from 'lucide-react';
import { model } from '@treehole/proto';

import {
  flattenPostPages,
  flattenThreadPages,
  useProfile,
  useThread,
  useThreadFeed,
  useThreadPosts,
} from './forum-data';
import {
  PostInteractionControls,
  ThreadFooter,
  ThreadInteractionControls,
  useThreadActions,
} from './interaction-controls';
import type { PostView, TreeHoleClient } from '@treehole/api';
import { ReplyComposer } from './features/compose/composers';
import { ComposeLink } from './features/compose/compose-link';
import { markThreadRead } from './forum-cache';
import { CategoryPicker } from './features/forum/category-picker';
import { useFeedLinks } from './features/forum/feed-links';
import { ReadingContent, readingPreferences, threadNotice } from './features/forum/reading';
import { isThreadNotFound } from './errors';
import {
  PostContent,
  ThreadCategoryLabel,
  ThreadList,
  ThreadReplyList,
  ThreadStats,
  ThreadTags,
} from './features/forum/forum-components';
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { cn } from './shared/lib/cn';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';

interface ThreadFeedPageProps {
  readonly client: TreeHoleClient;
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

export function ThreadFeedPage({ client, mode, categoryId, tagId }: ThreadFeedPageProps) {
  const location = useLocation();
  const deletedThreadId = location.state?.deletedThreadId;
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const query = useThreadFeed(client, { mode, categoryId, tagId });
  const threads = flattenThreadPages(query.data);

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <FeedSwitch client={client} />
          <CategoryPicker client={client} categoryId={categoryId} />
        </div>
        <ComposeLink
          label="新建主题"
          categoryId={categoryId}
          className="hidden shrink-0 px-4 lg:inline-flex"
        />
      </header>
      {deletedThreadId ? (
        <p
          role="status"
          className="m-0 rounded-lg bg-brand-soft px-3 py-2 text-[13px] text-brand-strong"
        >
          主题 #{deletedThreadId} 已删除。{' '}
          <Link to={`/thread/${deletedThreadId}`}>重新读取主题</Link>
        </p>
      ) : null}
      {query.isPending ? <LoadingState label="加载主题中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? (
        <EmptyState label="暂无主题。" />
      ) : null}
      <ThreadList threads={threads} keyPrefix={mode} preferences={preferences} />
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

function FeedSwitch({ client }: { readonly client: TreeHoleClient }) {
  const links = useFeedLinks(client);

  return (
    <nav aria-label="主题流" className="flex shrink-0 items-center gap-1 sm:gap-2">
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            cn(
              'inline-flex h-9 items-center border-b-2 px-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-2.5',
              isActive
                ? 'border-brand text-brand'
                : 'border-transparent text-ink hover:text-brand',
            )
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

const replySorts = [
  [model.Sort.SORTASC, '最早'],
  [model.Sort.SORTDESC, '最新'],
  [model.Sort.SORTPOPULAR, '热门'],
] as const;

function replyTabClass(active: boolean) {
  return cn(
    'relative inline-flex h-8 items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50',
    active
      ? 'text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-brand'
      : 'text-ink-muted hover:text-ink',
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
  const subscriptionPending = useIsMutating({ mutationKey: ['subscription-write', threadId] }) > 0;
  const [onlyAuthor, setOnlyAuthor] = useState(false);
  const [postSort, setPostSort] = useState(model.Sort.SORTASC);
  const [replyTarget, setReplyTarget] = useState<Pick<PostView, 'id' | 'floor'> | 'thread' | null>(
    null,
  );
  const [sentPost, setSentPost] = useState<PostView | null>(null);
  const interactionPending = useIsMutating({ mutationKey: ['thread-interaction', threadId] }) > 0;
  const creationPending = useIsMutating({ mutationKey: ['create-post', threadId] }) > 0;
  const moderationPending = useIsMutating({ mutationKey: ['moderation', threadId] }) > 0;
  const queryClient = useQueryClient();
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const thread = useThread(client, threadId);
  const threadActions = useThreadActions(client, threadId);
  useEffect(() => {
    markThreadRead(queryClient, threadId);
  }, [queryClient, threadId]);
  const missing = isThreadNotFound(thread.error);
  const posts = useThreadPosts(client, threadId, onlyAuthor, postSort, !missing, targetFloor);
  const postItems = flattenPostPages(posts.data);
  const currentReplyTarget = replyTarget === 'thread' ? null : replyTarget;
  const loadedTarget =
    currentReplyTarget && postItems.find((post) => post.id === currentReplyTarget.id);
  const targetUnavailable =
    loadedTarget?.status === model.PostStatus.POSTSTATUSKILLED ||
    loadedTarget?.status === model.PostStatus.POSTSTATUSHIDE;

  function openReply(post?: PostView) {
    setReplyTarget(post ? { id: post.id, floor: post.floor } : 'thread');
    if (replyTarget) {
      document
        .querySelector<HTMLTextAreaElement>('#reply-composer textarea')
        ?.focus({ preventScroll: true });
    }
  }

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

  const threadControls = {
    client,
    actions: threadActions,
    onReply: () => openReply(),
    replyExpanded: replyTarget === 'thread',
    disabled: creationPending || interactionPending || moderationPending || subscriptionPending,
  };

  const onlyAuthorControl = (
    <button
      type="button"
      aria-pressed={onlyAuthor}
      disabled={creationPending}
      className={replyTabClass(onlyAuthor)}
      onClick={() => {
        setTargetFloor('0');
        if (postSort === model.Sort.SORTPOPULAR) setPostSort(model.Sort.SORTASC);
        setOnlyAuthor((value) => !value);
      }}
    >
      只看楼主
    </button>
  );

  const sortControl = (
    <div role="group" aria-label="回复排序" className="flex items-center gap-4">
      {replySorts
        .filter(([sort]) => sort !== model.Sort.SORTPOPULAR || !onlyAuthor)
        .map(([sort, label]) => (
          <button
            key={sort}
            type="button"
            aria-pressed={postSort === sort}
            disabled={creationPending}
            className={replyTabClass(postSort === sort)}
            onClick={() => {
              setTargetFloor('0');
              setPostSort(sort);
            }}
          >
            {label}
          </button>
        ))}
    </div>
  );

  return (
    <section className="space-y-6">
      {thread.isPending ? <LoadingState label="加载主题中…" /> : null}
      {thread.isError ? <RequestError error={thread.error} /> : null}
      {thread.data ? (
        <article>
          <ReadingContent notice={threadNotice(thread.data)}>
            <header className="space-y-2.5 border-b border-line pb-4">
              <h2 className="m-0 flex items-start gap-2 text-[24px] font-semibold leading-snug tracking-tight text-ink lg:text-[28px]">
                {thread.data.isTop ? (
                  <Pin
                    size={18}
                    aria-hidden="true"
                    className="mt-2 shrink-0 text-ink-subtle"
                    fill="currentColor"
                  />
                ) : null}
                <span className="min-w-0 break-words">
                  {thread.data.title || `主题 ${thread.data.id || threadId}`}
                </span>
              </h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <ThreadCategoryLabel
                  categoryId={thread.data.categoryId}
                  categoryName={thread.data.categoryName}
                />
                <ThreadTags tags={thread.data.tags} />
                <span className="ml-auto whitespace-nowrap tabular-nums text-ink-subtle">
                  主题 #{thread.data.id}
                </span>
              </div>
            </header>
            <div className="pt-4">
              <PostContent post={thread.data} isAuthor />
            </div>
          </ReadingContent>
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <ThreadStats thread={thread.data} />
            <ThreadInteractionControls thread={thread.data} {...threadControls} />
          </footer>
        </article>
      ) : null}
      {thread.data ? <div role="separator" aria-hidden="true" className="h-px bg-line" /> : null}

      {sentPost ? (
        <p
          role="status"
          className="m-0 rounded-lg bg-brand-soft px-3 py-2 text-[13px] text-brand-strong"
        >
          已发送第 {sentPost.floor} 楼（回复编号 {sentPost.id}）。
        </p>
      ) : null}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-1 text-base leading-6 lg:pb-0">
          <h3 className="m-0 flex h-8 items-center gap-2 font-bold text-ink">
            回复
            {thread.data?.replyCount ? (
              <span className="font-mono text-xs font-medium tabular-nums text-ink-subtle">
                {thread.data.replyCount}
              </span>
            ) : null}
          </h3>
          <div className="ml-auto flex items-center gap-4 border-b border-line lg:border-0">
            {sortControl}
            {onlyAuthorControl}
          </div>
        </div>
        {targetFloor !== '0' ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-ink-muted">
            <span className="min-w-0">
              定位目标：第 <span className="font-mono tabular-nums">{targetFloor}</span> 楼。
              {!posts.isFetching &&
              !posts.isError &&
              !postItems.some((post) => post.floor === targetFloor)
                ? '当前读取范围内未找到目标楼层。'
                : ''}
            </span>
            <button
              type="button"
              onClick={() => setTargetFloor('0')}
              className="ml-auto shrink-0 font-medium text-brand transition-colors hover:text-brand-strong"
            >
              从第 1 楼查看
            </button>
          </div>
        ) : null}
        {posts.isPending ? <LoadingState label="加载回复中…" /> : null}
        {posts.isError ? <RequestError error={posts.error} /> : null}
        {posts.hasPreviousPage && (
          <button
            type="button"
            disabled={posts.isFetching}
            onClick={() => void posts.fetchPreviousPage({ cancelRefetch: false })}
            className="w-full rounded-lg border border-dashed border-line py-2 text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
          >
            {posts.isFetchingPreviousPage ? '加载中…' : '加载之前的帖子'}
          </button>
        )}
        <ThreadReplyList
          preferences={preferences}
          posts={postItems}
          keyPrefix={threadId}
          authorIdentityName={thread.data?.identityName}
          onJumpToFloor={(floor) => {
            scrolledFloor.current = null;
            setTargetFloor(floor);
          }}
          renderActions={(post) => (
            <PostInteractionControls
              client={client}
              threadId={threadId}
              post={post}
              disabled={
                creationPending || interactionPending || moderationPending || subscriptionPending
              }
              replyExpanded={currentReplyTarget?.id === post.id}
              onReply={thread.data?.id && !thread.data.isReadOnly ? () => openReply(post) : undefined}
            />
          )}
        />
        {!posts.isPending && !posts.isError && postItems.length === 0 ? (
          <EmptyState label="暂无回复。" />
        ) : null}
        {thread.data && posts.isSuccess && !posts.hasNextPage ? (
          <ThreadFooter thread={thread.data} {...threadControls} />
        ) : null}
        <InfiniteScrollTrigger
          hasMore={posts.isSuccess ? posts.hasNextPage : undefined}
          isLoading={posts.isFetching}
          showEnd={Boolean(thread.data)}
          endLabel="没有更多回复"
          onLoadMore={() => void posts.fetchNextPage({ cancelRefetch: false })}
        />
      </section>
      {thread.data?.id && replyTarget ? (
        <ReplyComposer
          client={client}
          thread={thread.data}
          targetUnavailable={targetUnavailable}
          replyTo={currentReplyTarget}
          disabled={
            moderationPending || creationPending || interactionPending || subscriptionPending
          }
          onClose={() => setReplyTarget(null)}
          onSent={(post) => {
            scrolledFloor.current = null;
            setTargetFloor(postSort === model.Sort.SORTASC ? post.floor : '0');
            setSentPost(post);
            setReplyTarget(null);
            setOnlyAuthor(false);
            if (postSort === model.Sort.SORTPOPULAR) setPostSort(model.Sort.SORTDESC);
          }}
        />
      ) : null}
    </section>
  );
}
