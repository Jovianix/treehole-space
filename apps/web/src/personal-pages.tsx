import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, Trash2 } from 'lucide-react';

import {
  flattenNotificationPages,
  flattenPostPages,
  flattenThreadPages,
  useIdentityQuota,
  useNotifications,
  usePersonalThreadFeed,
  useProfile,
  useUnreadNotificationCount,
  useUserPosts,
  type PersonalThreadFeedMode,
} from './forum-data';
import { useCreateIdentity, useDisableIdentity, useSetActiveIdentity } from './forum-mutations';
import type { IdentityView, NotificationView, TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';
import { PostList, ThreadList } from './features/forum/forum-components';
import { EmptyState, LoadMoreButton, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { formatDateOnly, formatDateTime } from './shared/date';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';
import { ThemeSwitcher } from './shared/ui/theme-switcher';

export function ProfilePage({
  client,
  onLogout,
}: {
  readonly client: TreeHoleClient;
  readonly onLogout: () => void;
}) {
  const profile = useProfile(client);
  const quota = useIdentityQuota(client);
  const createIdentity = useCreateIdentity(client);
  const canCreate =
    quota.data !== undefined && quota.data.remain !== '0' && quota.data.monthlyRemain !== '0';

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">
        我的{profile.data?.account ? ` · ${profile.data.account}` : ''}
      </h2>
      {profile.isPending ? <LoadingState label="加载资料中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data ? (
        <dl className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-base">
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <dt className="text-base text-ink-muted">注册时间</dt>
            <dd className="font-semibold text-ink">{formatDateOnly(profile.data.createdAt)}</dd>
          </div>
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <dt className="text-base text-ink-muted">账号状态</dt>
            <dd className="font-semibold text-ink">{userStatusLabel(profile.data.status)}</dd>
          </div>
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <dt className="text-base text-ink-muted">角色</dt>
            <dd className="font-semibold text-ink">{userRoleLabel(profile.data.role)}</dd>
          </div>
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <dt className="text-base text-ink-muted">小鱼干</dt>
            <dd className="font-semibold tabular-nums text-ink">
              {profile.data.fishCount.toFixed(1)}
            </dd>
          </div>
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            <dt className="text-base text-ink-muted">获感谢</dt>
            <dd className="font-semibold tabular-nums text-ink">
              {profile.data.profileStats?.appreciationCount ?? '—'}
            </dd>
          </div>
        </dl>
      ) : null}
      <nav aria-label="个人中心导航" className="flex flex-wrap gap-2">
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/threads"
        >
          我的发帖
          {profile.data?.profileStats ? ` (${profile.data.profileStats.threadCount})` : ''}
        </Link>
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/posts"
        >
          我的回复
          {profile.data?.profileStats ? ` (${profile.data.profileStats.likedCount})` : ''}
        </Link>
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/favorites"
        >
          我的收藏
        </Link>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h3 className="text-lg font-semibold text-ink">
          身份管理{identitySummary(profile.data?.identityCount, quota.data?.remain)}
        </h3>
        <Button
          variant="primary"
          size="sm"
          type="button"
          aria-label="创建身份"
          title="创建身份"
          className="!size-7 !min-h-0 !p-0 rounded-md text-base leading-none"
          disabled={!canCreate || createIdentity.isPending}
          onClick={() => {
            if (quota.data) createIdentity.mutate(quota.data);
          }}
        >
          +
        </Button>
      </div>
      {quota.isPending ? <LoadingState label="加载身份额度中…" /> : null}
      {quota.isError ? <RequestError error={quota.error} /> : null}
      {quota.data ? (
        <p className="-mt-3 text-sm text-ink-muted">
          本月剩余：
          <span className="font-semibold tabular-nums text-ink">{quota.data.monthlyRemain}</span>
        </p>
      ) : null}
      {createIdentity.isError ? <RequestError error={createIdentity.error} /> : null}
      {profile.data?.identities.length === 0 ? <EmptyState label="暂无身份。" /> : null}
      {profile.data ? <IdentityItems client={client} identities={profile.data.identities} /> : null}

      <div className="!mt-8 flex flex-wrap items-center justify-start gap-4">
        <h3 className="text-lg font-semibold text-ink">显示模式</h3>
        <ThemeSwitcher />
      </div>

      <div className="pt-5">
        <Button type="button" variant="danger" onClick={onLogout}>
          退出
        </Button>
      </div>
    </section>
  );
}

export function PersonalThreadsPage({
  client,
  mode,
}: {
  readonly client: TreeHoleClient;
  readonly mode: PersonalThreadFeedMode;
}) {
  const query = usePersonalThreadFeed(client, mode);
  const threads = flattenThreadPages(query.data);
  const title = mode === 'threads' ? '我的发帖' : '我的收藏';

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{title}</h2>
      <p className="text-sm">
        <Link className="font-medium" to="/me">
          ← 返回我的
        </Link>
      </p>
      {query.isPending ? <LoadingState label="加载主题中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? (
        <EmptyState label="暂无主题。" />
      ) : null}
      <ThreadList threads={threads} keyPrefix={mode} />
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
      <h2 className="text-2xl font-semibold tracking-tight text-ink">我的回复</h2>
      <p className="text-sm">
        <Link className="font-medium" to="/me">
          ← 返回我的
        </Link>
      </p>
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

