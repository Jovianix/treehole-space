import {
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
  type QueryClient,
} from '@tanstack/react-query';
import {
  int64ToString,
  normalizeSubscribe,
  type PutSubscribeInput,
  type TreeHoleClient,
} from '@treehole/api';
import type { model } from '@treehole/proto';

import type { NotificationsPage } from '../../forum-data';
import { forumKeys } from '../../forum-keys';

async function refreshReadState(queryClient: QueryClient, id?: string) {
  await queryClient.cancelQueries({ queryKey: forumKeys.notifications });
  for (const onlyUnread of [false, true]) {
    queryClient.setQueryData<InfiniteData<NotificationsPage, string>>(
      forumKeys.notificationFeed(onlyUnread),
      (data) =>
        data && {
          ...data,
          pages: data.pages.map((page) => ({
            ...page,
            items: page.items.flatMap((item) => {
              if (id !== undefined && item.id !== id) return [item];
              if (onlyUnread) return [];
              return [
                {
                  ...item,
                  hasRead: true,
                  raw: item.raw ? { ...item.raw, hasRead: true } : undefined,
                },
              ];
            }),
          })),
        },
    );
  }
  // Read the authoritative count; a notification may aggregate multiple events.
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: forumKeys.unreadNotificationCount,
      refetchType: 'all',
    }),
    queryClient.invalidateQueries({ queryKey: forumKeys.notifications }),
  ]);
}

export function useMarkNotificationRead(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['notification-read'],
    mutationFn: (notification: model.Notification.$Properties) =>
      client.putNotificationRead(notification),
    retry: false,
    networkMode: 'always',
    onSuccess: (_result, notification) =>
      refreshReadState(queryClient, int64ToString(notification.model?.id)),
  });
}

export function useMarkAllNotificationsRead(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['notification-read'],
    mutationFn: () => client.putAllNotificationRead(),
    retry: false,
    networkMode: 'always',
    onSuccess: () => refreshReadState(queryClient),
  });
}

export function useSubscribe(client: TreeHoleClient, threadId: string) {
  return useQuery({
    queryKey: forumKeys.subscription(threadId),
    queryFn: async ({ signal }) =>
      normalizeSubscribe((await client.getSubscribe(threadId, { signal })).response),
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useSaveSubscribe(client: TreeHoleClient, threadId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['subscription-write', threadId],
    mutationFn: (input: Omit<PutSubscribeInput, 'threadId'>) =>
      client.putSubscribe({ ...input, threadId }),
    retry: false,
    networkMode: 'always',
    // A failed readback stays a query error and does not turn the write into a failure.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: forumKeys.subscription(threadId) }),
  });
}
