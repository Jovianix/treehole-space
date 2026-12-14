import {
  useInfiniteQuery,
  infiniteQueryOptions,
  useIsMutating,
  useQuery,
  type InfiniteData,
} from '@tanstack/react-query';
import { useRef } from 'react';
import { model } from '@treehole/proto';
import {
  normalizeCategory,
  normalizeIdentityQuota,
  normalizeNotification,
  normalizePost,
  normalizeTag,
  normalizeThread,
  normalizeUser,
  type CategoryView,
  type IdentityQuotaView,
  type NotificationView,
  type PostView,
  type TagView,
  type ThreadView,
  type TreeHoleClient,
  type UserView,
} from '@treehole/api';

import { forumKeys } from './forum-keys';

export interface ThreadFeedOptions {
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

export interface ThreadFeedPage {
  readonly items: readonly ThreadView[];
  readonly nextCursor: string;
}

export interface PostsPage {
  readonly items: readonly PostView[];
  readonly nextCursor: string;
}

export interface NotificationsPage {
  readonly items: readonly NotificationView[];
  readonly nextCursor: string;
}

export type PersonalThreadFeedMode = 'threads' | 'favorites';

const THREAD_PAGE_SIZE = 20;

export function useProfileWritePending() {
  return (
    useIsMutating({
      predicate: (mutation) =>
        ['identity-write', 'settings-write', 'check-in'].includes(
          String(mutation.options.mutationKey?.[0]),
        ),
    }) > 0
  );
}

export function useProfile(client: TreeHoleClient) {
  return useQuery<UserView>({
    queryKey: forumKeys.profile,
    // Keep shared reads in flight across sidebar and profile remounts.
    queryFn: async () => normalizeUser((await client.getProfile()).response),
  });
}

export function useCategories(client: TreeHoleClient) {
  return useQuery<readonly CategoryView[]>({
    queryKey: forumKeys.categories,
    queryFn: async ({ signal }) =>
      (await client.getAllCategories({ signal })).response.categories.map(normalizeCategory),
  });
}

export function useBrowsableTags(client: TreeHoleClient) {
  return useQuery<readonly TagView[]>({
    queryKey: forumKeys.browsableTags,
    queryFn: async ({ signal }) =>
      (await client.getBrowsableTags({ signal })).response.tags.map(normalizeTag),
  });
}

export function useAllTags(client: TreeHoleClient) {
  return useQuery<readonly TagView[]>({
    queryKey: forumKeys.allTags,
    queryFn: async ({ signal }) =>
      (await client.getAllTags({ all: true }, { signal })).response.tags.map(normalizeTag),
  });
}

export function usePersonalThreadFeed(client: TreeHoleClient, mode: PersonalThreadFeedMode) {
  return useInfiniteQuery<
    ThreadFeedPage,
    Error,
    InfiniteData<ThreadFeedPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.personalThreadFeed(mode),
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const query = {
        last: pageParam,
        size: THREAD_PAGE_SIZE,
        sort: model.Sort.SORTDESC,
      };
      const response =
        mode === 'threads'
          ? await client.getUserThreads(query, { signal })
          : await client.getUserFavThreads(query, { signal });
      const items = response.response.threads.map(normalizeThread);
      return {
        items,
        nextCursor: '',
      };
    },
    getNextPageParam: (lastPage, allPages) => {
      // The cursor is the number of already loaded threads, so only an empty page or a
      // fully repeated page proves that more loading cannot add anything new.
      if (lastPage.items.length === 0) {
        return undefined;
      }
      const loadedIds = new Set(
        allPages.slice(0, -1).flatMap((page) => page.items.map((thread) => thread.id)),
      );
      if (lastPage.items.every((thread) => loadedIds.has(thread.id))) {
        return undefined;
      }
      return String(allPages.reduce((count, page) => count + page.items.length, 0));
    },
  });
}

export function useUserPosts(client: TreeHoleClient) {
  return useInfiniteQuery<
    PostsPage,
    Error,
    InfiniteData<PostsPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.userPosts,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const response = await client.getUserPosts(
        {
          last: pageParam,
          size: 20,
          sort: model.Sort.SORTDESC,
        },
        { signal },
      );
      const items = response.response.posts.map(normalizePost);
      return {
        items,
        nextCursor: items.at(-1)?.id || '0',
      };
    },
    getNextPageParam: cursorPageParam,
  });
}

