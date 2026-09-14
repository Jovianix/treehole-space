import { Fish, RefreshCw } from 'lucide-react';
import type { TreeHoleClient } from '@treehole/api';

import { useProfile, useProfileWritePending } from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { RequestError } from '../../shared/ui/async-state';
import { useCheckIn } from './settings-data';

export function CheckInPanel({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const checkIn = useCheckIn(client);
  const pending = useProfileWritePending();
  return (
    <section
      className="space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5"
      aria-label="签到"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Fish size={21} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-ink">每日签到</h3>
            <p className="mt-1 text-xs text-ink-muted">领取小鱼干，感谢值得收藏的分享。</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={pending}
            onClick={() => checkIn.mutate()}
          >
            {checkIn.isPending ? '签到并读取余额中…' : '签到'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="!size-8 !p-0"
            aria-label="重新读取余额"
            title="重新读取余额"
            disabled={pending || profile.isFetching}
            onClick={() => void profile.refetch()}
          >
            <RefreshCw size={15} aria-hidden="true" />
          </Button>
        </div>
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
