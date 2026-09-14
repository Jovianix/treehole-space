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
import {
  cancelForumQueries,
  refreshForumQueries,
  threadStateKeys,
  postStateKeys,
} from '../../forum-cache';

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
    mutationKey: ['create-thread'],
    mutationFn: (input: PutThreadInput) => client.putThread(input),
    retry: false,
    networkMode: 'always',
    onSuccess: async (result) => {
      const thread = normalizeThread(result.response);
      const keys = threadStateKeys(thread.id);
      await cancelForumQueries(queryClient, keys);
      queryClient.setQueryData(forumKeys.thread(thread.id), thread);
      // Navigation still reads the expanded entity instead of keeping the creation snapshot fresh.
      await refreshForumQueries(queryClient, keys);
    },
  });
}

export function useCreatePost(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['create-post', threadId],
    mutationFn: (input: Omit<PutPostInput, 'threadId'>) => client.putPost({ ...input, threadId }),
    retry: false,
    networkMode: 'always',
    onSuccess: () => {
      // Reread expanded references and server ordering instead of inserting a partial reply.
      return refreshForumQueries(queryClient, [
        ...postStateKeys(threadId),
        forumKeys.threadIdentities(threadId),
      ]);
    },
  });
}
