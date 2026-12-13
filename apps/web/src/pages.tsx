import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useIsMutating, useMutation, useQueryClient } from '@tanstack/react-query';
import { Pin, Search } from 'lucide-react';
import { model } from '@treehole/proto';

import {
  flattenPostPages,
  flattenThreadPages,
  useProfile,
  useSearchThreads,
  useThread,
  useThreadFeed,
  useThreadPosts,
} from './forum-data';
import { PostInteractionControls, ThreadInteractionControls } from './interaction-controls';
import type { PostReplyView, PostView, TreeHoleClient } from '@treehole/api';
import { SubscriptionPanel } from './features/notifications/subscription-panel';
import { ReplyComposer } from './features/compose/composers';
import { ComposeLink } from './features/compose/compose-link';
import { readReplyDraft, saveReplyDraft, type ReplyDraft } from './features/compose/drafts';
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
} from './features/forum/forum-components';
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { parseThreadShortcut } from './shared/links';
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

function quotePost(post: PostView): PostReplyView {
  return {
    id: post.id,
    floor: post.floor,
    identityName: post.identityName,
    preview: post.preview || post.content,
  };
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
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const subscriptionPending = useIsMutating({ mutationKey: ['subscription-write', threadId] }) > 0;
  const [onlyAuthor, setOnlyAuthor] = useState(false);
  const [postSort, setPostSort] = useState(model.Sort.SORTASC);
  const [replyDraft, setReplyDraft] = useState<ReplyDraft | null>(null);
  const [draftSaved, setDraftSaved] = useState(true);
  const [sentPost, setSentPost] = useState<PostView | null>(null);
  const interactionPending = useIsMutating({ mutationKey: ['thread-interaction', threadId] }) > 0;
  const creationPending = useIsMutating({ mutationKey: ['create-post', threadId] }) > 0;
  const moderationPending = useIsMutating({ mutationKey: ['moderation', threadId] }) > 0;
  const queryClient = useQueryClient();
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const thread = useThread(client, threadId);
  useEffect(() => {
    markThreadRead(queryClient, threadId);
  }, [queryClient, threadId]);
  const missing = isThreadNotFound(thread.error);
  const posts = useThreadPosts(client, threadId, onlyAuthor, postSort, !missing, targetFloor);
  const postItems = flattenPostPages(posts.data);
  const replyTo = replyDraft?.replyTo;
  const loadedTarget = replyTo && postItems.find((post) => post.id === replyTo.id);
  const currentReplyTarget = loadedTarget
    ? loadedTarget.status === model.PostStatus.POSTSTATUSKILLED ||
      loadedTarget.status === model.PostStatus.POSTSTATUSHIDE
      ? null
      : quotePost(loadedTarget)
    : (replyTo ?? null);
  const editingReply = replyDraft !== null;
  const quotedId = currentReplyTarget?.id;

  function updateReply(draft: ReplyDraft) {
    setReplyDraft(draft);
    setDraftSaved(saveReplyDraft(threadId, draft));
  }

  function openReply(post?: PostView) {
    const draft = replyDraft ?? readReplyDraft(threadId) ?? { content: '', replyTo: null };
    updateReply({ ...draft, replyTo: post ? quotePost(post) : null });
  }

  useEffect(() => {
    if (editingReply) {
      document.getElementById('reply-composer')?.scrollIntoView({ block: 'start' });
    }
  }, [editingReply, quotedId]);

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
              <div className="flex items-center gap-2">
                <ThreadCategoryLabel
                  categoryId={thread.data.categoryId}
                  categoryName={thread.data.categoryName}
                />
                <span className="text-xs tabular-nums text-ink-subtle">主题 #{thread.data.id}</span>
              </div>
            </header>
            <div className="pt-4">
              <PostContent post={thread.data} isAuthor />
            </div>
          </ReadingContent>
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <ThreadStats thread={thread.data} />
            <ThreadInteractionControls
              client={client}
              thread={thread.data}
              onReply={() => openReply()}
              replyExpanded={editingReply && !currentReplyTarget}
              subscriptionOpen={subscriptionOpen}
              onToggleSubscription={() => setSubscriptionOpen((value) => !value)}
              disabled={
                creationPending || interactionPending || moderationPending || subscriptionPending
              }
            />
          </footer>
        </article>
      ) : null}
      {thread.data ? <div role="separator" aria-hidden="true" className="h-px bg-line" /> : null}

      {thread.data && subscriptionOpen ? (
        <SubscriptionPanel
          client={client}
          threadId={threadId}
          disabled={creationPending || interactionPending || moderationPending}
          onClose={() => setSubscriptionOpen(false)}
        />
      ) : null}
      {thread.data?.id && replyDraft ? (
        <ReplyComposer
          client={client}
          thread={thread.data}
          replyTo={currentReplyTarget}
          draft={replyDraft}
          saved={draftSaved}
          onContentChange={(content) => updateReply({ content, replyTo: currentReplyTarget })}
          onDiscard={() => updateReply({ content: '', replyTo: null })}
          disabled={
            moderationPending || creationPending || interactionPending || subscriptionPending
          }
          onSelectReply={(post) =>
            updateReply({ ...replyDraft, replyTo: post ? quotePost(post) : null })
          }
          onClose={() => setReplyDraft(null)}
          onSent={(post) => {
            scrolledFloor.current = null;
            setTargetFloor(postSort === model.Sort.SORTASC ? post.floor : '0');
            setSentPost(post);
            setReplyDraft(null);
            setOnlyAuthor(false);
            if (postSort === model.Sort.SORTPOPULAR) setPostSort(model.Sort.SORTDESC);
          }}
        />
      ) : null}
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
        <InfiniteScrollTrigger
          hasMore={posts.isPending || posts.isError ? undefined : posts.hasNextPage}
          isLoading={posts.isFetching}
          showEnd={postItems.length > 0}
          endLabel="没有更多回复"
          onLoadMore={() => void posts.fetchNextPage({ cancelRefetch: false })}
        />
      </section>
    </section>
  );
}

