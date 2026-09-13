import {
  useInfiniteQuery,
  useIsMutating,
  useQuery,
  type InfiniteData,
} from '@tanstack/react-query';
import { model } from '@treehole/proto';
import {
  normalizeCategory,
  normalizeIdentityQuota,
  normalizeNotification,
  normalizePost,
  normalizePunishment,
  normalizeSiteConfig,
  normalizeTag,
  normalizeThread,
  normalizeUser,
  type CategoryView,
  type IdentityQuotaView,
  type NotificationView,
  type PostView,
  type PunishmentView,
  type SiteConfigView,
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

export function useSiteConfig(client: TreeHoleClient | null) {
  return useQuery<SiteConfigView>({
    queryKey: forumKeys.siteConfig,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      normalizeSiteConfig((await requireClient(client).getSiteConfig({ signal })).response),
  });
}

export interface ThreadFeedPage {
  readonly items: readonly ThreadView[];
  readonly nextCursor: string;
}

export interface PostsPage {
  readonly items: readonly PostView[];
  readonly nextCursor: string;
  readonly total: string;
}

export interface NotificationsPage {
  readonly items: readonly NotificationView[];
  readonly nextCursor: string;
}

export type PersonalThreadFeedMode = 'threads' | 'favorites';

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

export function useProfile(client: TreeHoleClient | null) {
  return useQuery<UserView>({
    queryKey: forumKeys.profile,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      normalizeUser((await requireClient(client).getProfile({ signal })).response),
  });
}

export function useCategories(client: TreeHoleClient | null) {
  return useQuery<readonly CategoryView[]>({
    queryKey: forumKeys.categories,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getAllCategories({ signal })).response.categories.map(
        normalizeCategory,
      ),
  });
}

export function useBrowsableTags(client: TreeHoleClient | null) {
  return useQuery<readonly TagView[]>({
    queryKey: forumKeys.browsableTags,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getBrowsableTags({ signal })).response.tags.map(normalizeTag),
  });
}

export function useAllTags(client: TreeHoleClient | null) {
  return useQuery<readonly TagView[]>({
    queryKey: forumKeys.allTags,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getAllTags({ all: true }, { signal })).response.tags.map(
        normalizeTag,
      ),
  });
}

export function usePersonalThreadFeed(client: TreeHoleClient | null, mode: PersonalThreadFeedMode) {
  return useInfiniteQuery<
    ThreadFeedPage,
    Error,
    InfiniteData<ThreadFeedPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.personalThreadFeed(mode),
    enabled: client !== null,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const query = {
        last: pageParam,
        size: 20,
        sort: model.Sort.SORTDESC,
      };
      const response =
        mode === 'threads'
          ? await requireClient(client).getUserThreads(query, { signal })
          : await requireClient(client).getUserFavThreads(query, { signal });
      const items = response.response.threads.map(normalizeThread);
      return {
        items,
        nextCursor: items.at(-1)?.lastReplyAt ?? '0',
      };
    },
    getNextPageParam: cursorPageParam,
  });
}

export function useUserPosts(client: TreeHoleClient | null) {
  return useInfiniteQuery<
    PostsPage,
    Error,
    InfiniteData<PostsPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.userPosts,
    enabled: client !== null,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const response = await requireClient(client).getUserPosts(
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
        nextCursor: items.at(-1)?.id ?? '0',
        total: int64ResponseValue(response.response.total),
      };
    },
    getNextPageParam: cursorPageParam,
  });
}

export function useUnreadNotificationCount(client: TreeHoleClient | null) {
  return useQuery<string>({
    queryKey: forumKeys.unreadNotificationCount,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      int64ResponseValue(
        (await requireClient(client).getUnreadNotificationCount({ signal })).response.count,
      ),
  });
}

