import { useEffect, useState, type ReactNode } from 'react';
import {
  Bell,
  CalendarCheck,
  ChevronLeft,
  Home,
  KeyRound,
  LayoutGrid,
  PanelLeft,
  PanelLeftClose,
  PenLine,
  Search,
  Settings,
  UserRound,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { useProfileWritePending, useUnreadNotificationCount } from '../forum-data';
import { describeRequestError } from '../errors';
import { useCheckIn } from '../features/settings/settings-data';
import { cn } from '../shared/lib/cn';
import { ThemeSwitcher } from '../shared/ui/theme-switcher';
import { useToast } from '../shared/ui/toast';
import { useForumClient } from './forum-client-context';
import { ForumRoutes } from './forum-routes';
import { RefreshNotice } from '../shared/ui/refresh-notice';
import { getInitialSidebarOpen, persistSidebarOpen, SIDEBAR_DESKTOP_QUERY } from './sidebar-state';

interface ForumShellProps {
  readonly onLogout: () => void;
}

export function ForumShell({ onLogout }: ForumShellProps) {
  const { isOpen, toggle } = useRailState();

  return (
    <div className="min-h-dvh bg-canvas pt-(--header-height) [--header-height:calc(56px_+_env(safe-area-inset-top))]">
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-surface px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]"
      >
        跳到主要内容
      </a>

      <ForumHeader />
      <DesktopRail isOpen={isOpen} onToggle={toggle} />

      <div
        className={cn('lg:transition-[padding] lg:duration-200', isOpen ? 'lg:pl-58' : 'lg:pl-18')}
      >
        <main
          id="main-content"
          className="mx-auto w-full max-w-[780px] px-4 pb-[calc(84px_+_env(safe-area-inset-bottom))] pt-3 lg:px-6 lg:pb-20 lg:pt-5"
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
  return { title: '亦可赛艇', back: false };
}

function ForumHeader() {
  const { title, back } = usePageMeta();
  const navigate = useNavigate();
  const unread = useUnreadNotificationCount(useForumClient());
  const unreadCount = unread.data && unread.data !== '0' ? unread.data : undefined;

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-(--header-height) items-center justify-between border-b border-line bg-canvas px-3 pt-[env(safe-area-inset-top)] lg:px-5">
      {back ? (
        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            aria-label="返回"
            onClick={() => {
              if (window.history.length > 1) navigate(-1);
              else navigate('/');
            }}
            className="inline-flex size-9 items-center justify-center rounded-lg text-ink-muted transition-colors active:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <span className="font-semibold tracking-tight">{title}</span>
        </div>
      ) : null}
      <Link
        to="/"
        aria-label="亦可赛艇首页"
        className={cn(
          'flex items-center gap-2.5 rounded-lg font-semibold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:text-[17px]',
          back && 'hidden lg:flex',
        )}
      >
        <img src="/icons/treehole-96.png" alt="" className="size-8" />
        <span className="hidden lg:inline">亦可赛艇</span>
        <span className="lg:hidden">{title}</span>
      </Link>
      <nav aria-label="顶部导航" className="flex items-center gap-1 lg:gap-2">
        <HeaderLink to="/search" label="搜索">
          <Search size={21} aria-hidden="true" />
        </HeaderLink>
        <HeaderLink to="/notifications" label="通知">
          <Bell size={21} aria-hidden="true" />
          {unreadCount ? (
            <span className="absolute right-0 top-0 min-w-4 rounded-full bg-brand px-1 text-center text-[10px] font-semibold leading-4 text-white ring-2 ring-canvas dark:text-canvas">
              {Number(unreadCount) > 99 ? '99+' : unreadCount}
            </span>
          ) : null}
        </HeaderLink>
        <HeaderLink to="/me" label="我的">
          <UserRound size={21} aria-hidden="true" />
        </HeaderLink>
      </nav>
    </header>
  );
}

function HeaderLink({
  to,
  label,
  children,
}: {
  readonly to: string;
  readonly label: string;
  readonly children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      title={label}
      className="relative inline-flex size-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:text-brand"
    >
      {children}
    </NavLink>
  );
}

function DesktopRail({
  isOpen,
  onToggle,
}: {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}) {
  const checkIn = useCheckIn(useForumClient());
  const pending = useProfileWritePending();
  const toast = useToast();
  const checkInLabel = checkIn.isPending ? '签到中…' : '签到';

  return (
    <aside
      className={cn(
        'fixed bottom-0 left-0 top-(--header-height) z-40 hidden flex-col border-r border-line bg-canvas pt-4 lg:flex',
        isOpen ? 'w-58' : 'w-18',
      )}
    >
      <nav aria-label="主导航" className={cn('space-y-0.5', isOpen ? 'px-2.5' : 'px-2')}>
        <RailLink to="/" icon={<Home size={19} aria-hidden="true" />} collapsed={!isOpen}>
          时间线
        </RailLink>
        <RailLink
          to="/me/settings"
          icon={<Settings size={19} aria-hidden="true" />}
          collapsed={!isOpen}
        >
          偏好设置
        </RailLink>
        <button
          type="button"
          title={isOpen ? undefined : checkInLabel}
          disabled={pending}
          className={railItemClass(!isOpen)}
          onClick={() =>
            checkIn.mutate(undefined, {
              onSuccess: ({ response }) =>
                toast(`签到成功，本次获得 ${response.fishCount} 个小鱼干。`),
              onError: (error) => toast(describeRequestError(error)),
            })
          }
        >
          <CalendarCheck size={19} aria-hidden="true" />
          <span className={isOpen ? 'text-[13.5px] font-medium' : 'sr-only'}>{checkInLabel}</span>
        </button>
        <RailLink
          to="/tools/rsa"
          icon={<KeyRound size={19} aria-hidden="true" />}
          collapsed={!isOpen}
        >
          RSA 工具
        </RailLink>
      </nav>

      <div
        className={cn(
          'mt-auto flex shrink-0 items-center gap-1.5 border-t border-line py-2.5',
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

function railItemClass(collapsed: boolean) {
  return cn(
    'flex h-9 w-full items-center rounded-lg text-[13.5px] font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 aria-[current=page]:bg-surface-muted aria-[current=page]:text-ink',
    collapsed ? 'justify-center' : 'gap-2.5 px-2.5',
  );
}

function RailLink({
  to,
  icon,
  collapsed,
  children,
}: {
  readonly to: string;
  readonly icon: ReactNode;
  readonly collapsed: boolean;
  readonly children: string;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      title={collapsed ? children : undefined}
      className={railItemClass(collapsed)}
    >
      <span className="shrink-0">{icon}</span>
      <span className={cn('min-w-0 flex-1', collapsed ? 'sr-only' : 'truncate')}>{children}</span>
    </NavLink>
  );
}

function MobileTabBar() {
  return (
    <nav
      aria-label="底部导航"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-surface/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <ul className="m-0 grid grid-cols-2 p-0">
        <li className="list-none">
          <TabLink to="/" label="首页" end icon={<Home size={21} aria-hidden="true" />} />
        </li>
        <li className="list-none">
          <TabLink to="/boards" label="板块" icon={<LayoutGrid size={21} aria-hidden="true" />} />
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
}: {
  readonly to: string;
  readonly label: string;
  readonly icon: ReactNode;
  readonly end?: boolean;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className="flex h-14 flex-col items-center justify-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
    >
      {({ isActive }) => (
        <>
          <span className={isActive ? 'text-brand' : 'text-ink-muted'}>{icon}</span>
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
