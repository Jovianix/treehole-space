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
import { cn } from '../../shared/lib/cn';
import { RequestError } from '../../shared/ui/async-state';
import { Button } from '../../shared/ui/button';
import { useConfirm } from '../../shared/ui/confirm-sheet';

export function IdentityManagement({ client }: { readonly client: TreeHoleClient }) {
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
      <div className="mb-1 flex items-center justify-between gap-3">
        <h3 className="m-0 text-[14px] font-semibold text-ink">
          身份管理
          <span className="ml-1 font-normal tabular-nums text-ink-subtle">
            {identitySummary(profile.data?.identityCount, quota.data?.remain)}
          </span>
        </h3>
        <Button
          variant="primary"
          size="sm"
          type="button"
          aria-label="创建身份"
          title={blockReason ?? '创建身份'}
          className={cn(
            'size-7 min-h-0 rounded-md p-0 disabled:border-line disabled:bg-line disabled:text-ink-muted disabled:opacity-100 disabled:shadow-none',
            blockReason && 'disabled:pointer-events-auto',
          )}
          disabled={!quota.data || Boolean(blockReason) || pending}
          onClick={() => {
            if (quota.data) create.mutate(quota.data);
          }}
        >
          <Plus size={17} aria-hidden="true" />
        </Button>
      </div>
      {profile.isError && <RequestError error={profile.error} />}
      {quota.isError && <RequestError error={quota.error} />}
      {create.isError && <RequestError error={create.error} />}
      <ul className="m-0 list-none p-0">
        {identities.map((identity) => {
          const canSwitch =
            !identity.isActive &&
            identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL &&
            Boolean(identity.id) &&
            identity.id !== '0';
          const canDelete = canSwitch && !identity.isSpecial;
          const name = identity.code || `身份 ${identity.id}`;

          return (
            <li key={identity.id} className="flex items-center justify-between gap-2 py-1">
              <p
                title={name}
                className={cn(
                  'm-0 min-w-0 truncate text-[13.5px]',
                  identity.isActive ? 'font-bold text-brand' : 'text-ink-muted',
                )}
              >
                {name}
              </p>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  className="inline-flex size-7 items-center justify-center rounded-md text-ink-muted outline-none hover:bg-surface-muted hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-35"
                  aria-label={`激活身份 ${name}`}
                  title="切换为当前身份"
                  disabled={pending || !canSwitch}
                  onClick={() => setActive.mutate(identity)}
                >
                  <UserRoundCheck size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="inline-flex size-7 items-center justify-center rounded-md text-danger outline-none hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-danger/40 disabled:pointer-events-none disabled:opacity-35"
                  aria-label={`删除身份 ${name}`}
                  title="删除身份"
                  disabled={pending || !canDelete}
                  onClick={() => deleteIdentity(identity)}
                >
                  <Trash2 size={15} aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {quota.data && (
        <p className="mt-1.5 text-xs tabular-nums text-ink-subtle">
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

function identitySummary(identityCount: number | undefined, remain: string | undefined): string {
  if (identityCount === undefined || remain === undefined) {
    return '';
  }

  return `（${identityCount}/${BigInt(identityCount) + BigInt(remain)}）`;
}
