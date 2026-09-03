import { model } from '@treehole/proto';
import type { PostView, ThreadView, TreeHoleClient } from '@treehole/api';
import { Beer, Bookmark, ThumbsDown, ThumbsUp } from 'lucide-react';
import type { ReactNode } from 'react';

import { useProfile } from './forum-data';
import {
  usePostAppreciation,
  usePostRate,
  useThreadAppreciation,
  useThreadFavorite,
  useThreadRate,
} from './forum-mutations';
import { cn } from './shared/lib/cn';
import { RequestError } from './shared/ui/async-state';

/**
 * Detail-view actions keep each interaction's count next to its icon so the
 * value and the operation remain one control.
 */
export function ThreadInteractionControls({
  client,
  thread,
}: {
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
}) {
  const profile = useProfile(client);
  const rate = useThreadRate(client);
  const favorite = useThreadFavorite(client);
  const appreciation = useThreadAppreciation(client);
  const pending = rate.isPending || favorite.isPending || appreciation.isPending;
  const noFish = profile.data === undefined || profile.data.fishCount < 1;

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <section aria-label="主题互动" className="flex items-center gap-1">
        <IconActionButton
          label={thread.isLike ? '取消点赞' : '点赞'}
          pressed={thread.isLike}
          tone="like"
          count={thread.likeCount}
          disabled={pending || !thread.id}
          onClick={() =>
            rate.mutate({
              threadId: thread.id,
              current: thread,
              button: model.RateType.RATETYPELIKE,
            })
          }
        >
          <ThumbsUp size={17} aria-hidden="true" fill={thread.isLike ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isHate ? '取消点踩' : '点踩'}
          pressed={thread.isHate}
          tone="hate"
          count={thread.hateCount}
          disabled={pending || !thread.id || (thread.disableHate && !thread.isHate)}
          onClick={() =>
            rate.mutate({
              threadId: thread.id,
              current: thread,
              button: model.RateType.RATETYPEHATE,
            })
          }
        >
          <ThumbsDown size={17} aria-hidden="true" fill={thread.isHate ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isFav ? '取消收藏' : '收藏'}
          pressed={thread.isFav}
          tone="favorite"
          disabled={pending || !thread.id}
          onClick={() => favorite.mutate({ threadId: thread.id, isFav: !thread.isFav })}
        >
          <Bookmark size={17} aria-hidden="true" fill={thread.isFav ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'}
          pressed={thread.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={thread.appreciationCount}
          disabled={pending || !thread.id || thread.isAppreciated || noFish}
          onClick={() => appreciation.mutate({ threadId: thread.id })}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
      </section>
      <MutationError error={rate.error ?? favorite.error ?? appreciation.error} />
    </div>
  );
}

export function PostInteractionControls({
  client,
  threadId,
  post,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly post: PostView;
}) {
  const profile = useProfile(client);
  const rate = usePostRate(client, threadId);
  const appreciation = usePostAppreciation(client, threadId);
  const pending = rate.isPending || appreciation.isPending;
  const noFish = profile.data === undefined || profile.data.fishCount < 1;

  return (
    <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
      <section aria-label={`第 ${post.floor || '未知'} 楼互动`} className="flex items-center gap-1">
        <IconActionButton
          label={post.isLike ? '取消点赞' : '点赞'}
          pressed={post.isLike}
          tone="like"
          count={post.likeCount}
          disabled={pending || !post.id}
          onClick={() =>
            rate.mutate({
              postId: post.id,
              current: post,
              button: model.RateType.RATETYPELIKE,
            })
          }
        >
          <ThumbsUp size={17} aria-hidden="true" fill={post.isLike ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={post.isHate ? '取消点踩' : '点踩'}
          pressed={post.isHate}
          tone="hate"
          count={post.hateCount}
          disabled={pending || !post.id || (post.disableHate && !post.isHate)}
          onClick={() =>
            rate.mutate({
              postId: post.id,
              current: post,
              button: model.RateType.RATETYPEHATE,
            })
          }
        >
          <ThumbsDown size={17} aria-hidden="true" fill={post.isHate ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={post.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'}
          pressed={post.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={post.appreciationCount}
          disabled={pending || !post.id || post.isAppreciated || noFish}
          onClick={() => appreciation.mutate({ postId: post.id })}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
      </section>
      <MutationError error={rate.error ?? appreciation.error} />
    </div>
  );
}

type ActionTone = 'like' | 'hate' | 'favorite' | 'appreciate';

function IconActionButton({
  label,
  pressed,
  tone,
  activeStyle = 'filled',
  count,
  disabled,
  onClick,
  children,
}: {
  readonly label: string;
  readonly pressed?: boolean;
  readonly tone: ActionTone;
  readonly activeStyle?: 'filled' | 'appreciated';
  readonly count?: string;
  readonly disabled: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
}) {
  const toneClasses: Record<ActionTone, string> = {
    like: 'text-like hover:text-like',
    hate: 'text-hate hover:text-hate',
    favorite: 'text-brand hover:text-brand-strong',
    appreciate: 'text-appreciate hover:text-appreciate',
  };

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-8 items-center justify-center rounded-full text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50',
        count === undefined ? 'size-8' : 'gap-1 px-1.5',
        pressed
          ? activeStyle === 'appreciated'
            ? 'text-appreciate opacity-60'
            : toneClasses[tone]
          : 'hover:text-ink',
      )}
    >
      {children}
      {count !== undefined ? <span className="text-xs tabular-nums">{count}</span> : null}
    </button>
  );
}

function MutationError({ error }: { readonly error: Error | null }) {
  return error ? <RequestError error={error} /> : null;
}
