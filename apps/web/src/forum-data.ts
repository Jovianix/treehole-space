import { useInfiniteQuery, useQuery, type InfiniteData } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import {
  normalizeCategory,
  normalizePost,
  normalizeSiteConfig,
  normalizeTag,
  normalizeThread,
  normalizeUser,
  type CategoryView,
  type PostView,
  type SiteConfigView,
  type TagView,
  type ThreadView,
  type TreeHoleClient,
  type UserView,
} from '@treehole/api';

export interface ThreadFeedOptions {
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

export function useSiteConfig(client: TreeHoleClient | null) {
  return useQuery<SiteConfigView>({
    queryKey: ['site-config'],
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      normalizeSiteConfig((await requireClient(client).getSiteConfig({ signal })).response),
  });
}

interface ThreadFeedPage {
  readonly items: readonly ThreadView[];
  readonly nextCursor: string;
}

interface PostsPage {
  readonly items: readonly PostView[];
  readonly nextCursor: string;
  readonly total: string;
}

export function useProfile(client: TreeHoleClient | null) {
  return useQuery<UserView>({
    queryKey: ['profile'],
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      normalizeUser((await requireClient(client).getProfile({ signal })).response),
  });
}

export function useCategories(client: TreeHoleClient | null) {
  return useQuery<readonly CategoryView[]>({
    queryKey: ['categories'],
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getAllCategories({ signal })).response.categories.map(
        normalizeCategory,
      ),
  });
}

export function useBrowsableTags(client: TreeHoleClient | null) {
  return useQuery<readonly TagView[]>({
    queryKey: ['browsable-tags'],
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getBrowsableTags({ signal })).response.tags.map(normalizeTag),
  });
}

export function useAllTags(client: TreeHoleClient | null) {
  return useQuery<readonly TagView[]>({
    queryKey: ['all-tags'],
    enabled: client !== null,
    queryFn: async ({ signal }) =>
      (await requireClient(client).getAllTags({ all: true }, { signal })).response.tags.map(
        normalizeTag,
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
    queryKey: ['threads', mode, categoryId ?? null, tagId ?? null],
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
    queryKey: ['thread', threadId],
    enabled: client !== null && threadId.length > 0,
    queryFn: async ({ signal }) =>
      normalizeThread((await requireClient(client).getThread(threadId, { signal })).response),
  });
}

export function useThreadPosts(
  client: TreeHoleClient | null,
  threadId: string,
  onlyAuthor: boolean,
) {
  return useInfiniteQuery<
    PostsPage,
    Error,
    InfiniteData<PostsPage, string>,
    readonly unknown[],
    string
  >({
    queryKey: ['thread-posts', threadId, onlyAuthor],
    enabled: client !== null && threadId.length > 0,
    initialPageParam: '0',
    queryFn: async ({ pageParam, signal }) => {
      const response = await requireClient(client).getThreadPostsEx(
        {
          threadId,
          top: 0,
          last: pageParam,
          size: 15,
          sort: model.Sort.SORTASC,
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
      return lastPage.nextCursor;
    },
  });
}

export function useSearchThreads(client: TreeHoleClient | null, keyword: string) {
  const normalizedKeyword = keyword.trim();
  return useQuery<readonly ThreadView[]>({
    queryKey: ['search-threads', normalizedKeyword],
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

function requireClient(client: TreeHoleClient | null): TreeHoleClient {
  if (!client) {
    throw new Error('a browser session is required');
  }
  return client;
}
