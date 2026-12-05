import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  normalizeIdentity,
  normalizePost,
  normalizeTag,
  normalizeThread,
  type GetPostInput,
  type TreeHoleClient,
} from '@treehole/api';

import {
  clearSentReplyDraft,
  clearSentThreadDraft,
  type ReplyDraft,
  type ThreadDraft,
} from './drafts';
import { forumKeys } from '../../forum-keys';
import {
  cancelForumQueries,
  refreshForumQueries,
  threadListKeys,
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
  });
}

export function useCreateThread(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['create-thread'],
    mutationFn: async ({
      draft,
      tagIds,
      identityCode,
    }: {
      draft: ThreadDraft;
      tagIds: string[];
      identityCode: string;
    }) => normalizeThread((await client.putThread({ ...draft, tagIds, identityCode })).response),
    networkMode: 'always',
    onSuccess: async (thread, { draft }) => {
      clearSentThreadDraft(draft);
      if (!thread.id) {
        await refreshForumQueries(queryClient, [...threadListKeys, forumKeys.profile]);
        return;
      }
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
    mutationFn: ({
      draft,
      identityCode,
      replyToPostId,
    }: {
      draft: ReplyDraft;
      identityCode: string;
      replyToPostId?: string;
    }) => client.putPost({ content: draft.content, identityCode, threadId, replyToPostId }),
    networkMode: 'always',
    onSuccess: (_result, { draft }) => {
      clearSentReplyDraft(threadId, draft);
      // Reread expanded references and server ordering instead of inserting a partial reply.
      return refreshForumQueries(queryClient, [
        ...postStateKeys(threadId),
        forumKeys.threadIdentities(threadId),
      ]);
    },
  });
}
