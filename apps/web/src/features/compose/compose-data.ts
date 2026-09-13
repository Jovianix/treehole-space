import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  normalizeIdentity,
  normalizePost,
  normalizeTag,
  normalizeThread,
  type GetPostInput,
  type PutPostInput,
  type PutThreadInput,
  type TreeHoleClient,
} from '@treehole/api';

import { forumKeys } from '../../forum-keys';

export function useComposeCategories(client: TreeHoleClient) {
  return useQuery({
    queryKey: forumKeys.composeCategories,
    queryFn: async ({ signal }) => (await client.getAllCategories({ signal })).response.categories,
  });
}

export function useComposeTags(client: TreeHoleClient) {
  return useQuery({
    queryKey: forumKeys.composeTags,
    queryFn: async ({ signal }) =>
      (await client.getAllTags({ all: false }, { signal })).response.tags.map(normalizeTag),
  });
}

export function useThreadIdentities(client: TreeHoleClient, threadId: string) {
  return useQuery({
    queryKey: forumKeys.threadIdentities(threadId),
    queryFn: async ({ signal }) =>
      (await client.getThreadUserIdentities(threadId, { signal })).response.identities.map(
        normalizeIdentity,
      ),
  });
}

export function usePostLookup(client: TreeHoleClient) {
  return useMutation({
    mutationFn: async (input: GetPostInput) =>
      normalizePost((await client.getPost(input)).response),
    retry: false,
  });
}

export function useCreateThread(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PutThreadInput) => client.putThread(input),
    retry: false,
    networkMode: 'always',
    onSuccess: (result) => {
      const thread = normalizeThread(result.response);
      queryClient.setQueryData(forumKeys.thread(thread.id), thread);
      // Mark the creation snapshot stale so navigation reads the full entity.
      void queryClient.invalidateQueries({ queryKey: forumKeys.thread(thread.id) });
      void queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds });
      void queryClient.invalidateQueries({ queryKey: forumKeys.personalThreadFeeds });
      void queryClient.invalidateQueries({ queryKey: forumKeys.profile });
    },
  });
}

export function useCreatePost(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<PutPostInput, 'threadId'>) => client.putPost({ ...input, threadId }),
    retry: false,
    networkMode: 'always',
    onSuccess: () => {
      // Creation may omit reply_to_post; reread the list for its expanded reference.
      void queryClient.invalidateQueries({ queryKey: ['thread-posts', threadId] });
      void queryClient.invalidateQueries({ queryKey: forumKeys.thread(threadId) });
      void queryClient.invalidateQueries({ queryKey: forumKeys.threadIdentities(threadId) });
      void queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds });
      void queryClient.invalidateQueries({ queryKey: forumKeys.personalThreadFeeds });
      void queryClient.invalidateQueries({ queryKey: forumKeys.userPosts });
      void queryClient.invalidateQueries({ queryKey: forumKeys.profile });
    },
  });
}
