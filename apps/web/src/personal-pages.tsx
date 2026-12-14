import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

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
import { EmptyState, LoadingState, RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { formatDateOnly } from './shared/date';
import { InfiniteScrollTrigger } from './shared/ui/infinite-scroll';
import { ThemeSwitcher } from './shared/ui/theme-switcher';
import { readingPreferences } from './features/forum/reading';
import { CheckInPanel } from './features/settings/check-in-panel';
import { IdentityManagement } from './features/settings/identity-management';

export { NotificationsPage } from './features/notifications/notifications-page';

export function ProfilePage({
  client,
  onLogout,
}: {
  readonly client: TreeHoleClient;
  readonly onLogout: () => void;
}) {
  const profile = useProfile(client);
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

      <IdentityManagement client={client} />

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
