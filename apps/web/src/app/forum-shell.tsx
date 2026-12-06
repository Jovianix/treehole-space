import { useEffect, useState, type ReactNode } from 'react';
import {
  Bell,
  ChevronLeft,
  Hash,
  Home,
  KeyRound,
  LayoutGrid,
  PanelLeft,
  PanelLeftClose,
  PenLine,
  Search,
  TrendingUp,
  UserRound,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { useBrowsableTags, useCategories, useUnreadNotificationCount } from '../forum-data';
import { describeRequestError } from '../errors';
import { categoryMarkerClass } from '../shared/category-colors';
import { cn } from '../shared/lib/cn';
import { ThemeSwitcher } from '../shared/ui/theme-switcher';
import { useForumClient } from './forum-client-context';
import { ForumRoutes } from './forum-routes';
import { RefreshNotice } from '../shared/ui/refresh-notice';
import { getInitialSidebarOpen, persistSidebarOpen, SIDEBAR_DESKTOP_QUERY } from './sidebar-state';

interface ForumShellProps {
  readonly onLogout: () => void;
}

export function ForumShell({ onLogout }: ForumShellProps) {
  const { isOpen, toggle } = useRailState();
  const { title, back } = usePageMeta();

  return (
    <div className="min-h-dvh bg-canvas">
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-surface px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]"
      >
        跳到主要内容
      </a>

      <DesktopRail isOpen={isOpen} onToggle={toggle} />
      <MobileTopBar title={title} back={back} />

      <div
        className={cn('lg:transition-[padding] lg:duration-200', isOpen ? 'lg:pl-58' : 'lg:pl-18')}
      >
        <main
          id="main-content"
          className="mx-auto w-full max-w-[720px] px-4 pb-[calc(84px_+_env(safe-area-inset-bottom))] pt-[calc(52px_+_env(safe-area-inset-top))] lg:px-6 lg:pb-20 lg:pt-8"
        >
          <RefreshNotice />
          <h1 className="sr-only">亦可赛艇论坛</h1>
          <ForumRoutes onLogout={onLogout} />
        </main>
      </div>

      <MobileTabBar />
      <ComposeFab />
    </div>
  );
}

/**
 * The desktop rail collapses to an icon strip; the open/closed choice keeps
 * using the persisted sidebar preference rather than a fresh local state.
 */
function useRailState() {
  const initialIsDesktop = getIsDesktop();
  const [isDesktop, setIsDesktop] = useState(initialIsDesktop);
  const [isOpen, setIsOpen] = useState(() =>
    getInitialSidebarOpen(initialIsDesktop, getSidebarStorage()),
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const mediaQuery = window.matchMedia(SIDEBAR_DESKTOP_QUERY);
    const handleChange = () => {
      const nextIsDesktop = mediaQuery.matches;
      setIsDesktop(nextIsDesktop);
      setIsOpen(nextIsDesktop ? getInitialSidebarOpen(true, getSidebarStorage()) : false);
    };

    handleChange();
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    persistSidebarOpen(isDesktop, isOpen, getSidebarStorage());
  }, [isDesktop, isOpen]);

  return { isOpen: isDesktop && isOpen, toggle: () => setIsOpen((open) => !open) };
}

function getIsDesktop(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return window.matchMedia(SIDEBAR_DESKTOP_QUERY).matches;
}

function getSidebarStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined;

  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

function usePageMeta(): { title: string; back: boolean } {
  const { pathname } = useLocation();

  if (pathname === '/') return { title: '时间线', back: false };
  if (pathname === '/trend') return { title: '热门', back: false };
  if (pathname === '/search') return { title: '搜索', back: false };
  if (pathname === '/boards') return { title: '板块', back: false };
  if (pathname === '/notifications') return { title: '通知', back: false };
  if (pathname === '/me') return { title: '我的', back: false };
  if (pathname === '/new') return { title: '发帖', back: true };
  if (pathname.startsWith('/thread/')) return { title: '主题', back: true };
  if (pathname === '/me/settings') return { title: '个人设置', back: true };
  if (pathname === '/me/threads') return { title: '我的发帖', back: true };
  if (pathname === '/me/posts') return { title: '我的回复', back: true };
  if (pathname === '/me/favorites') return { title: '我的收藏', back: true };
  if (pathname.startsWith('/category/')) return { title: '板块', back: true };
  if (pathname.startsWith('/tag/')) return { title: '标签', back: true };
  return { title: '亦可赛艇', back: false };
}

