import { Fish, RefreshCw } from 'lucide-react';
import type { TreeHoleClient } from '@treehole/api';

import { useProfile, useProfileWritePending } from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { CheckInButton } from './daily-check-in';

export function CheckInPanel({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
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
          <CheckInButton placement="profile" />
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
    </section>
  );
}
