import { useMutation, useQueryClient, type InfiniteData } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import {
  int64ToString,
  type PostView,
  type PutReportInput,
  type ThreadView,
  type TreeHoleClient,
} from '@treehole/api';

import type { PostsPage, ThreadFeedPage } from '../../forum-data';
import { forumKeys } from '../../forum-keys';

export function useDeleteThread(client: TreeHoleClient, threadId: string, onDeleted: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['moderation', threadId, 'delete-thread'],
    mutationFn: (thread: model.Thread.$Properties) => client.deleteThread(thread),
    retry: false,
    networkMode: 'always',
    onSuccess: async () => {
      const feeds = [forumKeys.threadFeeds, forumKeys.personalThreadFeeds];
      await Promise.all([
        queryClient.cancelQueries({ queryKey: forumKeys.thread(threadId) }),
        queryClient.cancelQueries({ queryKey: ['thread-posts', threadId] }),
        ...feeds.map((queryKey) => queryClient.cancelQueries({ queryKey })),
        queryClient.cancelQueries({ queryKey: ['search-threads'] }),
      ]);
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
        void queryClient.invalidateQueries({ queryKey, refetchType: 'none' });
      }
      queryClient.setQueriesData<readonly ThreadView[]>({ queryKey: ['search-threads'] }, (data) =>
        data?.filter((item) => item.id !== threadId),
      );
      void queryClient.invalidateQueries({ queryKey: ['search-threads'], refetchType: 'none' });
      void queryClient.invalidateQueries({ queryKey: forumKeys.userPosts, refetchType: 'none' });
      void queryClient.invalidateQueries({ queryKey: forumKeys.profile, refetchType: 'none' });
      onDeleted();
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
      const queryKeys = [['thread-posts', threadId], forumKeys.userPosts];
      await Promise.all(queryKeys.map((queryKey) => queryClient.cancelQueries({ queryKey })));
      // The RPC returns EmptyRequest. Only the confirmed local state is changed here.
      const deletedId = int64ToString(original.model?.id);
      const updatePost = (post: PostView): PostView => {
        if (post.id === deletedId) return { ...post, status: model.PostStatus.POSTSTATUSKILLED };
        if (post.replyTo?.id === deletedId) {
          return { ...post, replyTo: { ...post.replyTo, preview: '此楼已被删除。' } };
        }
        return post;
      };
      for (const queryKey of queryKeys) {
        queryClient.setQueriesData<InfiniteData<PostsPage, unknown>>(
          { queryKey },
          (data) =>
            data && {
              ...data,
              pages: data.pages.map((page) => ({ ...page, items: page.items.map(updatePost) })),
            },
        );
        void queryClient.invalidateQueries({ queryKey, refetchType: 'none' });
      }
      void queryClient.invalidateQueries({
        queryKey: forumKeys.thread(threadId),
        refetchType: 'none',
      });
      void queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds, refetchType: 'none' });
      void queryClient.invalidateQueries({
        queryKey: forumKeys.personalThreadFeeds,
        refetchType: 'none',
      });
      void queryClient.invalidateQueries({ queryKey: forumKeys.profile, refetchType: 'none' });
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
