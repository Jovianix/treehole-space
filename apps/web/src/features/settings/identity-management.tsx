import { Plus, Trash2, UserRoundCheck } from 'lucide-react';
import type { IdentityView, TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';

import { useIdentityQuota, useProfile, useProfileWritePending } from '../../forum-data';
import {
  identityCreationBlockReason,
  useCreateIdentity,
  useDisableIdentity,
  useSetActiveIdentity,
} from '../../forum-mutations';
import { formatDateTime } from '../../shared/date';
import { cn } from '../../shared/lib/cn';
import { EmptyState, LoadingState, RequestError } from '../../shared/ui/async-state';
import { Button } from '../../shared/ui/button';
import { useConfirm } from '../../shared/ui/confirm-sheet';

export function IdentityManagement({
  client,
  compact = false,
}: {
  readonly client: TreeHoleClient;
  readonly compact?: boolean;
}) {
  const profile = useProfile(client);
  const quota = useIdentityQuota(client);
  const pending = useProfileWritePending();
  const create = useCreateIdentity(client);
  const setActive = useSetActiveIdentity(client);
  const disable = useDisableIdentity(client);
  const confirm = useConfirm();
  const blockReason = quota.data && identityCreationBlockReason(quota.data);
  const identities = [...(profile.data?.identities ?? [])].sort(compareIdentityCreatedAt);

  async function deleteIdentity(identity: IdentityView) {
    const ok = await confirm({
      title: `删除身份 ${identity.code}？`,
      description: '删除后无法恢复。',
      confirmLabel: '删除',
      tone: 'dangerSolid',
    });
    if (ok) disable.mutate(identity);
  }

  return (
    <>
      <div
        className={cn(
          'flex items-center justify-between gap-3',
          compact ? 'mb-1 pl-2.5 pr-1' : 'border-t border-line pt-5',
        )}
      >
        <h3 className="m-0 text-[14px] font-semibold text-ink">
          身份管理
          <span className="ml-1 font-normal tabular-nums text-ink-subtle">
            {identitySummary(profile.data?.identityCount, quota.data?.remain)}
          </span>
        </h3>
        <Button
          variant={compact ? 'primary' : 'secondary'}
          size="sm"
          type="button"
          aria-label="创建身份"
          title={blockReason ?? '创建身份'}
          className={cn(
            blockReason && 'disabled:pointer-events-auto',
            compact &&
              'size-7 min-h-0 rounded-md p-0 disabled:border-line disabled:bg-line disabled:text-ink-muted disabled:opacity-100 disabled:shadow-none',
          )}
          disabled={!quota.data || Boolean(blockReason) || pending}
          onClick={() => {
            if (quota.data) create.mutate(quota.data);
          }}
        >
          {compact ? <Plus size={17} aria-hidden="true" /> : '新建身份'}
        </Button>
      </div>
      {compact && profile.isError && <RequestError error={profile.error} />}
      {!compact && quota.isPending && <LoadingState label="加载身份额度中…" />}
      {quota.isError && <RequestError error={quota.error} />}
      {!compact && quota.data && (
        <p className="m-0 text-xs text-ink-subtle">
          本月剩余：
          <span className="font-mono font-semibold tabular-nums text-ink">
            {quota.data.monthlyRemain}
          </span>
        </p>
      )}
      {create.isError && <RequestError error={create.error} />}
      {!compact && profile.data?.identityCount === 0 && <EmptyState label="暂无身份。" />}
      <ul
        className={cn('m-0 list-none p-0', !compact && 'divide-y divide-line border-t border-line')}
      >
        {identities.map((identity) => {
          const canSwitch =
            !identity.isActive &&
            identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL &&
            Boolean(identity.id) &&
            identity.id !== '0';
          const canDelete = canSwitch && !identity.isSpecial;
          const name = identity.code || `身份 ${identity.id}`;

          return (
            <li
              key={identity.id}
              className={compact ? 'py-1 pl-2.5 pr-1' : 'py-3.5 text-sm first:pt-2'}
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  title={name}
                  className={cn(
                    'm-0 min-w-0 truncate text-[13.5px]',
                    compact
                      ? identity.isActive
                        ? 'font-bold text-brand'
                        : 'text-ink-muted'
                      : 'font-mono font-semibold text-ink',
                  )}
                >
                  {name}
                  {!compact && identity.isActive && (
                    <span className="ml-1.5 rounded bg-brand-soft px-1.5 py-0.5 font-sans text-[10.5px] font-medium text-brand-strong">
                      当前
                    </span>
                  )}
                </p>
                <div className="flex shrink-0 items-center gap-1">
                  {(compact || canSwitch) && (
                    <button
                      type="button"
                      className="inline-flex size-7 items-center justify-center rounded-md text-ink-muted outline-none transition-colors hover:bg-surface-muted hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-35"
                      aria-label={`激活身份 ${name}`}
                      title="切换为当前身份"
                      disabled={pending || !canSwitch}
                      onClick={() => setActive.mutate(identity)}
                    >
                      <UserRoundCheck size={16} aria-hidden="true" />
                    </button>
                  )}
                  {(compact || canDelete) && (
                    <button
                      type="button"
                      className={cn(
                        'inline-flex size-7 items-center justify-center rounded-md outline-none transition-colors hover:bg-surface-muted hover:text-danger focus-visible:ring-2 focus-visible:ring-danger/40 disabled:pointer-events-none disabled:opacity-35',
                        compact ? 'text-danger' : 'text-ink-subtle',
                      )}
                      aria-label={`删除身份 ${name}`}
                      title="删除身份"
                      disabled={pending || !canDelete}
                      onClick={() => deleteIdentity(identity)}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              {!compact && (
                <div className="mt-0.5 flex items-center justify-between gap-3 text-[11.5px] text-ink-subtle">
                  <span>{identityStatusLabel(identity.status)}</span>
                  <time className="tabular-nums" dateTime={identity.createdAt || undefined}>
                    {formatDateTime(identity.createdAt)}
                  </time>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {compact && quota.data && (
        <p className="mt-1.5 px-2.5 text-xs tabular-nums text-ink-subtle">
          本月可创建 {quota.data.monthlyRemain}/10
        </p>
      )}
      {setActive.isError && <RequestError error={setActive.error} />}
      {disable.isError && <RequestError error={disable.error} />}
    </>
  );
}

function compareIdentityCreatedAt(left: IdentityView, right: IdentityView): number {
  const leftTime = Date.parse(left.createdAt);
  const rightTime = Date.parse(right.createdAt);
  const leftValid = Number.isFinite(leftTime);
  const rightValid = Number.isFinite(rightTime);

  if (leftValid !== rightValid) {
    return leftValid ? -1 : 1;
  }

  return leftValid && rightValid ? rightTime - leftTime : 0;
}

function identityStatusLabel(status: model.IdentityStatus): string {
  if (status === model.IdentityStatus.IDENTITYSTATUSDELETED) return '已删除';
  if (status === model.IdentityStatus.IDENTITYSTATUSBANNED) return '已封禁';
  return '正常';
}

function identitySummary(identityCount: number | undefined, remain: string | undefined): string {
  if (identityCount === undefined || remain === undefined) {
    return '';
  }

  return `（${identityCount}/${BigInt(identityCount) + BigInt(remain)}）`;
}
