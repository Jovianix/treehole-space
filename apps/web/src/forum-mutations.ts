import { useMutation, useQueryClient } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import {
  normalizeUser,
  type IdentityQuotaView,
  type IdentityView,
  type RpcResult,
  type TreeHoleClient,
} from '@treehole/api';
import { describeRequestError } from './errors';
import {
  cancelForumQueries,
  refreshForumQueries,
  threadStateKeys,
  postStateKeys,
  threadListKeys,
  updateThreadInteraction,
  updatePostInteraction,
} from './forum-cache';

import { forumKeys } from './forum-keys';

export interface RateableView {
  readonly isLike: boolean;
  readonly isHate: boolean;
}

export interface ThreadRateMutationInput {
  readonly threadId: string;
  readonly current: RateableView;
  readonly button: model.RateType.RATETYPELIKE | model.RateType.RATETYPEHATE;
}

export interface PostRateMutationInput {
  readonly postId: string;
  readonly current: RateableView;
  readonly button: model.RateType.RATETYPELIKE | model.RateType.RATETYPEHATE;
}

export interface ThreadFavoriteMutationInput {
  readonly threadId: string;
  readonly isFav: boolean;
}

export interface AppreciationMutationInput {
  readonly threadId?: string;
  readonly postId?: string;
}

export function rateOf(value: RateableView): model.RateType {
  if (value.isLike && !value.isHate) return model.RateType.RATETYPELIKE;
  if (value.isHate && !value.isLike) return model.RateType.RATETYPEHATE;
  return model.RateType.RATETYPENORMAL;
}

export function rateButtonTarget(
  current: RateableView,
  button: model.RateType.RATETYPELIKE | model.RateType.RATETYPEHATE,
): model.RateType {
  return rateOf(current) === button ? model.RateType.RATETYPENORMAL : button;
}

export async function executeThreadRate(
  client: TreeHoleClient,
  input: ThreadRateMutationInput,
  onReset?: (response: model.Thread) => Promise<void>,
): Promise<RpcResult<model.Thread>> {
  const current = rateOf(input.current);
  const target = rateButtonTarget(input.current, input.button);
  if (target !== model.RateType.RATETYPENORMAL && current !== model.RateType.RATETYPENORMAL) {
    const reset = await client.rateThread({
      id: input.threadId,
      type: model.RateType.RATETYPENORMAL,
    });
    await onReset?.(reset.response);
    try {
      return await client.rateThread({ id: input.threadId, type: target });
    } catch (error) {
      throw new Error(
        '原赞踩已取消，新状态提交未确认。请先读取当前状态。' + describeRequestError(error),
        { cause: error },
      );
    }
  }
  return client.rateThread({ id: input.threadId, type: target });
}

export async function executePostRate(
  client: TreeHoleClient,
  input: PostRateMutationInput,
  onReset?: (response: model.Post) => Promise<void>,
): Promise<RpcResult<model.Post>> {
  const current = rateOf(input.current);
  const target = rateButtonTarget(input.current, input.button);
  if (target !== model.RateType.RATETYPENORMAL && current !== model.RateType.RATETYPENORMAL) {
    const reset = await client.ratePost({ id: input.postId, type: model.RateType.RATETYPENORMAL });
    await onReset?.(reset.response);
    try {
      return await client.ratePost({ id: input.postId, type: target });
    } catch (error) {
      throw new Error(
        '原赞踩已取消，新状态提交未确认。请先读取当前状态。' + describeRequestError(error),
        { cause: error },
      );
    }
  }
  return client.ratePost({ id: input.postId, type: target });
}

export function executeThreadFavorite(
  client: TreeHoleClient,
  input: ThreadFavoriteMutationInput,
): Promise<RpcResult<model.Thread>> {
  return client.favThread({ id: input.threadId, isFav: input.isFav });
}

export function executeThreadAppreciation(
  client: TreeHoleClient,
  threadId: string,
): Promise<RpcResult<model.Thread>> {
  return client.appreciateThread({ id: threadId, amount: 1 });
}

export function executePostAppreciation(
  client: TreeHoleClient,
  postId: string,
): Promise<RpcResult<model.Post>> {
  return client.appreciatePost({ id: postId, amount: 1 });
}

export function identityCreationBlockReason(quota: IdentityQuotaView): string | undefined {
  if (quota.remain === '0') return '当前身份容量已满';
  if (quota.monthlyRemain === '0') return '本月身份创建额度已用尽';
}

export function assertIdentityCreationAvailable(quota: IdentityQuotaView): void {
  const reason = identityCreationBlockReason(quota);
  if (reason) throw new Error(reason);
}

export function assertIdentityCanBeDisabled(identity: IdentityView): void {
  if (!identity.id || identity.id === '0') {
    throw new Error('身份缺少有效 ID');
  }
  if (identity.isActive) {
    throw new Error('不能禁用当前活跃身份');
  }
  if (identity.isSpecial) {
    throw new Error('不能禁用特殊身份');
  }
  if (identity.status !== model.IdentityStatus.IDENTITYSTATUSNORMAL) {
    throw new Error('只有正常身份可以被禁用');
  }
}

export function assertIdentityCanBeActivated(identity: IdentityView): void {
  if (!identity.id || identity.id === '0') {
    throw new Error('身份缺少有效 ID');
  }
  if (identity.isActive) {
    throw new Error('该身份已经是当前活跃身份');
  }
  if (identity.status !== model.IdentityStatus.IDENTITYSTATUSNORMAL) {
    throw new Error('只有正常身份可以切换');
  }
}

