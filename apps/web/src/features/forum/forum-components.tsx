import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Beer, CornerUpLeft, Eye, MessageCircle, Pin, ThumbsDown, ThumbsUp } from 'lucide-react';

import { epochTimeToIso } from '@treehole/api';
import { model } from '@treehole/proto';
import type { PostReplyView, PostView, ThreadView } from '@treehole/api';

import { categoryBadgeClass, categoryMarkerClass } from '../../shared/category-colors';
import { formatDateTime, formatRelativeTime } from '../../shared/date';
import { cn } from '../../shared/lib/cn';
import { MarkdownContent } from '../../shared/markdown/markdown-content';

import { RsaPublicKeyBar } from '../rsa/rsa-dialogs';
import { postNotice, ReadingContent, threadNotice, type ReadingPreferences } from './reading';

function RelativeTime({
  value,
  className,
}: {
  readonly value: string;
  readonly className?: string;
}) {
  return (
    <time
      className={cn('shrink-0 text-[11.5px] tabular-nums text-ink-subtle', className)}
      dateTime={value || undefined}
      title={formatDateTime(value)}
    >
      {formatRelativeTime(value)}
    </time>
  );
}

const threadStatColumns =
  'hidden shrink-0 grid-cols-[3.5rem_4rem_3.5rem_6rem] items-center text-center lg:@xl:grid';

interface ThreadListCardProps {
  readonly preferences?: ReadingPreferences;
  readonly thread: ThreadView;
}

export function ThreadListCard({ thread, preferences }: ThreadListCardProps) {
  const threadLabel = thread.title || `主题 ${thread.id || '未知'}`;
  const latestActivityAt =
    thread.lastReplyAt && thread.lastReplyAt !== '0'
      ? epochTimeToIso(thread.lastReplyAt) || thread.createdAt
      : thread.createdAt;
  const dimmed = Boolean(preferences?.dimRead && thread.hasRead);
  const score = voteScore(thread.likeCount, thread.hateCount);

  return (
    <article className="relative py-3">
      <ReadingContent notice={threadNotice(thread, preferences)}>
        {thread.id ? (
          <Link
            to={`/thread/${thread.id}`}
            aria-label={threadLabel}
            className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
        ) : null}
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                'm-0 line-clamp-2 break-words text-[15.5px] font-semibold leading-6 tracking-[-0.01em] text-ink lg:text-base',
                dimmed && 'font-medium text-ink-muted',
              )}
            >
              {thread.isTop ? (
                <Pin
                  size={14}
                  aria-hidden="true"
                  fill="currentColor"
                  className="mr-1 inline align-[-2px] text-ink-subtle"
                />
              ) : null}
              {threadLabel}
            </h3>
            {thread.preview || thread.content ? (
              <p
                className={cn(
                  'mt-0.5 line-clamp-2 whitespace-pre-wrap break-words text-[13px] leading-5 text-ink-muted',
                  dimmed && 'text-ink-subtle',
                )}
              >
                {thread.preview || thread.content}
              </p>
            ) : null}
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-ink-muted empty:hidden">
                {thread.categoryName && (
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 shrink-0 rounded-full',
                        categoryMarkerClass(thread.categoryId),
                      )}
                    />
                    <span className="truncate">{thread.categoryName}</span>
                  </span>
                )}
                <ThreadTags tags={thread.tags} />
              </div>
              <p className="m-0 ml-auto flex items-center gap-1.5 whitespace-nowrap text-xs tabular-nums text-ink-subtle lg:@xl:hidden">
                <span>{thread.replyCount} 回复</span>
                <span aria-hidden="true">·</span>
                <span>{thread.viewCount} 浏览</span>
                <span aria-hidden="true">·</span>
                <span>{score} 净赞</span>
                <span aria-hidden="true">·</span>
                <RelativeTime value={latestActivityAt} className="text-[12px]" />
              </p>
            </div>
          </div>
          <div className={cn(threadStatColumns, 'text-[13px] tabular-nums text-ink-muted')}>
            <span className="font-semibold" title={`回复 ${thread.replyCount}`}>
              {thread.replyCount}
            </span>
            <span title={`浏览 ${thread.viewCount}`}>{thread.viewCount}</span>
            <span title={`点赞 ${score}`}>{score}</span>
            <RelativeTime value={latestActivityAt} className="text-[13px] text-ink-muted" />
          </div>
        </div>
      </ReadingContent>
    </article>
  );
}

interface ThreadListProps {
  readonly preferences?: ReadingPreferences;
  readonly threads: readonly ThreadView[];
  readonly keyPrefix: string;
}