function DesktopRail({
  isOpen,
  onToggle,
}: {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}) {
  const client = useForumClient();
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);
  const unread = useUnreadNotificationCount(client);
  const unreadCount = unread.data && unread.data !== '0' ? unread.data : undefined;

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-line bg-canvas lg:flex',
        isOpen ? 'w-58' : 'w-18',
      )}
    >
      <div
        className={cn('flex h-14 shrink-0 items-center', isOpen ? 'px-4' : 'justify-center px-2')}
      >
        <Link
          to="/"
          aria-label="亦可赛艇首页"
          className="flex min-w-0 items-center gap-2.5 text-ink hover:text-ink"
        >
          <img
            src="/icons/treehole-96.png"
            alt=""
            aria-hidden="true"
            className="size-7 shrink-0 object-contain"
          />
          {isOpen ? (
            <span className="truncate text-[15px] font-semibold tracking-tight">亦可赛艇</span>
          ) : null}
        </Link>
      </div>

      <nav aria-label="主导航" className={cn('shrink-0 space-y-0.5', isOpen ? 'px-2.5' : 'px-2')}>
        <RailLink to="/" icon={<Home size={19} aria-hidden="true" />} collapsed={!isOpen}>
          时间线
        </RailLink>
        <RailLink
          to="/trend"
          icon={<TrendingUp size={19} aria-hidden="true" />}
          collapsed={!isOpen}
        >
          热门
        </RailLink>
        <RailLink to="/search" icon={<Search size={19} aria-hidden="true" />} collapsed={!isOpen}>
          搜索
        </RailLink>
        <RailLink
          to="/notifications"
          icon={<Bell size={19} aria-hidden="true" />}
          collapsed={!isOpen}
          badge={unreadCount}
        >
          通知
        </RailLink>
        <RailLink to="/me" icon={<UserRound size={19} aria-hidden="true" />} collapsed={!isOpen}>
          我的
        </RailLink>
      </nav>

      <div className={cn('mt-3 shrink-0', isOpen ? 'px-3' : 'px-2')}>
        <Link
          to="/new"
          aria-label="发帖"
          title="发帖"
          className={cn(
            'inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-brand text-[13.5px] font-medium text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-canvas',
            !isOpen && 'px-0',
          )}
        >
          <PenLine size={17} aria-hidden="true" className="shrink-0" />
          {isOpen ? <span>发帖</span> : null}
        </Link>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto px-2.5 pb-2 scrollbar-none">
        {isOpen ? (
          <>
            <RailSection title="板块">
              {categories.isPending ? <RailStatus>读取板块中…</RailStatus> : null}
              {categories.isError ? (
                <RailStatus tone="danger">{describeRequestError(categories.error)}</RailStatus>
              ) : null}
              <ul className="space-y-0.5">
                {categories.data?.map((category) => (
                  <li key={category.id} className="list-none">
                    <RailSubLink to={`/category/${category.id}`}>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'size-2.5 shrink-0 rounded-full',
                          categoryMarkerClass(category.id),
                        )}
                      />
                      <span className="min-w-0 flex-1 truncate">
                        {category.name || category.id}
                      </span>
                    </RailSubLink>
                  </li>
                ))}
              </ul>
            </RailSection>

            <RailSection title="标签">
              {tags.isPending ? <RailStatus>读取标签中…</RailStatus> : null}
              {tags.isError ? (
                <RailStatus tone="danger">{describeRequestError(tags.error)}</RailStatus>
              ) : null}
              <ul className="space-y-0.5">
                {tags.data?.map((tag) => (
                  <li key={tag.id} className="list-none">
                    <RailSubLink to={`/tag/${tag.id}`}>
                      <Hash size={13} aria-hidden="true" className="shrink-0 text-ink-subtle" />
                      <span className="min-w-0 flex-1 truncate">{tag.name || tag.id}</span>
                    </RailSubLink>
                  </li>
                ))}
              </ul>
            </RailSection>
          </>
        ) : null}
      </div>

      <div className={cn('shrink-0 pb-1 pt-2', isOpen ? 'px-2.5' : 'px-2')}>
        <RailLink
          to="/tools/rsa"
          icon={<KeyRound size={19} aria-hidden="true" />}
          collapsed={!isOpen}
        >
          RSA 工具
        </RailLink>
      </div>

      <div
        className={cn(
          'flex shrink-0 items-center gap-1.5 border-t border-line py-2.5',
          isOpen ? 'px-3' : 'justify-center px-2',
        )}
      >
        {isOpen ? (
          <>
            <ThemeSwitcher />
            <button
              type="button"
              onClick={onToggle}
              aria-label="收起侧栏"
              title="收起侧栏"
              className="ml-auto inline-flex size-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <PanelLeftClose size={18} aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onToggle}
            aria-label="展开侧栏"
            title="展开侧栏"
            className="inline-flex size-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <PanelLeft size={18} aria-hidden="true" />
          </button>
        )}
      </div>
    </aside>
  );
}