export function executeSetActiveIdentity(
  client: TreeHoleClient,
  identity: IdentityView,
): Promise<RpcResult<model.User>> {
  assertIdentityCanBeActivated(identity);
  return client.setActiveIdentity(identity.id);
}

export function executeCreateIdentity(
  client: TreeHoleClient,
  quota: IdentityQuotaView,
): Promise<RpcResult<model.User>> {
  assertIdentityCreationAvailable(quota);
  return client.createIdentity();
}

export function executeDisableIdentity(
  client: TreeHoleClient,
  identity: IdentityView,
): Promise<RpcResult<model.User>> {
  assertIdentityCanBeDisabled(identity);
  return client.disableIdentity(identity.id);
}

export function useThreadRate(client: TreeHoleClient, threadId = '') {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['thread-interaction', threadId],
    networkMode: 'always',
    mutationFn: (input: ThreadRateMutationInput) =>
      executeThreadRate(client, input, async (response) => {
        await cancelForumQueries(queryClient, threadStateKeys(input.threadId));
        updateThreadInteraction(queryClient, input.threadId, response, 'rate');
      }),
    onSuccess: async (result, input) => {
      await cancelForumQueries(queryClient, threadStateKeys(input.threadId));
      updateThreadInteraction(queryClient, input.threadId, result.response, 'rate');
      await refreshForumQueries(queryClient, threadStateKeys(input.threadId));
    },
    onError: (_error, input) => refreshForumQueries(queryClient, threadStateKeys(input.threadId)),
  });
}

export function usePostRate(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['thread-interaction', threadId],
    networkMode: 'always',
    mutationFn: (input: PostRateMutationInput) =>
      executePostRate(client, input, async (response) => {
        await cancelForumQueries(queryClient, postStateKeys(threadId));
        updatePostInteraction(queryClient, threadId, input.postId, response, 'rate');
      }),
    onSuccess: async (result, input) => {
      await cancelForumQueries(queryClient, postStateKeys(threadId));
      updatePostInteraction(queryClient, threadId, input.postId, result.response, 'rate');
      await refreshForumQueries(queryClient, postStateKeys(threadId));
    },
    onError: () => refreshForumQueries(queryClient, postStateKeys(threadId)),
  });
}

export function useThreadFavorite(client: TreeHoleClient, threadId = '') {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['thread-interaction', threadId],
    networkMode: 'always',
    mutationFn: (input: ThreadFavoriteMutationInput) => executeThreadFavorite(client, input),
    onSuccess: async (result, input) => {
      await cancelForumQueries(queryClient, threadStateKeys(input.threadId));
      updateThreadInteraction(queryClient, input.threadId, result.response, 'favorite');
      await refreshForumQueries(queryClient, threadStateKeys(input.threadId));
    },
    onError: (_error, input) => {
      if (!input.threadId) return;
      return refreshForumQueries(queryClient, threadStateKeys(input.threadId));
    },
  });
}

export function useThreadAppreciation(client: TreeHoleClient, threadId = '') {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['thread-interaction', threadId],
    networkMode: 'always',
    mutationFn: (input: AppreciationMutationInput) => {
      if (!input.threadId) throw new Error('threadId is required');
      return executeThreadAppreciation(client, input.threadId);
    },
    onSuccess: async (result, input) => {
      if (!input.threadId) return;
      await cancelForumQueries(queryClient, threadStateKeys(input.threadId));
      updateThreadInteraction(queryClient, input.threadId, result.response, 'appreciation');
      await refreshForumQueries(queryClient, threadStateKeys(input.threadId));
    },
    onError: (_error, input) => {
      if (!input.threadId) return;
      return refreshForumQueries(queryClient, threadStateKeys(input.threadId));
    },
  });
}

export function usePostAppreciation(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['thread-interaction', threadId],
    networkMode: 'always',
    mutationFn: (input: AppreciationMutationInput) => {
      if (!input.postId) throw new Error('postId is required');
      return executePostAppreciation(client, input.postId);
    },
    onSuccess: async (result, input) => {
      if (!input.postId) return;
      await cancelForumQueries(queryClient, postStateKeys(threadId));
      updatePostInteraction(queryClient, threadId, input.postId, result.response, 'appreciation');
      await refreshForumQueries(queryClient, postStateKeys(threadId));
    },
    onError: () => refreshForumQueries(queryClient, postStateKeys(threadId)),
  });
}

export function useSetActiveIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['identity-write'],
    networkMode: 'always',
    mutationFn: (identity: IdentityView) => executeSetActiveIdentity(client, identity),
    onSuccess: (result) => synchronizeIdentity(queryClient, result.response),
  });
}

export function useCreateIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['identity-write'],
    networkMode: 'always',
    mutationFn: (quota: IdentityQuotaView) => executeCreateIdentity(client, quota),
    onSuccess: (result) => synchronizeIdentity(queryClient, result.response),
  });
}

export function useDisableIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['identity-write'],
    networkMode: 'always',
    mutationFn: (identity: IdentityView) => executeDisableIdentity(client, identity),
    onSuccess: (result) => synchronizeIdentity(queryClient, result.response),
  });
}

async function synchronizeIdentity(
  queryClient: ReturnType<typeof useQueryClient>,
  user: model.User,
) {
  const keys = [
    forumKeys.profile,
    forumKeys.identityQuota,
    ...threadListKeys,
    ['thread'],
    forumKeys.threadPosts,
    forumKeys.userPosts,
  ];
  await cancelForumQueries(queryClient, keys);
  queryClient.setQueryData(forumKeys.profile, normalizeUser(user));
  await refreshForumQueries(queryClient, keys);
}
