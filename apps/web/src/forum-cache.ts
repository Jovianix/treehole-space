import type { InfiniteData, QueryClient, QueryKey } from '@tanstack/react-query';
import {
  int64ToString,
  normalizePost,
  normalizeThread,
  type PostView,
  type ThreadView,
} from '@treehole/api';
import { model } from '@treehole/proto';

import type { PostsPage, ThreadFeedPage } from './forum-data';
import { forumKeys } from './forum-keys';

export const threadListKeys = [
  forumKeys.threadFeeds,
  forumKeys.personalThreadFeeds,
  ['search-threads'],
] as const;

export function threadStateKeys(threadId: string): readonly QueryKey[] {
  return [forumKeys.thread(threadId), ...threadListKeys, forumKeys.profile];
}

export function postStateKeys(threadId: string): readonly QueryKey[] {
  return [...threadStateKeys(threadId), ['thread-posts', threadId], forumKeys.userPosts];
}

export async function cancelForumQueries(client: QueryClient, keys: readonly QueryKey[]) {
  await Promise.all(keys.map((queryKey) => client.cancelQueries({ queryKey })));
}

export async function refreshForumQueries(client: QueryClient, keys: readonly QueryKey[]) {
  await cancelForumQueries(client, keys);
  // Query failures remain query errors and never turn a confirmed write into a failed mutation.
  await Promise.all(
    keys.map((queryKey) =>
      client.invalidateQueries({
        queryKey,
        refetchType:
          queryKey[0] === 'profile' || queryKey[0] === 'unread-notification-count'
            ? 'all'
            : 'active',
      }),
    ),
  );
}

type Interaction = 'rate' | 'favorite' | 'appreciation';

export function updateThreadInteraction(
  client: QueryClient,
  id: string,
  response: model.Thread,
  action: Interaction,
) {
  const updated = normalizeThread(response);
  const rawPatch =
    action === 'rate'
      ? {
          likeCount: response.likeCount,
          hateCount: response.hateCount,
          isLike: response.isLike,
          isHate: response.isHate,
        }
      : action === 'favorite'
        ? { isFav: response.isFav }
        : { appreciationCount: response.appreciationCount, isAppreciated: response.isAppreciated };
  const patch =
    action === 'rate'
      ? {
          likeCount: updated.likeCount,
          hateCount: updated.hateCount,
          isLike: updated.isLike,
          isHate: updated.isHate,
        }
      : action === 'favorite'
        ? { isFav: updated.isFav }
        : { appreciationCount: updated.appreciationCount, isAppreciated: updated.isAppreciated };
  const update = (thread: ThreadView): ThreadView =>
    thread.id === id
      ? {
          ...thread,
          ...patch,
          raw: thread.raw ? { ...thread.raw, ...rawPatch } : undefined,
        }
      : thread;
  client.setQueryData<ThreadView>(forumKeys.thread(id), (thread) => thread && update(thread));
  for (const queryKey of [forumKeys.threadFeeds, forumKeys.personalThreadFeeds]) {
    client.setQueriesData<InfiniteData<ThreadFeedPage>>(
      { queryKey },
      (data) =>
        data && {
          ...data,
          pages: data.pages.map((page) => ({ ...page, items: page.items.map(update) })),
        },
    );
  }
  client.setQueriesData<readonly ThreadView[]>({ queryKey: ['search-threads'] }, (data) =>
    data?.map(update),
  );
}

export function markThreadRead(client: QueryClient, id: string) {
  for (const [key, data] of client.getQueriesData<InfiniteData<ThreadFeedPage>>({
    queryKey: forumKeys.threadFeeds,
  })) {
    if (
      !data?.pages.some((page) => page.items.some((thread) => thread.id === id && !thread.hasRead))
    )
      continue;
    const pages = data.pages.map((page) => ({
      ...page,
      items: page.items.map((thread) =>
        thread.id === id
          ? { ...thread, hasRead: true, raw: thread.raw && { ...thread.raw, hasRead: true } }
          : thread,
      ),
    }));
    client.setQueryData(
      key,
      { ...data, pages },
      { updatedAt: client.getQueryState(key)?.dataUpdatedAt },
    );
  }
}

export function updateCachedPosts(
  client: QueryClient,
  threadId: string,
  update: (post: PostView) => PostView,
) {
  for (const queryKey of [['thread-posts', threadId], forumKeys.userPosts]) {
    client.setQueriesData<InfiniteData<PostsPage>>(
      { queryKey },
      (data) =>
        data && {
          ...data,
          pages: data.pages.map((page) => ({ ...page, items: page.items.map(update) })),
        },
    );
  }
}

export function updatePostInteraction(
  client: QueryClient,
  threadId: string,
  id: string,
  response: model.Post,
  action: Exclude<Interaction, 'favorite'>,
) {
  const updated = normalizePost(response);
  const rawPatch =
    action === 'rate'
      ? {
          likeCount: response.likeCount,
          hateCount: response.hateCount,
          isLike: response.isLike,
          isHate: response.isHate,
        }
      : { appreciationCount: response.appreciationCount, isAppreciated: response.isAppreciated };
  const patch =
    action === 'rate'
      ? {
          likeCount: updated.likeCount,
          hateCount: updated.hateCount,
          isLike: updated.isLike,
          isHate: updated.isHate,
        }
      : { appreciationCount: updated.appreciationCount, isAppreciated: updated.isAppreciated };
  updateCachedPosts(client, threadId, (post) =>
    post.id === id
      ? {
          ...post,
          ...patch,
          raw: post.raw ? { ...post.raw, ...rawPatch } : undefined,
        }
      : post,
  );
}

export function markPostDeleted(client: QueryClient, threadId: string, id: string) {
  const patch = {
    status: model.PostStatus.POSTSTATUSKILLED,
    content: '[此帖已被删除]',
    preview: '[此帖已被删除]',
  };
  updateCachedPosts(client, threadId, (post) => {
    const raw = post.raw;
    const rawReply = raw?.replyToPost;
    const updatedRaw = raw
      ? {
          ...raw,
          ...(post.id === id ? patch : {}),
          ...(rawReply && int64ToString(rawReply.model?.id) === id
            ? { replyToPost: { ...rawReply, ...patch } }
            : {}),
        }
      : undefined;
    return {
      ...post,
      ...(post.id === id ? patch : {}),
      raw: updatedRaw,
      replyTo:
        post.replyTo?.id === id ? { ...post.replyTo, preview: '此楼已被删除。' } : post.replyTo,
    };
  });
}
