import type { ReactNode } from 'react';
import {
  Bell,
  BookOpen,
  Folder,
  Hash,
  Home,
  LogOut,
  Search,
  TrendingUp,
  UserRound,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import {
  useBrowsableTags,
  useCategories,
  useProfile,
  useSiteConfig,
  useUnreadNotificationCount,
} from '../forum-data';
import { describeRequestError } from '../errors';
import { cn } from '../shared/lib/cn';
import { useForumClient } from './forum-client-context';
import { ForumRoutes } from './forum-routes';

interface ForumShellProps {
  readonly onLogout: () => void;
}

export function ForumShell({ onLogout }: ForumShellProps) {
  const client = useForumClient();
  const siteConfig = useSiteConfig(client);
  const profile = useProfile(client);
  const unreadNotifications = useUnreadNotificationCount(client);

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-surface/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-brand text-white shadow-sm">
                <BookOpen size={21} aria-hidden="true" />
              </div>
              <div>
                <h1 className="m-0 text-lg font-semibold tracking-tight text-ink">Treehole</h1>
                <p className="m-0 text-xs text-ink-muted">
                  {profile.isPending
                    ? '正在读取用户资料…'
                    : profile.data
                      ? `已登录：${profile.data.account}`
                      : '用户资料读取失败'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-ink-muted">
              <UserRound size={15} aria-hidden="true" />
              <span>{profile.data?.identityCount ?? 0} 个身份</span>
            </div>
          </div>

          {siteConfig.isPending ? (
            <p role="status" className="m-0 text-xs text-ink-muted">
              正在读取站点配置…
            </p>
          ) : null}
          {siteConfig.isError ? (
            <p role="alert" className="m-0 text-xs text-danger">
              {describeRequestError(siteConfig.error)}
            </p>
          ) : null}

          <nav aria-label="主导航" className="flex flex-wrap gap-1">
            <NavItem to="/" icon={<Home size={16} aria-hidden="true" />}>
              时间线
            </NavItem>
            <NavItem to="/trend" icon={<TrendingUp size={16} aria-hidden="true" />}>
              热门
            </NavItem>
            <NavItem to="/search" icon={<Search size={16} aria-hidden="true" />}>
              搜索
            </NavItem>
            <NavItem to="/notifications" icon={<Bell size={16} aria-hidden="true" />}>
              通知
              {unreadNotifications.data && unreadNotifications.data !== '0'
                ? ` (${unreadNotifications.data})`
                : ''}
            </NavItem>
            <NavItem to="/me" icon={<UserRound size={16} aria-hidden="true" />}>
              我的
            </NavItem>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm text-ink-muted transition-colors hover:bg-red-50 hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <LogOut size={16} aria-hidden="true" />
              退出
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8">
        <DirectoryNav />
        <main id="main-content" className="min-w-0 py-6">
          <ForumRoutes />
        </main>
      </div>
    </div>
  );
}

function NavItem({
  to,
  icon,
  children,
}: {
  readonly to: string;
  readonly icon: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          isActive
            ? 'bg-brand-soft text-brand-strong'
            : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
        )
      }
    >
      {icon}
      <span>{children}</span>
    </NavLink>
  );
}

function DirectoryNav() {
  const client = useForumClient();
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);

  return (
    <aside
      aria-label="论坛目录"
      className="border-b border-line py-5 lg:border-b-0 lg:border-r lg:py-6 lg:pr-6"
    >
      <h2 className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">目录</h2>
      <section className="mt-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Folder size={16} aria-hidden="true" />
          版块
        </h3>
        {categories.isPending ? (
          <p role="status" className="text-xs text-ink-muted">
            读取版块中…
          </p>
        ) : null}
        {categories.isError ? (
          <p role="alert" className="text-xs text-danger">
            {describeRequestError(categories.error)}
          </p>
        ) : null}
        {categories.data ? (
          <ul className="mt-3 space-y-1 pl-0 text-sm">
            {categories.data.map((category) => (
              <li key={category.id} className="list-none">
                <Link
                  className="block rounded-lg px-2.5 py-2 text-ink-muted transition-colors hover:bg-brand-soft hover:text-brand-strong"
                  to={`/category/${category.id}`}
                >
                  {category.name || category.id}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Hash size={16} aria-hidden="true" />
          标签
        </h3>
        {tags.isPending ? (
          <p role="status" className="text-xs text-ink-muted">
            读取标签中…
          </p>
        ) : null}
        {tags.isError ? (
          <p role="alert" className="text-xs text-danger">
            {describeRequestError(tags.error)}
          </p>
        ) : null}
        {tags.data ? (
          <ul className="mt-3 space-y-1 pl-0 text-sm">
            {tags.data.map((tag) => (
              <li key={tag.id} className="list-none">
                <Link
                  className="block rounded-lg px-2.5 py-2 text-ink-muted transition-colors hover:bg-brand-soft hover:text-brand-strong"
                  to={`/tag/${tag.id}`}
                >
                  {tag.name || tag.id}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </aside>
  );
}
