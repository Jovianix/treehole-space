import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Bookmark,
  ChevronRight,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  MessageSquare,
  PenLine,
  Settings,
  UserRound,
} from 'lucide-react';

import {
  flattenPostPages,
  flattenThreadPages,
  usePersonalThreadFeed,
  useProfile,
  useUserPosts,
  type PersonalThreadFeedMode,
} from './forum-data';
import type { TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';
import { PostList, ThreadList } from './features/forum/forum-components';
import { RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { formatDateOnly } from './shared/date';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';
import { readingPreferences } from './features/forum/reading';
import { IdentityManagement } from './features/settings/identity-management';

export { NotificationsPage } from './features/notifications/notifications-page';

const profileTabs = [
  { to: '/me', label: '总结', icon: UserRound },
  { to: '/me/threads', label: '我的发帖', icon: PenLine },
  { to: '/me/posts', label: '我的回复', icon: MessageSquare },
  { to: '/me/favorites', label: '收藏', icon: Bookmark },
  { to: '/me/settings', label: '偏好设置', icon: Settings },
];

export function ProfileLayout({ client }: { readonly client: TreeHoleClient }) {
  const { data } = useProfile(client);
  return (
    <section>
      <header className="flex items-center gap-3 pb-3 sm:pb-4">
        <h2 className="shrink-0 text-[22px] font-semibold tracking-tight text-ink">我的</h2>
        {data?.account && <AccountLabel account={data.account} />}
      </header>
      <nav
        aria-label="个人中心导航"
        className="flex justify-between border-y border-line sm:grid sm:grid-cols-5"
      >
        {profileTabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className="-mb-px inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap border-b-2 border-transparent px-1 text-[13px] font-medium text-ink-muted hover:text-brand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand aria-[current=page]:border-brand aria-[current=page]:text-brand min-[375px]:text-sm sm:text-[15px]"
          >
            <Icon size={17} aria-hidden="true" className="hidden sm:block" />
            {label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </section>
  );
}

function AccountLabel({ account }: { readonly account: string }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <button
      type="button"
      aria-label={visible ? '隐藏账号' : '显示账号'}
      className="inline-flex min-w-0 items-center gap-1.5 rounded py-1 text-ink-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
      onClick={() => setVisible(!visible)}
    >
      <span className="truncate font-mono text-xs">
        {visible ? account : `${account.length > 4 ? account.slice(0, 2) : ''}****`}
      </span>
      <Icon size={14} aria-hidden="true" className="shrink-0" />
    </button>
  );
}

export function ProfilePage({
  client,
  onLogout,
}: {
  readonly client: TreeHoleClient;
  readonly onLogout: () => void;
}) {
  const profile = useProfile(client);
  const user = profile.data;
  const stats = user
    ? [
        ['小鱼干', user.fishCount.toFixed(1)],
        ['发帖', user.profileStats?.threadCount ?? '—'],
        ['获赞', user.profileStats?.likedCount ?? '—'],
        ['获感谢', user.profileStats?.appreciationCount ?? '—'],
      ]
    : [];

  return (
    <div className="divide-y divide-line">
      {profile.isError && <RequestError error={profile.error} />}
      {user && (
        <section className="space-y-4 py-5">
          <h3 className="text-[15px] font-semibold text-ink">统计信息</h3>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-wrap items-baseline gap-x-2">
                <dt className="text-sm text-ink-muted">{label}</dt>
                <dd className="order-first text-xl font-semibold tabular-nums text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="flex justify-between gap-2 text-[13px] text-ink-muted sm:justify-start sm:gap-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <dt>注册时间</dt>
              <dd className="tabular-nums text-ink">{formatDateOnly(user.createdAt)}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <dt>账号状态</dt>
              <dd className="text-ink">{userStatusLabel(user.status)}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2">
              <dt>角色</dt>
              <dd className="text-ink">{userRoleLabel(user.role)}</dd>
            </div>
          </dl>
        </section>
      )}
      <Link
        to="/tools/rsa"
        className="flex items-center gap-2 py-4 text-sm font-medium text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
      >
        <KeyRound size={17} aria-hidden="true" />
        RSA 工具
        <ChevronRight size={16} aria-hidden="true" className="ml-auto text-ink-subtle" />
      </Link>
      {!profile.isError && (
        <section aria-label="身份管理" className="py-4">
          <IdentityManagement client={client} />
        </section>
      )}
      <div className="pt-5">
        <Button type="button" variant="danger" onClick={onLogout}>
          <LogOut size={16} aria-hidden="true" />
          退出登录
        </Button>
      </div>
    </div>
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
  const favorites = mode === 'favorites';

  return (
    <section aria-label={favorites ? '收藏' : '我的发帖'} className="lg:pt-4">
      {query.isError && <RequestError error={query.error} />}
      {query.isSuccess && threads.length === 0 && (
        <p className="py-6 text-center text-sm text-ink-subtle">
          {favorites ? '暂无收藏。' : '暂无发帖。'}
        </p>
      )}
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
    <section aria-label="我的回复">
      {query.isError && <RequestError error={query.error} />}
      {query.isSuccess && posts.length === 0 && (
        <p className="py-6 text-center text-sm text-ink-subtle">暂无回复。</p>
      )}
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
