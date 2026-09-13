import { useIsMutating } from '@tanstack/react-query';
import type { TreeHoleClient } from '@treehole/api';

import { useProfile } from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { RequestError } from '../../shared/ui/async-state';
import { useCheckIn } from './settings-data';

export function CheckInPanel({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const checkIn = useCheckIn(client);
  const pending = useIsMutating({ mutationKey: ['check-in'] }) > 0;
  return (
    <section className="space-y-3" aria-label="签到">
      <div className="flex flex-wrap gap-3">
        <Button type="button" disabled={pending} onClick={() => checkIn.mutate()}>
          {pending ? '签到并读取余额中…' : '签到'}
        </Button>
        <Button
          type="button"
          disabled={pending || profile.isFetching}
          onClick={() => void profile.refetch()}
        >
          重新读取余额
        </Button>
      </div>
      {checkIn.isError ? <RequestError error={checkIn.error} /> : null}
      {checkIn.isSuccess ? (
        <p role="status" className="text-sm text-ink-muted">
          签到成功，本次获得 {checkIn.data.response.fishCount} 个小鱼干。
          {profile.isError
            ? '余额读取失败，请重新读取。'
            : `账户余额：${profile.data?.fishCount.toFixed(1) ?? '…'}。`}
        </p>
      ) : null}
    </section>
  );
}
