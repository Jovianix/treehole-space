import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import type { PostView, ThreadView } from '@treehole/api';

interface ThreadCardProps {
  readonly thread: ThreadView;
  readonly children?: ReactNode;
}

export function ThreadCard({ thread, children }: ThreadCardProps) {
  const threadLabel = thread.title || `主题 ${thread.id || '未知'}`;

  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="m-0 text-base font-semibold leading-6 text-ink sm:text-lg">
        {thread.id ? <Link to={`/thread/${thread.id}`}>{threadLabel}</Link> : threadLabel}
      </h3>
      {thread.categoryName ? (
        <p className="mt-2 text-xs font-medium text-brand">版块：{thread.categoryName}</p>
      ) : null}
      {thread.preview || thread.content ? (
        <p className="mt-3 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-ink-muted">
          {thread.preview || thread.content}
        </p>
      ) : null}
      <p className="mt-4 text-xs text-ink-muted">
        浏览 {thread.viewCount} · 回复 {thread.replyCount} · 点赞 {thread.likeCount}
      </p>
      {children ? <div className="mt-4 border-t border-line pt-3">{children}</div> : null}
    </article>
  );
}

interface ThreadListProps {
  readonly threads: readonly ThreadView[];
  readonly keyPrefix: string;
  readonly renderActions?: (thread: ThreadView) => ReactNode;
}

export function ThreadList({ threads, keyPrefix, renderActions }: ThreadListProps) {
  return (
    <ul className="m-0 list-none space-y-3 p-0">
      {threads.map((thread, index) => (
        <li key={thread.id || `${keyPrefix}-${index}`}>
          <ThreadCard thread={thread}>{renderActions ? renderActions(thread) : null}</ThreadCard>
        </li>
      ))}
    </ul>
  );
}

interface PostCardProps {
  readonly post: PostView;
  readonly index?: number;
  readonly children?: ReactNode;
  readonly showThreadLink?: boolean;
}

export function PostCard({ post, index = 0, children, showThreadLink = false }: PostCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
      {showThreadLink ? (
        <h3 className="m-0 text-sm font-semibold text-ink">
          <Link to={`/thread/${post.threadId}`}>{post.threadTitle || `主题 ${post.threadId}`}</Link>
        </h3>
      ) : null}
      <h4 className="m-0 text-sm font-semibold text-ink">第 {post.floor || index + 1} 楼</h4>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink-muted">
        {post.preview || post.content}
      </p>
      <p className="mt-4 text-xs text-ink-muted">点赞 {post.likeCount}</p>
      {children ? <div className="mt-4 border-t border-line pt-3">{children}</div> : null}
    </article>
  );
}

interface PostListProps {
  readonly posts: readonly PostView[];
  readonly keyPrefix: string;
  readonly showThreadLink?: boolean;
  readonly renderActions?: (post: PostView) => ReactNode;
}

export function PostList({
  posts,
  keyPrefix,
  showThreadLink = false,
  renderActions,
}: PostListProps) {
  return (
    <ol className="m-0 list-none space-y-3 p-0">
      {posts.map((post, index) => (
        <li key={post.id || `${keyPrefix}-${index}`}>
          <PostCard post={post} index={index} showThreadLink={showThreadLink}>
            {renderActions ? renderActions(post) : null}
          </PostCard>
        </li>
      ))}
    </ol>
  );
}