export function ThreadList({ threads, keyPrefix, preferences }: ThreadListProps) {
  if (!threads.length) return null;

  return (
    <div className="@container">
      <div className="hidden items-center justify-between border-b border-line pb-2 text-[13px] font-medium text-ink-muted lg:@xl:flex">
        <span>主题</span>
        <div className={threadStatColumns}>
          <span>回复</span>
          <span>浏览量</span>
          <span>净赞</span>
          <span>最新活动</span>
        </div>
      </div>
      <ul className="m-0 list-none divide-y divide-line p-0">
        {threads.map((thread, index) => (
          <li key={thread.id || `${keyPrefix}-${index}`}>
            <ThreadListCard thread={thread} preferences={preferences} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ThreadTags({ tags }: { readonly tags: ThreadView['tags'] }) {
  return tags.map((tag) => (
    <span key={tag.id} className="inline-flex min-w-0 items-center gap-1.5 text-ink-muted">
      <span aria-hidden="true" className="size-2 shrink-0 bg-ink-subtle/70" />
      <span className="truncate">{tag.name}</span>
    </span>
  ));
}

export function ThreadCategoryLabel({
  categoryId,
  categoryName,
}: {
  readonly categoryId: string;
  readonly categoryName: string;
}) {
  if (!categoryName) {
    return null;
  }

  return (
    <p className="m-0 flex min-w-0 items-center">
      <span
        className={cn(
          'inline-flex max-w-full items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium',
          categoryBadgeClass(categoryId),
        )}
      >
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current opacity-60" />
        <span className="truncate">{categoryName}</span>
      </span>
    </p>
  );
}

export function ThreadStats({ thread }: { readonly thread: ThreadView }) {
  return (
    <div className="flex shrink-0 items-center gap-3 text-[13px] tabular-nums text-ink-subtle">
      <span className="inline-flex items-center gap-1" title={`浏览 ${thread.viewCount}`}>
        <Eye size={16} aria-hidden="true" />
        <span>{thread.viewCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`回复 ${thread.replyCount}`}>
        <MessageCircle size={16} aria-hidden="true" />
        <span>{thread.replyCount}</span>
      </span>
    </div>
  );
}

export function PostStats({ post }: { readonly post: PostView }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] tabular-nums text-ink-subtle">
      <span className="inline-flex items-center gap-1" title={`点赞 ${post.likeCount}`}>
        <ThumbsUp size={13} aria-hidden="true" />
        <span>{post.likeCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`点踩 ${post.hateCount}`}>
        <ThumbsDown size={13} aria-hidden="true" />
        <span>{post.hateCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`感谢 ${post.appreciationCount}`}>
        <Beer size={13} aria-hidden="true" />
        <span>{post.appreciationCount}</span>
      </span>
    </div>
  );
}

export function PostContent({
  post,
  isAuthor,
  onJumpToFloor,
}: {
  readonly post: ThreadView | PostView;
  readonly isAuthor: boolean;
  readonly onJumpToFloor?: (floor: string) => void;
}) {
  return (
    <>
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate text-[15px] font-semibold text-ink-muted">
            {post.identityName || '未知身份'}
          </span>
          {isAuthor ? <AuthorBadge /> : null}
        </div>
        <p className="m-0 flex shrink-0 items-center gap-2 text-[13px] tabular-nums text-ink-subtle">
          {'floor' in post ? (
            <>
              <span># {post.floor || '—'}</span>
              <span aria-hidden="true">·</span>
            </>
          ) : null}
          <RelativeTime value={post.createdAt} className="text-[13px]" />
        </p>
      </header>
      {'replyTo' in post && post.replyTo ? (
        <PostReplyReference replyTo={post.replyTo} onJumpToFloor={onJumpToFloor} />
      ) : null}
      <MarkdownContent
        className="mt-3 text-[15px] leading-7 text-ink lg:text-base"
        content={post.content || post.preview}
      />
      <RsaPublicKeyBar rawContent={post.content || post.preview} />
    </>
  );
}

interface ThreadReplyListProps {
  readonly preferences?: ReadingPreferences;
  readonly posts: readonly PostView[];
  readonly keyPrefix: string;
  readonly authorIdentityName?: string;
  readonly renderActions?: (post: PostView) => ReactNode;
  readonly onJumpToFloor?: (floor: string) => void;
}

/** A flat reply stream used on the thread page, separate from personal post cards. */
export function ThreadReplyList({
  posts,
  keyPrefix,
  authorIdentityName,
  preferences,
  renderActions,
  onJumpToFloor,
}: ThreadReplyListProps) {
  return (
    <ol className="m-0 list-none divide-y divide-line p-0">
      {posts.map((post, index) => {
        if (post.status === model.PostStatus.POSTSTATUSKILLED) {
          return (
            <li
              id={`post-floor-${post.floor}`}
              key={post.id || `${keyPrefix}-${index}`}
              className="flex scroll-mt-24 items-center gap-3 py-3 text-xs text-ink-muted"
            >
              <span>此楼已被删除。</span>
              <span className="ml-auto font-mono tabular-nums text-ink-subtle"># {post.floor}</span>
            </li>
          );
        }
        const isAuthor = Boolean(
          authorIdentityName && post.identityName && post.identityName === authorIdentityName,
        );

        return (
          <li
            id={`post-floor-${post.floor}`}
            key={post.id || `${keyPrefix}-${index}`}
            className="scroll-mt-24 py-5 first:pt-0"
          >
            <ReadingContent notice={postNotice(post, preferences)} floor={post.floor}>
              <article>
                <PostContent post={post} isAuthor={isAuthor} onJumpToFloor={onJumpToFloor} />
                <footer className="mt-4 flex items-center justify-end">
                  {renderActions ? renderActions(post) : <PostStats post={post} />}
                </footer>
              </article>
            </ReadingContent>
          </li>
        );
      })}
    </ol>
  );
}

export function PostReplyReference({
  replyTo,
  onJumpToFloor,
}: {
  readonly replyTo: PostReplyView;
  readonly onJumpToFloor?: (floor: string) => void;
}) {
  const floorLabel = replyTo.floor !== '0' ? `${replyTo.floor} 楼` : '某条回复';
  const canJump = Boolean(onJumpToFloor && replyTo.floor !== '0');
  const body = (
    <>
      <span className="flex items-center gap-1 text-[11.5px] text-ink-subtle">
        <CornerUpLeft size={12} aria-hidden="true" className="shrink-0" />
        回复 {floorLabel}
        {replyTo.identityName ? ` · ${replyTo.identityName}` : ''}
      </span>
      {replyTo.preview ? (
        <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-ink-muted">
          {replyTo.preview}
        </span>
      ) : null}
    </>
  );
  const className =
    'mt-2 mb-2 block w-full rounded-r-md border-l-2 border-line-strong bg-surface-muted/70 py-1.5 pl-3 pr-2 text-left';

  if (canJump) {
    return (
      <button
        type="button"
        onClick={() => onJumpToFloor?.(replyTo.floor)}
        className={cn(
          className,
          'transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        )}
      >
        {body}
      </button>
    );
  }

  return <div className={className}>{body}</div>;
}

function AuthorBadge() {
  return (
    <span className="shrink-0 rounded bg-brand-soft px-1.5 py-0.5 text-[11px] font-medium text-brand-strong">
      楼主
    </span>
  );
}

function voteScore(likeCount: string, hateCount: string): string {
  return (BigInt(likeCount) - BigInt(hateCount)).toString();
}

interface PostCardProps {
  readonly post: PostView;
  readonly index?: number;
  readonly showThreadLink?: boolean;
}

export function PostCard({ post, index = 0, showThreadLink = false }: PostCardProps) {
  const threadTitle = post.threadTitle || `主题 ${post.threadId}`;
  const floor = post.floor || String(index + 1);
  const identityName = post.identityName || '未知身份';

  return (
    <article className="relative py-3">
      {showThreadLink && post.threadId ? (
        <Link
          to={`/thread/${post.threadId}${post.floor && post.floor !== '0' ? '?floor=' + post.floor : ''}`}
          aria-label={threadTitle}
          className="absolute inset-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      ) : null}
      <header className="flex items-baseline gap-3">
        <h3 className="m-0 min-w-0 flex-1 line-clamp-2 break-words text-[15.5px] font-semibold leading-6 tracking-[-0.01em] text-ink lg:text-base">
          {threadTitle}
        </h3>
        <RelativeTime value={post.createdAt} />
      </header>
      {post.status === model.PostStatus.POSTSTATUSKILLED ? (
        <p className="mt-1.5 text-sm text-ink-muted">此楼已被删除。 · # {floor}</p>
      ) : (
        <ReadingContent notice={postNotice(post)} floor={post.floor}>
          <MarkdownContent
            className="mt-0.5 line-clamp-3 text-[13px] leading-5 text-ink-muted [&_[data-thread-portal]]:relative [&_[data-thread-portal]]:z-20"
            content={post.content || post.preview}
          />
          <RsaPublicKeyBar rawContent={post.content || post.preview} />
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <p className="m-0 min-w-0 truncate font-mono text-[11.5px] tabular-nums text-ink-subtle">
              # {floor} · {identityName}
            </p>
            <PostStats post={post} />
          </div>
        </ReadingContent>
      )}
    </article>
  );
}

interface PostListProps {
  readonly posts: readonly PostView[];
  readonly keyPrefix: string;
  readonly showThreadLink?: boolean;
}

export function PostList({ posts, keyPrefix, showThreadLink = false }: PostListProps) {
  return (
    <ol className="m-0 list-none divide-y divide-line p-0">
      {posts.map((post, index) => (
        <li key={post.id || `${keyPrefix}-${index}`}>
          <PostCard post={post} index={index} showThreadLink={showThreadLink} />
        </li>
      ))}
    </ol>
  );
}