export function useUnreadNotificationCount(client: TreeHoleClient) {
  return useQuery<string>({
    queryKey: forumKeys.unreadNotificationCount,
    queryFn: async ({ signal }) =>
      int64ResponseValue((await client.getUnreadNotificationCount({ signal })).response.count),
  });
}

export function useNotifications(client: TreeHoleClient, onlyUnread: boolean) {
  return useInfiniteQuery<
    NotificationsPage,
    Error,
    InfiniteData<NotificationsPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.notificationFeed(onlyUnread),
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const response = await client.getAllNotifications(
        {
          last: pageParam,
          pageSize: 10,
          onlyUnread,
        },
        { signal },
      );
      const items = response.response.notifications.map(normalizeNotification);
      return {
        items,
        nextCursor: items.at(-1)?.lastUpdateAt ?? '0',
      };
    },
    getNextPageParam: cursorPageParam,
  });
}

export function useIdentityQuota(client: TreeHoleClient) {
  return useQuery<IdentityQuotaView>({
    queryKey: forumKeys.identityQuota,
    queryFn: async () => normalizeIdentityQuota((await client.getCreateIdentityQuota()).response),
  });
}

export function useThreadFeed(client: TreeHoleClient, options: ThreadFeedOptions) {
  const { mode, categoryId, tagId } = options;
  return useInfiniteQuery<
    ThreadFeedPage,
    Error,
    InfiniteData<ThreadFeedPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.threadFeed(mode, categoryId, tagId),
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const query = {
        last: pageParam,
        size: THREAD_PAGE_SIZE,
        sort: mode === 'latest' ? model.Sort.SORTDESC : model.Sort.SORTPOPULAR,
        ...(categoryId ? { categoryId } : {}),
        ...(tagId ? { tagIds: [tagId] } : {}),
      };
      const response =
        mode === 'latest'
          ? await client.getLatestThreads(query, { signal })
          : await client.getHottestThreads(query, { signal });
      const items = response.response.threads.map(normalizeThread);
      const lastItem = items.at(-1);
      return {
        items,
        nextCursor: mode === 'latest' ? (lastItem?.lastReplyAt ?? '0') : '',
      };
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.items.length === 0) {
        return undefined;
      }
      if (mode === 'hottest') {
        // Keep the current server cursor semantics; only stop once this page proves
        // that more loading cannot add anything new, so bottom-scrolling cannot loop.
        if (lastPage.items.length < THREAD_PAGE_SIZE) {
          return undefined;
        }
        const loadedIds = new Set(
          allPages.slice(0, -1).flatMap((page) => page.items.map((thread) => thread.id)),
        );
        if (lastPage.items.every((thread) => loadedIds.has(thread.id))) {
          return undefined;
        }
        return String(allPages.reduce((count, page) => count + page.items.length, 0));
      }
      if (!lastPage.nextCursor || lastPage.nextCursor === '0') {
        return undefined;
      }
      const previousPage = allPages.at(-2);
      if (previousPage?.nextCursor === lastPage.nextCursor) {
        return undefined;
      }
      return lastPage.nextCursor;
    },
  });
}

export function useThread(client: TreeHoleClient, threadId: string) {
  // Only the first successful read of a detail-page entry contributes to view
  // statistics; refetches from interactions or refreshes must not count again.
  const statisticPending = useRef(true);
  return useQuery<ThreadView>({
    queryKey: forumKeys.thread(threadId),
    enabled: threadId.length > 0,
    queryFn: async ({ signal }) => {
      const shouldStatistic = statisticPending.current;
      const result = await client.getThread(threadId, { signal, shouldStatistic });
      statisticPending.current = false;
      return normalizeThread(result.response);
    },
  });
}

interface FloorCursor {
  followingPage?: FloorCursor;
  top: string;
  last: string;
  direction: model.LoadDirection;
}

function previousFloorCursor(
  first: PostsPage,
  pages: PostsPage[],
  firstCursor: FloorCursor,
  sort: model.Sort,
  onlyAuthor: boolean,
): FloorCursor | undefined {
  const top = first.items[0]?.floor;
  if (sort !== model.Sort.SORTASC || onlyAuthor || !top || BigInt(top) <= 1n) return undefined;
  // The downward end can be an empty page after reaching the end of the thread.
  const last = pages.reduce((floor, page) => page.items.at(-1)?.floor ?? floor, top);
  return { top, last, direction: model.LoadDirection.LOADDIRECTIONUP, followingPage: firstCursor };
}

