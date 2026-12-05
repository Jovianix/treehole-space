import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Beer, Eye, MessageCircle, Pin, ThumbsDown, ThumbsUp } from 'lucide-react';

import { epochTimeToIso } from '@treehole/api';
import { model } from '@treehole/proto';
import type { PostReplyView, PostView, ThreadView } from '@treehole/api';

import { categoryMarkerClass } from '../../shared/category-colors';
import { formatDateTime } from '../../shared/date';
import { cn } from '../../shared/lib/cn';
import { MarkdownContent } from '../../shared/markdown/markdown-content';

import { postNotice, ReadingContent, threadNotice, type ReadingPreferences } from './reading';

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

  return (
    <article className="relative rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
      <ReadingContent notice={threadNotice(thread, preferences)}>
        {thread.id ? (
          <Link
            to={`/thread/${thread.id}`}
            aria-label={threadLabel}
            className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          />
        ) : null}
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              'm-0 flex min-w-0 items-center gap-2 text-base font-semibold leading-6 text-ink sm:text-lg',
              preferences?.dimRead && thread.hasRead && 'text-ink-muted opacity-65',
            )}
          >
            {thread.isTop ? (
              <Pin
                size={17}
                aria-hidden="true"
                className="shrink-0 text-ink-muted"
                fill="currentColor"
              />
            ) : null}
            <span className="min-w-0">{threadLabel}</span>
          </h3>
          <time
            className="shrink-0 pt-0.5 text-xs text-ink-muted"
            dateTime={latestActivityAt || undefined}
          >
            {formatDateTime(latestActivityAt)}
          </time>
        </div>
        {thread.preview || thread.content ? (
          <p
            className={cn(
              'mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-ink-muted',
              preferences?.dimRead && thread.hasRead && 'opacity-65',
            )}
          >
            {thread.preview || thread.content}
          </p>
        ) : null}
        <div
          className={cn(
            'mt-3 flex items-center gap-3 text-xs text-ink-muted',
            thread.categoryName ? 'justify-between' : 'justify-end',
          )}
        >
          {thread.categoryName ? (
            <p className="flex min-w-0 items-center gap-2 font-medium">
              <span
                aria-hidden="true"
                className={cn(
                  'size-3 shrink-0 rounded-[3px]',
                  categoryMarkerClass(thread.categoryId),
                )}
              />
              <span className="truncate">{thread.categoryName}</span>
            </p>
          ) : null}
          <p className="flex shrink-0 items-center gap-3 whitespace-nowrap">
            <span className="inline-flex items-center gap-1" title={`浏览 ${thread.viewCount}`}>
              <Eye size={14} aria-hidden="true" />
              <span>{thread.viewCount}</span>
            </span>
            <span className="inline-flex items-center gap-1" title={`回复 ${thread.replyCount}`}>
              <MessageCircle size={14} aria-hidden="true" />
              <span>{thread.replyCount}</span>
            </span>
            <span
              className="inline-flex items-center gap-1"
              title={`点赞 ${voteScore(thread.likeCount, thread.hateCount)}`}
            >
              <ThumbsUp size={14} aria-hidden="true" />
              <span>{voteScore(thread.likeCount, thread.hateCount)}</span>
            </span>
          </p>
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
  return (
    <ul className="m-0 list-none space-y-3 p-0">
      {threads.map((thread, index) => (
        <li key={thread.id || `${keyPrefix}-${index}`}>
          <ThreadListCard thread={thread} preferences={preferences} />
        </li>
      ))}
    </ul>
  );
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
    <p className="flex min-w-0 items-center gap-2 text-sm font-medium text-sidebar-muted">
      <span
        aria-hidden="true"
        className={cn('size-3 shrink-0 rounded-[3px]', categoryMarkerClass(categoryId))}
      />
      <span className="truncate">{categoryName}</span>
    </p>
  );
}

export function ThreadStats({ thread }: { readonly thread: ThreadView }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
      <span className="inline-flex items-center gap-1" title={`浏览 ${thread.viewCount}`}>
        <Eye size={14} aria-hidden="true" />
        <span>{thread.viewCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`回复 ${thread.replyCount}`}>
        <MessageCircle size={14} aria-hidden="true" />
        <span>{thread.replyCount}</span>
      </span>
    </div>
  );
}

export function PostStats({ post }: { readonly post: PostView }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
      <span className="inline-flex items-center gap-1" title={`点赞 ${post.likeCount}`}>
        <ThumbsUp size={14} aria-hidden="true" />
        <span>{post.likeCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`点踩 ${post.hateCount}`}>
        <ThumbsDown size={14} aria-hidden="true" />
        <span>{post.hateCount}</span>
      </span>
      <span className="inline-flex items-center gap-1" title={`感谢 ${post.appreciationCount}`}>
        <Beer size={14} aria-hidden="true" />
        <span>{post.appreciationCount}</span>
      </span>
    </div>
  );
}

