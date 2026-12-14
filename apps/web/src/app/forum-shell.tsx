import { useEffect, useState, type ReactNode } from 'react';
import {
  Bell,
  ChevronLeft,
  Home,
  KeyRound,
  Menu,
  PenLine,
  Settings,
  UserRound,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

import { useUnreadNotificationCount } from '../forum-data';
import { SearchPopover } from '../features/forum/search-popover';
import { IdentityManagement } from '../features/settings/identity-management';
import { CheckInButton } from '../features/settings/daily-check-in';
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
  const { isOpen, mobileOpen, toggle } = useRailState();

  return (
    <div className="min-h-dvh bg-canvas pt-(--header-height) [--header-height:calc(56px_+_env(safe-area-inset-top))]">
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-surface px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60]"
      >
        跳到主要内容
      </a>

      <ForumHeader isOpen={isOpen} mobileOpen={mobileOpen} onToggle={toggle} />
      {mobileOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="关闭侧栏"
          onClick={toggle}
          className="fixed inset-x-0 bottom-0 top-(--header-height) z-[43] touch-none bg-black/25 lg:hidden"
        />
      )}
      {isOpen && <Sidebar />}

      <div
        inert={mobileOpen}
        className={cn(
          mobileOpen && 'isolate',
          'pb-[var(--composer-height,0px)]',
          isOpen && 'lg:pl-58',
        )}
      >
        <main
          id="main-content"
          className="mx-auto w-full max-w-[780px] px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-3 lg:px-6 lg:py-5"
        >
          <RefreshNotice />
          <h1 className="sr-only">亦可赛艇论坛</h1>
          <ForumRoutes onLogout={onLogout} />
        </main>
        <ComposeFab />
      </div>
    </div>
  );
}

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

  const { key } = useLocation();
  useEffect(() => {
    if (!isDesktop) setIsOpen(false);
  }, [key, isDesktop]);

  const mobileOpen = !isDesktop && isOpen;
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || document.querySelector('[aria-modal="true"]')) return;
      setIsOpen(false);
      document.getElementById('sidebar-toggle')?.focus();
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  return { isOpen, mobileOpen, toggle: () => setIsOpen((open) => !open) };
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

  if (pathname === '/boards') return { title: '板块', back: false };
  if (pathname === '/notifications') return { title: '通知', back: false };
  if (pathname === '/tools/rsa') return { title: 'RSA 工具', back: false };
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

function ForumHeader({
  isOpen,
  mobileOpen,
  onToggle,
}: {
  readonly isOpen: boolean;
  readonly mobileOpen: boolean;
  readonly onToggle: () => void;
}) {
  const { title, back } = usePageMeta();
  const navigate = useNavigate();
  const location = useLocation();
  const client = useForumClient();

  return (
    <header className="fixed inset-x-0 top-0 z-[46] flex h-(--header-height) items-center justify-between border-b border-line bg-canvas px-3 pt-[env(safe-area-inset-top)] lg:px-5">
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
        <SearchPopover
          key={location.key}
          client={client}
          onOpen={mobileOpen ? onToggle : undefined}
        />
        <button
          id="sidebar-toggle"
          type="button"
          aria-label="切换侧栏"
          title="切换侧栏"
          aria-controls={isOpen ? 'forum-sidebar' : undefined}
          aria-expanded={isOpen}
          onClick={onToggle}
          className="inline-flex size-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Menu size={23} strokeWidth={2.5} aria-hidden="true" />
        </button>
      </nav>
    </header>
  );
}

function Sidebar() {
  const client = useForumClient();
  const { data: unreadCount } = useUnreadNotificationCount(client);

  return (
    <aside
      id="forum-sidebar"
      className="fixed bottom-0 left-0 top-(--header-height) z-[44] flex w-58 flex-col overflow-y-auto overscroll-contain border-r border-line bg-canvas pt-4 shadow-xl lg:bottom-[var(--composer-height,0px)] lg:z-40 lg:shadow-none"
    >
      <nav aria-label="主导航" className="space-y-0.5 px-2.5">
        <RailLink to="/" icon={<Home size={19} aria-hidden="true" />}>
          时间线
        </RailLink>
        <RailLink to="/tools/rsa" icon={<KeyRound size={19} aria-hidden="true" />}>
          RSA 工具
        </RailLink>
        <RailLink to="/me" icon={<UserRound size={19} aria-hidden="true" />}>
          我的
        </RailLink>
        <RailLink to="/me/settings" icon={<Settings size={19} aria-hidden="true" />}>
          偏好设置
        </RailLink>
        <RailLink
          to="/notifications"
          icon={<Bell size={19} aria-hidden="true" />}
          badge={unreadCount}
        >
          通知
        </RailLink>
      </nav>

      <section aria-label="身份管理" className="mx-2.5 my-3 border-t border-line pt-3">
        <IdentityManagement client={client} compact />
      </section>
      <div className="mx-2.5 flex shrink-0 items-center justify-between border-t border-line pt-3 pr-1 pl-2.5">
        <h3 className="m-0 text-sm font-semibold text-ink">显示模式</h3>
        <ThemeSwitcher />
      </div>

      <div className="sticky bottom-0 mt-auto flex shrink-0 justify-center bg-canvas px-3 pt-3 pb-[calc(0.75rem_+_env(safe-area-inset-bottom))]">
        <CheckInButton placement="sidebar" />
      </div>
    </aside>
  );
}

function RailLink({
  to,
  icon,
  badge,
  children,
}: {
  readonly to: string;
  readonly icon: ReactNode;
  readonly badge?: string;
  readonly children: string;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/' || to === '/me'}
      className="flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13.5px] font-medium text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[current=page]:bg-surface-muted aria-[current=page]:text-ink"
    >
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {badge && badge !== '0' && (
        <span className="min-w-4 rounded-full bg-brand px-1 text-center text-[10px] font-semibold leading-4 text-white dark:text-canvas">
          {Number(badge) > 99 ? '99+' : badge}
        </span>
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
  const location = useLocation();
  const { pathname } = location;
  const hidden =
    pathname === '/new' ||
    pathname.startsWith('/thread/') ||
    pathname.startsWith('/me') ||
    pathname === '/tools/rsa' ||
    pathname === '/notifications';

  if (hidden) return null;

  const categoryMatch = pathname.match(/^\/category\/([^/]+)$/);
  const composeHref = categoryMatch
    ? `/new?category=${encodeURIComponent(decodePathSegment(categoryMatch[1]))}`
    : '/new';

  return (
    <Link
      to={composeHref}
      state={{ background: location }}
      aria-label="发帖"
      title="发帖"
      className="fixed right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_28px_-10px_rgba(56,103,214,0.75)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-canvas lg:hidden"
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 16px)' }}
    >
      <PenLine size={22} aria-hidden="true" />
    </Link>
  );
}