export function SearchPage({ client }: { readonly client: TreeHoleClient }) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState('');
  const results = useSearchThreads(client, submitted);
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const match = parseThreadShortcut(input);
  const hasResults = Boolean(results.data?.length);

  return (
    <section className="space-y-5">
      <header>
        <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">搜索</h2>
        <p className="mt-1 text-[13px] text-ink-muted">
          输入关键词查找主题，或输入 #编号 直达指定主题。
        </p>
      </header>
      <form
        className="relative"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(input.trim());
        }}
      >
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
        />
        <input
          className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-subtle hover:border-line-strong focus:border-brand focus:ring-3 focus:ring-brand/10"
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setSubmitted('');
          }}
          placeholder="关键词或 #编号"
          aria-label="搜索关键词"
        />
      </form>
      {!hasResults && match ? (
        <ThreadShortcut
          key={`${match.threadId}-${match.floor ?? ''}`}
          client={client}
          threadId={match.threadId}
          floor={match.floor}
        />
      ) : null}
      {results.isPending && submitted ? <LoadingState label="搜索中…" /> : null}
      {results.isError ? <RequestError error={results.error} /> : null}
      {results.data ? (
        hasResults ? (
          <ThreadList threads={results.data} keyPrefix="search" preferences={preferences} />
        ) : (
          <EmptyState label="没有匹配的主题。" />
        )
      ) : null}
    </section>
  );
}

function ThreadShortcut({
  client,
  threadId,
  floor,
}: {
  client: TreeHoleClient;
  threadId: string;
  floor?: number;
}) {
  const navigate = useNavigate();
  const lookup = useMutation({ mutationFn: () => client.getThread(threadId), retry: false });
  const target = `/thread/${threadId}${floor !== undefined ? `?floor=${floor}` : ''}`;
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-ink-muted">
      <span>
        主题编号{' '}
        <span className="font-mono tabular-nums text-ink">#{threadId.padStart(6, '0')}</span>
        {floor !== undefined ? (
          <span className="ml-1 font-mono tabular-nums text-ink-subtle">· 第 {floor} 楼</span>
        ) : null}
      </span>
      <button
        type="button"
        disabled={lookup.isPending}
        onClick={() => lookup.mutate(undefined, { onSuccess: () => navigate(target) })}
        className="ml-auto rounded-md px-2 py-1 font-medium text-brand transition-colors hover:bg-surface hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
      >
        {lookup.isPending ? '查找中…' : `前往 #${threadId.padStart(6, '0')}`}
      </button>
      {lookup.isError ? (
        <span role="alert" className="text-danger">
          帖子不存在
        </span>
      ) : null}
    </div>
  );
}