interface ThreadReplyListProps {
  readonly preferences?: ReadingPreferences;
  readonly posts: readonly PostView[];
  readonly keyPrefix: string;
  readonly authorIdentityName?: string;
  readonly renderActions?: (post: PostView) => ReactNode;
}

/** A flat reply stream used on the thread page, separate from personal post cards. */
export function ThreadReplyList({
  posts,
  keyPrefix,
  authorIdentityName,
  preferences,
  renderActions,
}: ThreadReplyListProps) {
  return (
    <ol className="m-0 list-none divide-y divide-line p-0">
      {posts.map((post, index) => {
        if (post.status === model.PostStatus.POSTSTATUSKILLED) {
          return (
            <li
              id={`post-floor-${post.floor}`}
              key={post.id || `${keyPrefix}-${index}`}
              className="scroll-mt-20 py-5 text-sm text-ink-muted"
            >
              <p>此楼已被删除。</p>
              <p className="mt-2 text-xs"># {post.floor}</p>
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
            className="scroll-mt-20 pt-5 first:pt-0"
          >
            <ReadingContent notice={postNotice(post, preferences)} floor={post.floor}>
              <article className="pb-5">
                <header className="flex items-center justify-between gap-3 text-sm">
                  <p className="m-0 flex min-w-0 items-center gap-2 text-ink">
                    <span className="truncate text-base font-semibold">
                      {post.identityName || '未知身份'}
                    </span>
                    {isAuthor ? <AuthorBadge /> : null}
                  </p>
                  <time
                    className="shrink-0 text-xs text-ink-muted"
                    dateTime={post.createdAt || undefined}
                  >
                    {formatDateTime(post.createdAt)}
                  </time>
                </header>
                {post.replyTo ? <PostReplyReference replyTo={post.replyTo} /> : null}
                <MarkdownContent className="mt-3" content={post.content || post.preview} />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="shrink-0 text-xs text-ink-muted"># {post.floor || '—'}</span>
                  {renderActions ? renderActions(post) : <PostStats post={post} />}
                </div>
              </article>
            </ReadingContent>
          </li>
        );
      })}
    </ol>
  );
}

export function PostReplyReference({ replyTo }: { readonly replyTo: PostReplyView }) {
  const floorLabel = replyTo.floor !== '0' ? `${replyTo.floor} 楼` : '某条回复';

  return (
    <div className="mt-2 mb-3 border-l-4 border-line py-1.5 pl-3 pr-2 text-xs text-ink-muted">
      <p className="m-0">
        回复 {floorLabel}
        {replyTo.identityName ? ` · ${replyTo.identityName}` : ''}
      </p>
      {replyTo.preview ? (
        <p className="mt-1 line-clamp-2 whitespace-pre-wrap">{replyTo.preview}</p>
      ) : null}
    </div>
  );
}

export function AuthorBadge() {
  return (
    <span className="shrink-0 rounded-md bg-surface-muted px-1.5 py-0.5 text-[11px] font-medium text-ink-muted shadow-sm">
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
    <article className="relative rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
      {showThreadLink && post.threadId ? (
        <Link
          to={`/thread/${post.threadId}${post.floor && post.floor !== '0' ? '?floor=' + post.floor : ''}`}
          aria-label={threadTitle}
          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <h3 className="m-0 min-w-0 text-base font-semibold leading-6 text-ink sm:text-lg">
          {threadTitle}
        </h3>
        <time
          className="shrink-0 pt-0.5 text-xs text-ink-muted"
          dateTime={post.createdAt || undefined}
        >
          {formatDateTime(post.createdAt)}
        </time>
      </div>
      {post.status === model.PostStatus.POSTSTATUSKILLED ? (
        <p className="mt-3 text-sm text-ink-muted">此楼已被删除。 · # {floor}</p>
      ) : (
        <ReadingContent notice={postNotice(post)} floor={post.floor}>
          <MarkdownContent
            className="mt-3 text-sm leading-6 text-ink-muted [&_[data-thread-portal]]:relative [&_[data-thread-portal]]:z-20"
            content={post.content || post.preview}
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="m-0 min-w-0 truncate text-xs text-ink-muted">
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
    <ol className="m-0 list-none space-y-3 p-0">
      {posts.map((post, index) => (
        <li key={post.id || `${keyPrefix}-${index}`}>
          <PostCard post={post} index={index} showThreadLink={showThreadLink} />
        </li>
      ))}
    </ol>
  );
}
