import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { normalizeUser, type TreeHoleClient, type UserView } from '@treehole/api';
import type { model } from '@treehole/proto';

import { forumKeys } from '../../forum-keys';

export type SettingChanges = Partial<
  Pick<
    model.Setting.$Properties,
    | 'filteredWords'
    | 'filteredTagIds'
    | 'filteredCategoryIds'
    | 'inactiveRead'
    | 'hideBadPosts'
    | 'hideBadThreads'
  >
>;

export function useSettingsProfile(client: TreeHoleClient) {
  return useQuery({
    queryKey: forumKeys.profile,
    queryFn: async ({ signal }) => normalizeUser((await client.getProfile({ signal })).response),
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
}

export function useSaveSettings(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['settings-write'],
    retry: false,
    networkMode: 'always',
    mutationFn: async (changes: SettingChanges) => {
      // Merge only edited fields into a fresh snapshot: UpdateSetting replaces settings.
      const user = (await client.getProfile()).response;
      return client.updateSetting({ ...user.setting, ...changes });
    },
    onSuccess: async (result) => {
      await queryClient.cancelQueries({ queryKey: forumKeys.profile });
      queryClient.setQueryData<UserView>(
        forumKeys.profile,
        (profile) =>
          profile && {
            ...profile,
            setting: result.response,
          },
      );
      // Failed readback remains a query error; the successful write is not retried.
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: forumKeys.profile, refetchType: 'all' }),
        queryClient.invalidateQueries({ queryKey: forumKeys.threadFeeds }),
      ]);
    },
  });
}

export function useCheckIn(client: TreeHoleClient) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['check-in'],
    retry: false,
    networkMode: 'always',
    mutationFn: () => client.checkIn(),
    // fish_count is the reward, not the account balance.
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: forumKeys.profile });
      await queryClient.invalidateQueries({ queryKey: forumKeys.profile, refetchType: 'all' });
    },
  });
}

export function readFilteredWords(value: string | null | undefined): readonly string[] | null {
  if (!value) return [];
  try {
    const words: unknown = JSON.parse(value);
    return Array.isArray(words) && words.every((word) => typeof word === 'string') ? words : null;
  } catch {
    return null;
  }
}

export function readFilteredIds(value: string | null | undefined): readonly string[] | null {
  if (!value) return [];
  // Keep JSON integer tokens as strings to avoid rounding uint64 identifiers.
  if (!/^\s*\[\s*(?:(?:0|[1-9]\d*)\s*(?:,\s*(?:0|[1-9]\d*)\s*)*)?\]\s*$/.test(value)) return null;
  return value.match(/\d+/g) ?? [];
}

export function writeFilteredIds(ids: readonly string[]): string {
  return `[${ids.join(',')}]`;
}
