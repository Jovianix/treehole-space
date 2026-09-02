import { useMutation, useQueryClient } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { IdentityQuotaView, IdentityView, RpcResult, TreeHoleClient } from '@treehole/api';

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
): Promise<RpcResult<model.Thread>> {
  const current = rateOf(input.current);
  const target = rateButtonTarget(input.current, input.button);
  if (target !== model.RateType.RATETYPENORMAL && current !== model.RateType.RATETYPENORMAL) {
    await client.rateThread({ id: input.threadId, type: model.RateType.RATETYPENORMAL });
  }
  return client.rateThread({ id: input.threadId, type: target });
}

export async function executePostRate(
  client: TreeHoleClient,
  input: PostRateMutationInput,
): Promise<RpcResult<model.Post>> {
  const current = rateOf(input.current);
  const target = rateButtonTarget(input.current, input.button);
  if (target !== model.RateType.RATETYPENORMAL && current !== model.RateType.RATETYPENORMAL) {
    await client.ratePost({ id: input.postId, type: model.RateType.RATETYPENORMAL });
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

export function assertIdentityCreationAvailable(quota: IdentityQuotaView): void {
  if (quota.remain === '0') {
    throw new Error('当前身份容量已满');
  }
  if (quota.monthlyRemain === '0') {
    throw new Error('本月身份创建额度已用尽');
  }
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

export function useThreadRate(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ThreadRateMutationInput) => executeThreadRate(client, input),
    onSuccess: async (_result, input) => {
      await invalidateThreadQueries(queryClient, input.threadId);
    },
  });
}

export function usePostRate(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PostRateMutationInput) => executePostRate(client, input),
    onSuccess: async () => {
      await invalidatePostQueries(queryClient, threadId);
    },
  });
}

export function useThreadFavorite(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ThreadFavoriteMutationInput) => executeThreadFavorite(client, input),
    onSuccess: async (_result, input) => {
      await invalidateThreadQueries(queryClient, input.threadId);
    },
  });
}

export function useThreadAppreciation(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AppreciationMutationInput) => {
      if (!input.threadId) throw new Error('threadId is required');
      return executeThreadAppreciation(client, input.threadId);
    },
    onSuccess: async (_result, input) => {
      if (input.threadId) await invalidateThreadQueries(queryClient, input.threadId);
    },
  });
}

export function usePostAppreciation(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: AppreciationMutationInput) => {
      if (!input.postId) throw new Error('postId is required');
      return executePostAppreciation(client, input.postId);
    },
    onSuccess: async () => {
      await invalidatePostQueries(queryClient, threadId);
    },
  });
}

export function useSetActiveIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (identity: IdentityView) => executeSetActiveIdentity(client, identity),
    onSuccess: async () => {
      await invalidateIdentityQueries(queryClient);
    },
  });
}

export function useCreateIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (quota: IdentityQuotaView) => executeCreateIdentity(client, quota),
    onSuccess: async () => {
      await invalidateIdentityQueries(queryClient);
    },
  });
}

export function useDisableIdentity(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (identity: IdentityView) => executeDisableIdentity(client, identity),
    onSuccess: async () => {
      await invalidateIdentityQueries(queryClient);
    },
  });
}

async function invalidateThreadQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  threadId: string,
) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: forumKeys.thread(threadId) }),
    queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds }),
    queryClient.invalidateQueries({ queryKey: forumKeys.personalThreadFeeds }),
    queryClient.invalidateQueries({ queryKey: forumKeys.profile }),
  ]);
}

async function invalidatePostQueries(
  queryClient: ReturnType<typeof useQueryClient>,
  threadId: string,
) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: forumKeys.thread(threadId) }),
    queryClient.invalidateQueries({ queryKey: forumKeys.threadPosts }),
    queryClient.invalidateQueries({ queryKey: forumKeys.userPosts }),
    queryClient.invalidateQueries({ queryKey: forumKeys.profile }),
  ]);
}

async function invalidateIdentityQueries(queryClient: ReturnType<typeof useQueryClient>) {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: forumKeys.profile }),
    queryClient.invalidateQueries({ queryKey: forumKeys.identityQuota }),
    queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds }),
    queryClient.invalidateQueries({ queryKey: forumKeys.personalThreadFeeds }),
    queryClient.invalidateQueries({ queryKey: forumKeys.threadPosts }),
  ]);
}
