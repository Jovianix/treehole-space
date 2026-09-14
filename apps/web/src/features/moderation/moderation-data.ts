import { useMutation, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import type { model } from '@treehole/proto';
import {
  int64ToString,
  type PutReportInput,
  type ThreadView,
  type TreeHoleClient,
} from '@treehole/api';

import type { ThreadFeedPage } from '../../forum-data';
import { forumKeys } from '../../forum-keys';
import {
  cancelForumQueries,
  refreshForumQueries,
  postStateKeys,
  markPostDeleted,
  threadListKeys,
} from '../../forum-cache';

export function useDeleteThread(client: TreeHoleClient, threadId: string, onDeleted: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['moderation', threadId, 'delete-thread'],
    mutationFn: (thread: model.Thread.$Properties) => client.deleteThread(thread),
    retry: false,
    networkMode: 'always',
    onSuccess: async () => {
      const feeds = [forumKeys.threadFeeds, forumKeys.personalThreadFeeds];
      const keys = [
        ...postStateKeys(threadId),
        forumKeys.threadIdentities(threadId),
        forumKeys.subscription(threadId),
      ];
      await cancelForumQueries(queryClient, keys);
      queryClient.removeQueries({ queryKey: forumKeys.subscription(threadId) });
      queryClient.removeQueries({ queryKey: forumKeys.thread(threadId) });
      queryClient.removeQueries({ queryKey: ['thread-posts', threadId] });
      queryClient.removeQueries({ queryKey: forumKeys.threadIdentities(threadId) });
      for (const queryKey of feeds) {
        queryClient.setQueriesData<InfiniteData<ThreadFeedPage, string>>(
          { queryKey },
          (data) =>
            data && {
              ...data,
              pages: data.pages.map((page) => ({
                ...page,
                items: page.items.filter((item) => item.id !== threadId),
              })),
            },
        );
      }
      queryClient.setQueriesData<readonly ThreadView[]>({ queryKey: ['search-threads'] }, (data) =>
        data?.filter((item) => item.id !== threadId),
      );
      onDeleted();
      await refreshForumQueries(queryClient, [
        ...threadListKeys,
        forumKeys.userPosts,
        forumKeys.profile,
      ]);
    },
  });
}

export function useDeletePost(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['moderation', threadId, 'delete-post'],
    mutationFn: (post: model.Post.$Properties) => client.deletePost(post),
    retry: false,
    networkMode: 'always',
    onSuccess: async (_result, original) => {
      const keys = postStateKeys(threadId);
      await cancelForumQueries(queryClient, keys);
      markPostDeleted(queryClient, threadId, int64ToString(original.model?.id));
      await refreshForumQueries(queryClient, keys);
    },
  });
}

export function usePutReport(client: TreeHoleClient, threadId: string) {
  return useMutation({
    mutationKey: ['moderation', threadId, 'report'],
    mutationFn: (input: PutReportInput) => client.putReport(input),
    retry: false,
    networkMode: 'always',
  });
}
