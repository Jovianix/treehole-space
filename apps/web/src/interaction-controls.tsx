import { model } from '@treehole/proto';
import type { PostView, ThreadView, TreeHoleClient } from '@treehole/api';

import { useProfile } from './forum-data';
import {
  usePostAppreciation,
  usePostRate,
  useThreadAppreciation,
  useThreadFavorite,
  useThreadRate,
} from './forum-mutations';
import { describeRequestError } from './errors';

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
    <section aria-label="主题互动">
      <button
        type="button"
        aria-pressed={thread.isLike}
        disabled={pending || !thread.id}
        onClick={() =>
          rate.mutate({
            threadId: thread.id,
            current: thread,
            button: model.RateType.RATETYPELIKE,
          })
        }
      >
        {thread.isLike ? '取消点赞' : '点赞'} ({thread.likeCount})
      </button>{' '}
      <button
        type="button"
        aria-pressed={thread.isHate}
        disabled={pending || !thread.id || (thread.disableHate && !thread.isHate)}
        onClick={() =>
          rate.mutate({
            threadId: thread.id,
            current: thread,
            button: model.RateType.RATETYPEHATE,
          })
        }
      >
        {thread.isHate ? '取消点踩' : '点踩'} ({thread.hateCount})
      </button>{' '}
      <button
        type="button"
        aria-pressed={thread.isFav}
        disabled={pending || !thread.id}
        onClick={() => favorite.mutate({ threadId: thread.id, isFav: !thread.isFav })}
      >
        {thread.isFav ? '取消收藏' : '收藏'}
      </button>{' '}
      <button
        type="button"
        disabled={pending || !thread.id || thread.isAppreciated || noFish}
        onClick={() => appreciation.mutate({ threadId: thread.id })}
      >
        {thread.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'} ({thread.appreciationCount})
      </button>
      <MutationError error={rate.error ?? favorite.error ?? appreciation.error} />
    </section>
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
    <section aria-label={`第 ${post.floor || '未知'} 楼互动`}>
      <button
        type="button"
        aria-pressed={post.isLike}
        disabled={pending || !post.id}
        onClick={() =>
          rate.mutate({
            postId: post.id,
            current: post,
            button: model.RateType.RATETYPELIKE,
          })
        }
      >
        {post.isLike ? '取消点赞' : '点赞'} ({post.likeCount})
      </button>{' '}
      <button
        type="button"
        aria-pressed={post.isHate}
        disabled={pending || !post.id || (post.disableHate && !post.isHate)}
        onClick={() =>
          rate.mutate({
            postId: post.id,
            current: post,
            button: model.RateType.RATETYPEHATE,
          })
        }
      >
        {post.isHate ? '取消点踩' : '点踩'} ({post.hateCount})
      </button>{' '}
      <button
        type="button"
        disabled={pending || !post.id || post.isAppreciated || noFish}
        onClick={() => appreciation.mutate({ postId: post.id })}
      >
        {post.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'} ({post.appreciationCount})
      </button>
      <MutationError error={rate.error ?? appreciation.error} />
    </section>
  );
}

function MutationError({ error }: { readonly error: Error | null }) {
  return error ? <p role="alert">{describeRequestError(error)}</p> : null;
}
