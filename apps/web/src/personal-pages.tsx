import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  flattenNotificationPages,
  flattenPostPages,
  flattenThreadPages,
  useIdentityQuota,
  useNotifications,
  usePersonalThreadFeed,
  useProfile,
  usePunishments,
  useUnreadNotificationCount,
  useUserPosts,
  useUserStats,
  type PersonalThreadFeedMode,
} from './forum-data';
import { useCreateIdentity, useDisableIdentity, useSetActiveIdentity } from './forum-mutations';
import type { IdentityView, NotificationView, TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';
import { PostList, ThreadList } from './features/forum/forum-components';
import { EmptyState, LoadMoreButton, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';

export function ProfilePage({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const punishments = usePunishments(client);
  const detailedStats = useUserStats(client);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">我的</h2>
      <nav aria-label="个人中心导航" className="flex flex-wrap gap-2">
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/threads"
        >
          我的发帖
        </Link>
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/posts"
        >
          我的回复
        </Link>
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/favorites"
        >
          我的收藏
        </Link>
        <Link
          className="rounded-lg bg-brand-soft px-3 py-2 text-sm font-medium text-brand-strong"
          to="/me/identities"
        >
          身份
        </Link>
      </nav>

      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">账户</h3>
      {profile.isPending ? <LoadingState label="加载资料中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data ? (
        <dl className="grid gap-3 rounded-xl border border-line bg-surface p-4 text-sm sm:grid-cols-2">
          <dt>账号</dt>
          <dd>{profile.data.account}</dd>
          <dt>注册时间</dt>
          <dd>{profile.data.createdAt || '未知'}</dd>
          <dt>身份数量</dt>
          <dd>{profile.data.identityCount}</dd>
          <dt>小鱼干</dt>
          <dd>{profile.data.fishCount}</dd>
          <dt>账号状态</dt>
          <dd>{userStatusLabel(profile.data.status)}</dd>
          <dt>角色</dt>
          <dd>{userRoleLabel(profile.data.role)}</dd>
        </dl>
      ) : null}

      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">统计</h3>
      {profile.data?.profileStats ? (
        <dl className="grid gap-3 rounded-xl border border-line bg-surface p-4 text-sm sm:grid-cols-3">
          <dt>发帖</dt>
          <dd>{profile.data.profileStats.threadCount}</dd>
          <dt>获赞</dt>
          <dd>{profile.data.profileStats.likedCount}</dd>
          <dt>获感谢</dt>
          <dd>{profile.data.profileStats.appreciationCount}</dd>
        </dl>
      ) : profile.data ? (
        <EmptyState label="当前资料没有提供基础统计。" />
      ) : null}
      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">详细统计接口</h3>
      {detailedStats.isPending ? <LoadingState label="测试详细统计接口中…" /> : null}
      {detailedStats.isError ? (
        <>
          <RequestError error={detailedStats.error} />
          <p className="text-sm text-ink-muted">
            如果返回 gRPC 12，表示当前服务器没有实现这个可选接口。
          </p>
        </>
      ) : null}
      {detailedStats.data ? (
        <dl className="grid gap-3 rounded-xl border border-line bg-surface p-4 text-sm sm:grid-cols-3">
          <dt>主题数</dt>
          <dd>{detailedStats.data.threadCount}</dd>
          <dt>回复数</dt>
          <dd>{detailedStats.data.postCount}</dd>
          <dt>收到的赞</dt>
          <dd>{detailedStats.data.gotLikeCount}</dd>
          <dt>收到的踩</dt>
          <dd>{detailedStats.data.gotHateCount}</dd>
          <dt>发出的赞</dt>
          <dd>{detailedStats.data.sentLikeCount}</dd>
          <dt>发出的踩</dt>
          <dd>{detailedStats.data.sentHateCount}</dd>
        </dl>
      ) : null}

      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">处罚记录</h3>
      {punishments.isPending ? <LoadingState label="加载处罚记录中…" /> : null}
      {punishments.isError ? <RequestError error={punishments.error} /> : null}
      {punishments.data?.length === 0 ? <EmptyState label="没有处罚记录。" /> : null}
      {punishments.data ? (
        <ul className="m-0 space-y-3 p-0">
          {punishments.data.map((punishment, index) => (
            <li
              key={punishment.id || `punishment-${index}`}
              className="list-none rounded-xl border border-line bg-surface p-4 text-sm"
            >
              <p className="font-medium text-ink">
                {punishment.reason || `处罚类型 ${punishment.type}`}
              </p>
              <p className="mt-2 text-ink-muted">
                天数 {punishment.days} · {punishment.banUser ? '账号处罚' : '身份或内容处罚'}
              </p>
              {punishment.endAt ? (
                <p className="mt-1 text-ink-muted">结束时间：{punishment.endAt}</p>
              ) : null}
              {punishment.fromThreadId !== '0' ? (
                <p className="mt-2">
                  <Link to={`/thread/${punishment.fromThreadId}`}>查看相关主题</Link>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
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
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={threads.length > 0}
        label="加载更多主题"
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
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={posts.length > 0}
        label="加载更多回复"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

export function IdentitiesPage({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const quota = useIdentityQuota(client);
  const createIdentity = useCreateIdentity(client);
  const canCreate =
    quota.data !== undefined && quota.data.remain !== '0' && quota.data.monthlyRemain !== '0';

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">身份</h2>
      <p className="text-sm">
        <Link className="font-medium" to="/me">
          ← 返回我的
        </Link>
      </p>
      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">额度</h3>
      {quota.isPending ? <LoadingState label="加载额度中…" /> : null}
      {quota.isError ? <RequestError error={quota.error} /> : null}
      {quota.data ? (
        <dl className="grid gap-3 rounded-xl border border-line bg-surface p-4 text-sm sm:grid-cols-2">
          <dt>当前可创建</dt>
          <dd>{quota.data.remain}</dd>
          <dt>本月剩余额度</dt>
          <dd>{quota.data.monthlyRemain}</dd>
        </dl>
      ) : null}
      <Button
        variant="primary"
        type="button"
        disabled={!canCreate || createIdentity.isPending}
        onClick={() => {
          if (quota.data) createIdentity.mutate(quota.data);
        }}
      >
        {createIdentity.isPending ? '创建中…' : '创建身份'}
      </Button>
      {createIdentity.isError ? <RequestError error={createIdentity.error} /> : null}

      <h3 className="border-b border-line pb-2 text-lg font-semibold text-ink">身份列表</h3>
      {profile.isPending ? <LoadingState label="加载身份中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data?.identities.length === 0 ? <EmptyState label="暂无身份。" /> : null}
      {profile.data ? <IdentityItems client={client} identities={profile.data.identities} /> : null}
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
  return (
    <ul className="m-0 space-y-3 p-0">
      {identities.map((identity, index) => (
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
    <li className="rounded-xl border border-line bg-surface p-4 text-sm shadow-sm">
      <p className="font-medium text-ink">
        {identity.code || `身份 ${identity.id}`}
        {identity.isActive ? '（当前身份）' : ''}
      </p>
      <p className="mt-1 text-ink-muted">
        {identityStatusLabel(identity.status)} · {identityTypeLabel(identity.type)}
        {identity.isSpecial ? ' · 特殊身份' : ''}
      </p>
      {identity.createdAt ? (
        <p className="mt-1 text-xs text-ink-muted">创建时间：{identity.createdAt}</p>
      ) : null}
      {identity.remark ? (
        <p className="mt-1 text-xs text-ink-muted">备注：{identity.remark}</p>
      ) : null}
      {canSwitch ? (
        <Button
          size="sm"
          type="button"
          disabled={setActive.isPending || disable.isPending}
          onClick={() => setActive.mutate(identity)}
        >
          {setActive.isPending ? '切换中…' : '切换为当前身份'}
        </Button>
      ) : null}{' '}
      {canDisable ? (
        <Button
          size="sm"
          variant="danger"
          type="button"
          disabled={setActive.isPending || disable.isPending}
          onClick={() => {
            if (window.confirm('禁用后无法恢复，确认禁用这个身份吗？')) {
              disable.mutate(identity);
            }
          }}
        >
          {disable.isPending ? '禁用中…' : '禁用身份'}
        </Button>
      ) : null}
      {setActive.isError ? <RequestError error={setActive.error} /> : null}
      {disable.isError ? <RequestError error={disable.error} /> : null}
    </li>
  );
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

function identityTypeLabel(type: model.IdentityType): string {
  return type === model.IdentityType.IDENTITYTYPEADMIN ? '管理员身份' : '普通身份';
}

function notificationTypeLabel(type: model.NotificationType): string {
  if (type === model.NotificationType.POSTREPLIED) return '回复被回应';
  if (type === model.NotificationType.SYSTEM) return '系统通知';
  return '主题有新回复';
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