export function useNotifications(client: TreeHoleClient | null, onlyUnread: boolean) {
  return useInfiniteQuery<
    NotificationsPage,
    Error,
    InfiniteData<NotificationsPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.notificationFeed(onlyUnread),
    enabled: client !== null,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const response = await requireClient(client).getAllNotifications(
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

export function useIdentityQuota(client: TreeHoleClient | null) {
  return useQuery<IdentityQuotaView>({
    queryKey: forumKeys.identityQuota,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      normalizeIdentityQuota(
        (await requireClient(client).getCreateIdentityQuota({ signal })).response,
      ),
  });
}

export function usePunishments(client: TreeHoleClient | null) {
  return useQuery<readonly PunishmentView[]>({
    queryKey: forumKeys.punishments,
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getPunishments({ signal })).response.punishments.map(
        normalizePunishment,
      ),
  });
}

export function useThreadFeed(client: TreeHoleClient | null, options: ThreadFeedOptions) {
  const { mode, categoryId, tagId } = options;
  return useInfiniteQuery<
    ThreadFeedPage,
    Error,
    InfiniteData<ThreadFeedPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: forumKeys.threadFeed(mode, categoryId, tagId),
    enabled: client !== null,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const query = {
        last: pageParam,
        size: 20,
        sort: mode === 'latest' ? model.Sort.SORTDESC : model.Sort.SORTPOPULAR,
        ...(categoryId ? { categoryId } : {}),
        ...(tagId ? { tagIds: [tagId] } : {}),
      };
      const response =
        mode === 'latest'
          ? await requireClient(client).getLatestThreads(query, { signal })
          : await requireClient(client).getHottestThreads(query, { signal });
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

export function useThread(client: TreeHoleClient | null, threadId: string) {
  return useQuery<ThreadView>({
    queryKey: forumKeys.thread(threadId),
    enabled: client !== null && threadId.length > 0,
    queryFn: async ({ signal }) =>
      normalizeThread((await requireClient(client).getThread(threadId, { signal })).response),
  });
}

export function useThreadPosts(
  client: TreeHoleClient | null,
  threadId: string,
  onlyAuthor: boolean,
  sort: model.Sort = model.Sort.SORTASC,
  enabled = true,
  initialFloor = '0',
) {
  return useInfiniteQuery<
    PostsPage,
    Error,
    InfiniteData<PostsPage, { top: string; last: string }>,
    readonly unknown[],
    { top: string; last: string }
  >({
    queryKey: forumKeys.threadPostFeed(threadId, onlyAuthor, sort, initialFloor),
    enabled: enabled && client !== null && threadId.length > 0,
    initialPageParam: {
      top: BigInt(initialFloor) > 7n ? String(BigInt(initialFloor) - 7n) : '0',
      last: '0',
    },
    queryFn: async ({ pageParam, signal }) => {
      const response = await requireClient(client).getThreadPostsEx(
        {
          threadId,
          top: pageParam.top,
          last: pageParam.last,
          size: 15,
          sort,
          onlyAuthor,
          direction: model.LoadDirection.LOADDIRECTIONDOWN,
        },
        { signal },
      );
      const items = response.response.posts.map(normalizePost);
      return {
        items,
        nextCursor: items.at(-1)?.floor ?? '0',
        total: String(response.response.total),
      };
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.items.length === 0 || lastPage.nextCursor === '0') {
        return undefined;
      }
      const previousPage = allPages.at(-2);
      if (previousPage?.nextCursor === lastPage.nextCursor) {
        return undefined;
      }
      return { top: allPages[0]?.items[0]?.floor ?? '0', last: lastPage.nextCursor };
    },
  });
}

export function useSearchThreads(client: TreeHoleClient | null, keyword: string) {
  const normalizedKeyword = keyword.trim();
  return useQuery<readonly ThreadView[]>({
    queryKey: forumKeys.searchThreads(normalizedKeyword),
    enabled: client !== null && normalizedKeyword.length > 0,
    queryFn: async ({ signal }) =>
      (
        await requireClient(client).searchThreads({ keyword: normalizedKeyword }, { signal })
      ).response.threads.map(normalizeThread),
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

function requireClient(client: TreeHoleClient | null): TreeHoleClient {
  if (!client) {
    throw new Error('a browser session is required');
  }
  return client;
}