export function useThreadPosts(
  client: TreeHoleClient,
  threadId: string,
  onlyAuthor: boolean,
  sort: model.Sort = model.Sort.SORTASC,
  enabled = true,
  initialFloor = '0',
) {
  return useInfiniteQuery(
    threadPostsOptions(client, threadId, onlyAuthor, sort, enabled, initialFloor),
  );
}

export function threadPostsOptions(
  client: TreeHoleClient,
  threadId: string,
  onlyAuthor: boolean,
  sort: model.Sort = model.Sort.SORTASC,
  enabled = true,
  initialFloor = '0',
) {
  return infiniteQueryOptions<
    PostsPage,
    Error,
    InfiniteData<PostsPage, FloorCursor>,
    readonly unknown[],
    FloorCursor
  >({
    queryKey: forumKeys.threadPostFeed(threadId, onlyAuthor, sort, initialFloor),
    enabled: enabled && threadId.length > 0,
    initialPageParam: {
      top: BigInt(initialFloor) > 7n ? String(BigInt(initialFloor) - 7n) : '0',
      last: '0',
      direction: model.LoadDirection.LOADDIRECTIONDOWN,
    },
    queryFn: async ({ pageParam, signal }) => {
      const response = await client.getThreadPostsEx(
        {
          threadId,
          top: pageParam.top,
          last: pageParam.last,
          size: 15,
          sort,
          onlyAuthor,
          direction: pageParam.direction,
        },
        { signal },
      );
      let items = response.response.posts.map(normalizePost);
      if (pageParam.direction === model.LoadDirection.LOADDIRECTIONUP) {
        const top = BigInt(pageParam.top);
        items = items
          .filter((item) => BigInt(item.floor) < top)
          .sort((a, b) => Number(BigInt(a.floor) - BigInt(b.floor)));
      }
      return {
        items,
        nextCursor: items.at(-1)?.floor ?? '0',
      };
    },
    getPreviousPageParam: (first, pages, firstCursor) =>
      previousFloorCursor(first, pages, firstCursor, sort, onlyAuthor),
    getNextPageParam: (lastPage, allPages, lastParam) => {
      const direction = model.LoadDirection.LOADDIRECTIONDOWN;
      // Refresh starts with the first saved cursor, even if that UP page was empty.
      // Replay its original neighbor so a refresh keeps the already visible floors.
      if (!lastPage.items.length) return lastParam.followingPage;
      if (sort === model.Sort.SORTPOPULAR || lastPage.nextCursor === '0') {
        return undefined;
      }
      const previousPage = allPages.at(-2);
      if (previousPage?.nextCursor === lastPage.nextCursor) {
        return undefined;
      }
      return {
        top: allPages.find((page) => page.items.length)?.items[0].floor ?? '0',
        last: lastPage.nextCursor,
        direction,
      };
    },
  });
}

export function useSearchThreads(client: TreeHoleClient, keyword: string) {
  const normalizedKeyword = keyword.trim();
  return useQuery<readonly ThreadView[]>({
    queryKey: forumKeys.searchThreads(normalizedKeyword),
    enabled: normalizedKeyword.length > 0,
    retry: false,
    staleTime: 0,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    queryFn: async ({ signal }) =>
      (await client.searchThreads({ keyword: normalizedKeyword }, { signal })).response.threads.map(
        normalizeThread,
      ),
  });
}

export function flattenThreadPages(data: { pages: readonly ThreadFeedPage[] } | undefined) {
  return data?.pages.flatMap((page) => page.items) ?? [];
}

export function flattenPostPages(data: { pages: readonly PostsPage[] } | undefined) {
  return data?.pages.flatMap((page) => page.items) ?? [];
}

export function flattenNotificationPages(
  data: { pages: readonly NotificationsPage[] } | undefined,
) {
  return data?.pages.flatMap((page) => page.items) ?? [];
}

function cursorPageParam<
  T extends { readonly items: readonly unknown[]; readonly nextCursor: string },
>(lastPage: T, allPages: readonly T[]): string | undefined {
  if (lastPage.items.length === 0 || lastPage.nextCursor === '0') {
    return undefined;
  }
  const previousPage = allPages.at(-2);
  return previousPage?.nextCursor === lastPage.nextCursor ? undefined : lastPage.nextCursor;
}

function int64ResponseValue(value: { toString(): string } | number): string {
  return String(value);
}
