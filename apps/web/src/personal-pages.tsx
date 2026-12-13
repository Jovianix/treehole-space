import { Link } from 'react-router-dom';
import { ArrowRightLeft, ChevronRight, Trash2 } from 'lucide-react';

import {
  flattenPostPages,
  flattenThreadPages,
  useIdentityQuota,
  usePersonalThreadFeed,
  useProfile,
  useProfileWritePending,
  useUserPosts,
  type PersonalThreadFeedMode,
} from './forum-data';
import { useCreateIdentity, useDisableIdentity, useSetActiveIdentity } from './forum-mutations';
import type { IdentityView, TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';
import { PostList, ThreadList } from './features/forum/forum-components';
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { useConfirm } from './shared/ui/confirm-sheet';
import { formatDateOnly, formatDateTime } from './shared/date';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';
import { ThemeSwitcher } from './shared/ui/theme-switcher';
import { readingPreferences } from './features/forum/reading';
import { CheckInPanel } from './features/settings/check-in-panel';

export { NotificationsPage } from './features/notifications/notifications-page';

export function ProfilePage({
  client,
  onLogout,
}: {
  readonly client: TreeHoleClient;
  readonly onLogout: () => void;
}) {
  const profile = useProfile(client);
  const profileWritePending = useProfileWritePending();
  const quota = useIdentityQuota(client);
  const createIdentity = useCreateIdentity(client);
  const canCreate =
    quota.data !== undefined && quota.data.remain !== '0' && quota.data.monthlyRemain !== '0';
  const stats = profile.data
    ? ([
        ['注册时间', formatDateOnly(profile.data.createdAt)],
        ['账号状态', userStatusLabel(profile.data.status)],
        ['角色', userRoleLabel(profile.data.role)],
        ['小鱼干', profile.data.fishCount.toFixed(1)],
        ['获赞', profile.data.profileStats?.likedCount ?? '—'],
        ['获感谢', profile.data.profileStats?.appreciationCount ?? '—'],
      ] as const)
    : [];

  return (
    <section className="space-y-6">
      <header>
        <h2 className="m-0 hidden text-[22px] font-semibold tracking-tight text-ink lg:block">
          我的
          {profile.data?.account ? (
            <span className="ml-2 font-mono text-[13px] font-normal text-ink-subtle">
              {profile.data.account}
            </span>
          ) : null}
        </h2>
      </header>
      {profile.isPending ? <LoadingState label="加载资料中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data ? (
        <dl className="m-0 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {stats.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-[11.5px] text-ink-subtle">{label}</dt>
              <dd className="m-0 mt-0.5 truncate font-mono text-[15px] font-semibold tabular-nums text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <nav aria-label="个人中心导航" className="-mx-4 border-y border-line lg:mx-0">
        <ul className="m-0 divide-y divide-line p-0">
          <ProfileLink to="/me/settings" label="个人设置" />
          <ProfileLink
            to="/me/threads"
            label="我的发帖"
            meta={profile.data?.profileStats?.threadCount}
          />
          <ProfileLink to="/me/posts" label="我的回复" />
          <ProfileLink to="/me/favorites" label="我的收藏" />
          <ProfileLink to="/tools/rsa" label="RSA 加密工具" />
        </ul>
      </nav>

      <CheckInPanel client={client} />

      <div className="flex items-center justify-between gap-3 border-t border-line pt-5">
        <h3 className="m-0 text-[14px] font-semibold text-ink">
          身份管理
          <span className="ml-1 font-normal text-ink-subtle">
            {identitySummary(profile.data?.identityCount, quota.data?.remain)}
          </span>
        </h3>
        <Button
          variant="secondary"
          size="sm"
          type="button"
          aria-label="创建身份"
          title="创建身份"
          disabled={!canCreate || profileWritePending}
          onClick={() => {
            if (quota.data) createIdentity.mutate(quota.data);
          }}
        >
          新建身份
        </Button>
      </div>
      {quota.isPending ? <LoadingState label="加载身份额度中…" /> : null}
      {quota.isError ? <RequestError error={quota.error} /> : null}
      {quota.data ? (
        <p className="m-0 text-xs text-ink-subtle">
          本月剩余：
          <span className="font-mono font-semibold tabular-nums text-ink">
            {quota.data.monthlyRemain}
          </span>
        </p>
      ) : null}
      {createIdentity.isError ? <RequestError error={createIdentity.error} /> : null}
      {profile.data?.identities.length === 0 ? <EmptyState label="暂无身份。" /> : null}
      {profile.data ? <IdentityItems client={client} identities={profile.data.identities} /> : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <h3 className="m-0 text-[14px] font-semibold text-ink">显示模式</h3>
        <ThemeSwitcher />
      </div>

      <div className="border-t border-line pt-5">
        <Button type="button" variant="danger" onClick={onLogout}>
          退出登录
        </Button>
      </div>
    </section>
  );
}

function ProfileLink({
  to,
  label,
  meta,
}: {
  readonly to: string;
  readonly label: string;
  readonly meta?: string;
}) {
  return (
    <li className="list-none">
      <Link
        to={to}
        className="flex min-h-11 items-center justify-between gap-3 px-4 text-sm text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand lg:px-1"
      >
        <span>{label}</span>
        <span className="flex shrink-0 items-center gap-2">
          {meta ? (
            <span className="font-mono text-[11.5px] tabular-nums text-ink-subtle">{meta}</span>
          ) : null}
          <ChevronRight size={15} aria-hidden="true" className="text-ink-subtle" />
        </span>
      </Link>
    </li>
  );
}

export function PersonalThreadsPage({
  client,
  mode,
}: {
  readonly client: TreeHoleClient;
  readonly mode: PersonalThreadFeedMode;
}) {
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const query = usePersonalThreadFeed(client, mode);
  const threads = flattenThreadPages(query.data);
  const title = mode === 'threads' ? '我的发帖' : '我的收藏';

  return (
    <section className="space-y-5">
      <header className="flex items-baseline justify-between gap-3">
        <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">{title}</h2>
        <Link to="/me" className="text-[13px] text-ink-muted transition-colors hover:text-ink">
          返回我的
        </Link>
      </header>
      {query.isPending ? <LoadingState label="加载主题中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? (
        <EmptyState label="暂无主题。" />
      ) : null}
      <ThreadList
        threads={threads}
        keyPrefix={mode}
        preferences={{ ...preferences, dimRead: false }}
      />
      <InfiniteScrollTrigger
        hasMore={query.isPending || query.isError ? undefined : query.hasNextPage}
        isLoading={query.isFetchingNextPage}
        showEnd={threads.length > 0}
        endLabel="没有更多主题"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

export function PersonalPostsPage({ client }: { readonly client: TreeHoleClient }) {
  const query = useUserPosts(client);
  const posts = flattenPostPages(query.data);

  return (
    <section className="space-y-5">
      <header className="flex items-baseline justify-between gap-3">
        <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">我的回复</h2>
        <Link to="/me" className="text-[13px] text-ink-muted transition-colors hover:text-ink">
          返回我的
        </Link>
      </header>
      {query.isPending ? <LoadingState label="加载回复中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && posts.length === 0 ? (
        <EmptyState label="暂无回复。" />
      ) : null}
      <PostList posts={posts} keyPrefix="user-post" showThreadLink />
      <InfiniteScrollTrigger
        hasMore={query.isPending || query.isError ? undefined : query.hasNextPage}
        isLoading={query.isFetchingNextPage}
        showEnd={posts.length > 0}
        endLabel="没有更多回复"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

function IdentityItems({
  client,
  identities,
}: {
  readonly client: TreeHoleClient;
  readonly identities: readonly IdentityView[];
}) {
  const orderedIdentities = [...identities].sort(compareIdentityCreatedAt);

  return (
    <ul className="m-0 list-none divide-y divide-line border-t border-line p-0">
      {orderedIdentities.map((identity, index) => (
        <IdentityItem
          client={client}
          identity={identity}
          key={identity.id || `identity-${index}`}
        />
      ))}
    </ul>
  );
}

function IdentityItem({
  client,
  identity,
}: {
  readonly client: TreeHoleClient;
  readonly identity: IdentityView;
}) {
  const profileWritePending = useProfileWritePending();
  const confirm = useConfirm();
  const setActive = useSetActiveIdentity(client);
  const disable = useDisableIdentity(client);
  const canDisable =
    !identity.isActive &&
    !identity.isSpecial &&
    identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL;
  const canSwitch =
    !identity.isActive &&
    identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL &&
    Boolean(identity.id);

  return (
    <li className="py-3.5 text-sm first:pt-2">
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 min-w-0 font-mono text-[13.5px] font-semibold text-ink">
          <span className="truncate">{identity.code || `身份 ${identity.id}`}</span>
          {identity.isActive ? (
            <span className="ml-1.5 rounded bg-brand-soft px-1.5 py-0.5 font-sans text-[10.5px] font-medium text-brand-strong">
              当前
            </span>
          ) : null}
        </p>
        {!identity.isActive && (canSwitch || canDisable) ? (
          <div className="flex shrink-0 items-center gap-1">
            {canSwitch ? (
              <button
                type="button"
                className="inline-flex size-7 items-center justify-center rounded-md border-0 bg-transparent p-0 text-ink-muted outline-none transition-colors hover:bg-surface-muted hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50"
                aria-label="切换为当前身份"
                title="切换为当前身份"
                disabled={profileWritePending}
                onClick={() => setActive.mutate(identity)}
              >
                <ArrowRightLeft size={15} aria-hidden="true" />
              </button>
            ) : null}
            {canDisable ? (
              <button
                type="button"
                className="inline-flex size-7 items-center justify-center rounded-md border-0 bg-transparent p-0 text-ink-subtle outline-none transition-colors hover:bg-surface-muted hover:text-danger focus-visible:ring-2 focus-visible:ring-danger/40 disabled:pointer-events-none disabled:opacity-50"
                aria-label="删除身份"
                title="删除身份"
                disabled={profileWritePending}
                onClick={async () => {
                  const ok = await confirm({
                    title: '禁用这个身份？',
                    description: '禁用后无法恢复。',
                    confirmLabel: '禁用',
                    tone: 'danger',
                  });
                  if (ok) disable.mutate(identity);
                }}
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="mt-0.5 flex items-center justify-between gap-3 text-[11.5px] text-ink-subtle">
        <span>{identityStatusLabel(identity.status)}</span>
        <time className="tabular-nums" dateTime={identity.createdAt || undefined}>
          {formatDateTime(identity.createdAt)}
        </time>
      </div>
      {setActive.isError ? <RequestError error={setActive.error} /> : null}
      {disable.isError ? <RequestError error={disable.error} /> : null}
    </li>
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

function userStatusLabel(status: model.UserStatus): string {
  if (status === model.UserStatus.USERSTATUSREADONLY) return '只读';
  if (status === model.UserStatus.USERSTATUSBANNED) return '已封禁';
  return '正常';
}

function userRoleLabel(role: model.UserRole): string {
  if (role === model.UserRole.USERROLESUPERADMIN) return '超级管理员';
  if (role === model.UserRole.USERROLEADMIN) return '管理员';
  return '普通用户';
}
