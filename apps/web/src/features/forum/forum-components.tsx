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
    <article>
      <h3>
        {thread.id ? <Link to={`/thread/${thread.id}`}>{threadLabel}</Link> : threadLabel}
      </h3>
      {thread.categoryName ? <p>版块：{thread.categoryName}</p> : null}
      {thread.preview || thread.content ? <p>{thread.preview || thread.content}</p> : null}
      <p>
        浏览 {thread.viewCount} · 回复 {thread.replyCount} · 点赞 {thread.likeCount}
      </p>
      {children}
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
    <ul>
      {threads.map((thread, index) => (
        <li key={thread.id || `${keyPrefix}-${index}`}>
          <ThreadCard thread={thread}>
            {renderActions ? renderActions(thread) : null}
          </ThreadCard>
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
    <article>
      {showThreadLink ? (
        <h3>
          <Link to={`/thread/${post.threadId}`}>
            {post.threadTitle || `主题 ${post.threadId}`}
          </Link>
        </h3>
      ) : null}
      <h4>第 {post.floor || index + 1} 楼</h4>
      <p>{post.preview || post.content}</p>
      <p>点赞 {post.likeCount}</p>
      {children}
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
    <ol>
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