export function NotificationsPage({ client }: { readonly client: TreeHoleClient }) {
  const [onlyUnread, setOnlyUnread] = useState(false);
  const unreadCount = useUnreadNotificationCount(client);
  const query = useNotifications(client, onlyUnread);
  const notifications = flattenNotificationPages(query.data);

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">通知</h2>
      <p className="text-sm text-ink-muted">此页面只读取通知，不会自动标记单条或全部通知为已读。</p>
      {unreadCount.isPending ? <LoadingState label="读取未读数量中…" /> : null}
      {unreadCount.isError ? <RequestError error={unreadCount.error} /> : null}
      {unreadCount.data ? (
        <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand-strong">
          未读通知：{unreadCount.data}
        </p>
      ) : null}
      <p>
        <label className="inline-flex items-center gap-2 text-sm text-ink-muted">
          <input
            className="size-4 accent-brand"
            type="checkbox"
            checked={onlyUnread}
            onChange={(event) => setOnlyUnread(event.target.checked)}
          />{' '}
          仅显示未读
        </label>
      </p>
      {query.isPending ? <LoadingState label="加载通知中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && notifications.length === 0 ? (
        <EmptyState label="暂无通知。" />
      ) : null}
      <NotificationItems notifications={notifications} />
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={notifications.length > 0}
        label="加载更多通知"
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
    <ul className="m-0 -mt-3 divide-y divide-line p-0">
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
    <li className="py-4 text-sm first:pt-0 last:pb-0">
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 min-w-0 font-semibold text-ink">
          <span className="truncate">{identity.code || `身份 ${identity.id}`}</span>
          {identity.isActive ? (
            <sup className="ml-1 text-sm font-extrabold text-brand" title="当前身份">
              *
            </sup>
          ) : null}
        </p>
        {!identity.isActive && (canSwitch || canDisable) ? (
          <div className="flex shrink-0 items-center gap-1">
            {canSwitch ? (
              <button
                type="button"
                className="inline-flex size-7 items-center justify-center rounded-md border-0 bg-transparent p-0 text-ink-muted outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50"
                aria-label="切换为当前身份"
                title="切换为当前身份"
                disabled={setActive.isPending || disable.isPending}
                onClick={() => setActive.mutate(identity)}
              >
                <ArrowRightLeft size={16} aria-hidden="true" />
              </button>
            ) : null}
            {canDisable ? (
              <button
                type="button"
                className="inline-flex size-7 items-center justify-center rounded-md border-0 bg-transparent p-0 text-danger outline-none hover:text-danger focus-visible:ring-2 focus-visible:ring-danger/40 disabled:pointer-events-none disabled:opacity-50"
                aria-label="删除身份"
                title="删除身份"
                disabled={setActive.isPending || disable.isPending}
                onClick={() => {
                  if (window.confirm('禁用后无法恢复，确认禁用这个身份吗？')) {
                    disable.mutate(identity);
                  }
                }}
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="mt-1 flex items-center justify-between gap-3 text-xs text-ink-muted">
        <span>{identityStatusLabel(identity.status)}</span>
        <time dateTime={identity.createdAt || undefined}>{formatDateTime(identity.createdAt)}</time>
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

function NotificationItems({
  notifications,
}: {
  readonly notifications: readonly NotificationView[];
}) {
  return (
    <ul className="m-0 space-y-3 p-0">
      {notifications.map((notification, index) => (
        <li
          key={notification.id || `notification-${index}`}
          className="list-none rounded-xl border border-line bg-surface p-4 shadow-sm"
        >
          <article>
            <h3 className="text-sm font-semibold text-ink">
              {notificationTypeLabel(notification.type)}
              {notification.hasRead ? '（已读）' : '（未读）'}
            </h3>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {notification.message || '没有通知正文。'}
            </p>
            {notification.count !== '0' ? (
              <p className="mt-2 text-xs text-ink-muted">数量：{notification.count}</p>
            ) : null}
            <p className="mt-1 text-xs text-ink-muted">
              更新时间：{notification.updatedAt || notification.lastUpdateAt}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

function identityStatusLabel(status: model.IdentityStatus): string {
  if (status === model.IdentityStatus.IDENTITYSTATUSDELETED) return '已删除';
  if (status === model.IdentityStatus.IDENTITYSTATUSBANNED) return '已封禁';
  return '正常';
}

function notificationTypeLabel(type: model.NotificationType): string {
  if (type === model.NotificationType.POSTREPLIED) return '回复被回应';
  if (type === model.NotificationType.SYSTEM) return '系统通知';
  return '主题有新回复';
}

function identitySummary(identityCount: number | undefined, remain: string | undefined): string {
  if (identityCount === undefined || remain === undefined) {
    return '';
  }

  try {
    return `（${identityCount}/${BigInt(identityCount) + BigInt(remain || '0')}）`;
  } catch {
    return '';
  }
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
