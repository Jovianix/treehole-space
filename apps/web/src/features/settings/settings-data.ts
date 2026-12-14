import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { normalizeUser, type TreeHoleClient, type UserView } from '@treehole/api';
import type { model } from '@treehole/proto';
import { GrpcWebError } from '@treehole/transport';

import { forumKeys } from '../../forum-keys';
import { cancelForumQueries, refreshForumQueries, threadListKeys } from '../../forum-cache';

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
    networkMode: 'always',
    mutationFn: async (changes: SettingChanges) => {
      // Merge only edited fields into a fresh snapshot: UpdateSetting replaces settings.
      const user = (await client.getProfile()).response;
      return client.updateSetting({ ...user.setting, ...changes });
    },
    onSuccess: async (result) => {
      await cancelForumQueries(queryClient, [forumKeys.profile]);
      queryClient.setQueryData<UserView>(
        forumKeys.profile,
        (profile) =>
          profile && {
            ...profile,
            setting: result.response,
          },
      );
      // Failed readback remains a query error; the successful write is not retried.
      await refreshForumQueries(queryClient, [forumKeys.profile, ...threadListKeys]);
    },
  });
}

const DAY_MS = 86_400_000;
const UTC_8_OFFSET_MS = 8 * 60 * 60 * 1000;

export function checkInDay(now: number) {
  const local = now + UTC_8_OFFSET_MS;
  return {
    date: new Date(local).toISOString().slice(0, 10),
    untilMidnight: DAY_MS - (local % DAY_MS),
  };
}

export async function submitCheckIn(client: TreeHoleClient) {
  try {
    await client.checkIn();
  } catch (error) {
    // The only expected business rejection is a duplicate daily check-in.
    if (!(
      error instanceof GrpcWebError &&
      error.httpStatus === 200 &&
      (error.code === 2 || error.code === 6 || error.code === 9)
    )) {
      throw error;
    }
  }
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