function RailLink({
  to,
  icon,
  collapsed,
  badge,
  children,
}: {
  readonly to: string;
  readonly icon: ReactNode;
  readonly collapsed: boolean;
  readonly badge?: string;
  readonly children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'relative flex h-9 items-center rounded-lg text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5',
          isActive
            ? 'bg-surface-muted text-ink'
            : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
        )
      }
    >
      <span className={cn('shrink-0', collapsed && 'relative')}>{icon}</span>
      <span className={cn('min-w-0 flex-1', collapsed ? 'sr-only' : 'truncate')}>{children}</span>
      {badge ? (
        collapsed ? (
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 size-1.5 rounded-full bg-brand"
          />
        ) : (
          <span className="shrink-0 rounded-full bg-brand-soft px-1.5 py-0.5 font-mono text-[11px] leading-none tabular-nums text-brand-strong">
            {badge}
          </span>
        )
      ) : null}
    </NavLink>
  );
}

function RailSection({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <section className="mt-5 first:mt-1">
      <h2 className="px-2 pb-1.5 text-[11px] font-semibold tracking-[0.08em] text-ink-subtle">
        {title}
      </h2>
      {children}
    </section>
  );
}

function RailSubLink({ to, children }: { readonly to: string; readonly children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex h-8 items-center gap-2.5 rounded-lg px-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          isActive
            ? 'bg-surface-muted font-medium text-ink'
            : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
        )
      }
    >
      {children}
    </NavLink>
  );
}

function RailStatus({
  tone = 'muted',
  children,
}: {
  readonly tone?: 'muted' | 'danger';
  readonly children: ReactNode;
}) {
  return (
    <p
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn(
        'px-2 pb-1 text-[11.5px] leading-5',
        tone === 'danger' ? 'text-danger' : 'text-ink-subtle',
      )}
    >
      {children}
    </p>
  );
}

function MobileTopBar({ title, back }: { readonly title: string; readonly back: boolean }) {
  const navigate = useNavigate();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl lg:hidden">
      <div className="flex h-[52px] items-center gap-1 px-2">
        {back ? (
          <button
            type="button"
            aria-label="返回"
            onClick={() => {
              if (window.history.length > 1) navigate(-1);
              else navigate('/');
            }}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors active:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        ) : (
          <img
            src="/icons/treehole-48.png"
            alt=""
            aria-hidden="true"
            className="ml-1.5 size-6 shrink-0 object-contain"
          />
        )}
        <span className="min-w-0 flex-1 truncate px-1 text-[16px] font-semibold tracking-tight text-ink">
          {title}
        </span>
        <Link
          to="/search"
          aria-label="搜索"
          title="搜索"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors active:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Search size={20} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}

function MobileTabBar() {
  const client = useForumClient();
  const unread = useUnreadNotificationCount(client);
  const hasUnread = Boolean(unread.data && unread.data !== '0');

  return (
    <nav
      aria-label="底部导航"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-surface/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <ul className="m-0 grid grid-cols-4 p-0">
        <li className="list-none">
          <TabLink to="/" label="首页" end icon={<Home size={21} aria-hidden="true" />} />
        </li>
        <li className="list-none">
          <TabLink to="/boards" label="板块" icon={<LayoutGrid size={21} aria-hidden="true" />} />
        </li>
        <li className="list-none">
          <TabLink
            to="/notifications"
            label="通知"
            icon={<Bell size={21} aria-hidden="true" />}
            dot={hasUnread}
          />
        </li>
        <li className="list-none">
          <TabLink to="/me" label="我的" icon={<UserRound size={21} aria-hidden="true" />} />
        </li>
      </ul>
    </nav>
  );
}

function TabLink({
  to,
  label,
  icon,
  end,
  dot,
}: {
  readonly to: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly end?: boolean;
  readonly dot?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className="flex h-14 flex-col items-center justify-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
    >
      {({ isActive }) => (
        <>
          <span className={cn('relative', isActive ? 'text-brand' : 'text-ink-muted')}>
            {icon}
            {dot ? (
              <span
                aria-hidden="true"
                className="absolute -right-1 top-0 size-1.5 rounded-full bg-brand ring-2 ring-surface"
              />
            ) : null}
          </span>
          <span
            className={cn(
              'text-[10.5px] leading-none tracking-tight',
              isActive ? 'font-semibold text-ink' : 'text-ink-muted',
            )}
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}

function decodePathSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function ComposeFab() {
  const { pathname } = useLocation();
  const hidden =
    pathname === '/new' ||
    pathname.startsWith('/thread/') ||
    pathname.startsWith('/me') ||
    pathname === '/notifications';

  if (hidden) return null;

  const categoryMatch = pathname.match(/^\/category\/([^/]+)$/);
  const composeHref = categoryMatch
    ? `/new?category=${encodeURIComponent(decodePathSegment(categoryMatch[1]))}`
    : '/new';

  return (
    <Link
      to={composeHref}
      aria-label="发帖"
      title="发帖"
      className="fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_-10px_rgba(56,103,214,0.75)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-canvas lg:hidden"
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 72px)' }}
    >
      <PenLine size={22} aria-hidden="true" />
    </Link>
  );
}
