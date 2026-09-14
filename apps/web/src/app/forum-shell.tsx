import { useEffect, useState, type ReactNode } from 'react';
import {
  Bell,
  ChevronRight,
  Hash,
  Home,
  PanelLeft,
  PanelLeftClose,
  Search,
  TrendingUp,
  UserRound,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import {
  useBrowsableTags,
  useCategories,
  useSiteConfig,
  useUnreadNotificationCount,
} from '../forum-data';
import { describeRequestError } from '../errors';
import { categoryMarkerClass } from '../shared/category-colors';
import { cn } from '../shared/lib/cn';
import { useForumClient } from './forum-client-context';
import { ForumRoutes } from './forum-routes';
import { RefreshNotice } from '../shared/ui/refresh-notice';
import { getInitialSidebarOpen, persistSidebarOpen, SIDEBAR_DESKTOP_QUERY } from './sidebar-state';

interface ForumShellProps {
  readonly onLogout: () => void;
}

export function ForumShell({ onLogout }: ForumShellProps) {
  const client = useForumClient();
  const siteConfig = useSiteConfig(client);
  const { isDesktop, isOpen, toggle, close } = useSidebarState();

  useEffect(() => {
    if (isDesktop || !isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isDesktop, isOpen]);

  return (
    <div className="min-h-screen pt-16">
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-line/80 bg-surface shadow-[0_2px_10px_rgba(15,23,42,0.08)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3 no-underline hover:no-underline">
            <img
              src="/icons/treehole-96.png"
              alt=""
              aria-hidden="true"
              className="size-10 shrink-0 object-contain"
            />
            <h1 className="truncate text-xl font-semibold tracking-tight text-ink">亦可赛艇</h1>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/me"
              aria-label="我的主页"
              title="我的主页"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted hover:bg-surface-muted hover:text-brand"
            >
              <UserRound size={19} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={toggle}
              aria-label="展开或关闭侧栏"
              aria-controls="forum-sidebar"
              aria-expanded={isOpen}
              title={isOpen ? '关闭侧栏' : '展开侧栏'}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted hover:bg-surface-muted hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {isOpen ? (
                <PanelLeftClose size={19} aria-hidden="true" />
              ) : (
                <PanelLeft size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {!isDesktop && isOpen ? (
        <>
          <button
            type="button"
            aria-label="关闭侧栏遮罩"
            className="fixed inset-0 z-40 bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand"
            onClick={close}
          />
          <ForumSidebar mode="mobile" onNavigate={close} />
        </>
      ) : null}

      <div
        className={cn(
          'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
          isDesktop && isOpen && 'grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]',
        )}
      >
        {isDesktop && isOpen ? <ForumSidebar mode="desktop" /> : null}
        <main id="main-content" className="min-w-0 py-6">
          {siteConfig.isPending ? (
            <p role="status" className="mb-4 text-xs text-ink-muted">
              正在读取站点配置…
            </p>
          ) : null}
          {siteConfig.isError ? (
            <p role="alert" className="mb-4 text-xs text-danger">
              {describeRequestError(siteConfig.error)}
            </p>
          ) : null}
          <RefreshNotice />
          <ForumRoutes onLogout={onLogout} />
        </main>
      </div>
    </div>
  );
}

function useSidebarState() {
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

  return {
    isDesktop,
    isOpen,
    toggle: () => setIsOpen((open) => !open),
    close: () => setIsOpen(false),
  };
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

function NavItem({
  to,
  icon,
  children,
  onNavigate,
}: {
  readonly to: string;
  readonly icon: ReactNode;
  readonly children: ReactNode;
  readonly onNavigate?: () => void;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-[6px] text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
          isActive
            ? 'bg-brand-soft text-brand-strong dark:bg-brand/15'
            : 'text-sidebar-muted hover:bg-surface-muted hover:text-sidebar-ink',
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className="shrink-0">{icon}</span>
          <span className="min-w-0 flex-1 truncate">{children}</span>
          {isActive ? <span className="size-2.5 shrink-0 rounded-full bg-brand" /> : null}
        </>
      )}
    </NavLink>
  );
}

function ForumSidebar({
  mode,
  onNavigate,
}: {
  readonly mode: 'desktop' | 'mobile';
  readonly onNavigate?: () => void;
}) {
  const client = useForumClient();
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);
  const unreadNotifications = useUnreadNotificationCount(client);

  return (
    <aside
      id="forum-sidebar"
      aria-label="论坛目录"
      className={cn(
        mode === 'mobile'
          ? 'fixed bottom-0 left-0 top-16 z-40 w-72 max-w-[calc(100vw-2rem)] border-r border-line bg-transparent'
          : 'border-b border-sidebar-line bg-transparent py-5 lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-6 lg:pr-6',
      )}
    >
      <div
        className={cn(
          mode === 'mobile' && 'h-full overflow-y-auto bg-surface px-4 py-5 shadow-2xl',
        )}
      >
        <nav aria-label="主导航" className="space-y-1">
          <NavItem to="/" onNavigate={onNavigate} icon={<Home size={17} aria-hidden="true" />}>
            话题
          </NavItem>
          <NavItem
            to="/trend"
            onNavigate={onNavigate}
            icon={<TrendingUp size={17} aria-hidden="true" />}
          >
            热门
          </NavItem>
          <NavItem
            to="/notifications"
            onNavigate={onNavigate}
            icon={<Bell size={17} aria-hidden="true" />}
          >
            通知
            {unreadNotifications.data && unreadNotifications.data !== '0'
              ? ` (${unreadNotifications.data})`
              : ''}
          </NavItem>
        </nav>

        <details open className="group mt-5 border-t border-sidebar-line pt-5">
          <SidebarSectionSummary>版块</SidebarSectionSummary>
          {categories.isPending ? (
            <p role="status" className="px-2.5 pt-3 text-xs text-sidebar-muted">
              读取版块中…
            </p>
          ) : null}
          {categories.isError ? (
            <p role="alert" className="px-2.5 pt-3 text-xs text-danger">
              {describeRequestError(categories.error)}
            </p>
          ) : null}
          {categories.data ? (
            <ul className="mt-3 space-y-1 pl-0 text-sm">
              {categories.data.map((category) => (
                <li key={category.id} className="list-none">
                  <NavLink
                    to={`/category/${category.id}`}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-2.5 rounded-xl px-2.5 py-[6px] text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                        isActive
                          ? 'bg-brand-soft text-brand-strong dark:bg-brand/15'
                          : 'text-sidebar-muted hover:bg-surface-muted hover:text-sidebar-ink',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'size-3.5 shrink-0 rounded-[3px]',
                            categoryMarkerClass(category.id),
                          )}
                        />
                        <span className="min-w-0 flex-1 truncate">
                          {category.name || category.id}
                        </span>
                        {isActive ? (
                          <span className="size-2.5 shrink-0 rounded-full bg-brand" />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          ) : null}
        </details>

        <details open className="group mt-5 border-t border-sidebar-line pt-5">
          <SidebarSectionSummary>标签</SidebarSectionSummary>
          {tags.isPending ? (
            <p role="status" className="px-2.5 pt-3 text-xs text-sidebar-muted">
              读取标签中…
            </p>
          ) : null}
          {tags.isError ? (
            <p role="alert" className="px-2.5 pt-3 text-xs text-danger">
              {describeRequestError(tags.error)}
            </p>
          ) : null}
          {tags.data ? (
            <ul className="mt-3 space-y-1 pl-0 text-sm">
              {tags.data.map((tag) => (
                <li key={tag.id} className="list-none">
                  <NavLink
                    to={`/tag/${tag.id}`}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-2.5 rounded-xl px-2.5 py-[6px] text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                        isActive
                          ? 'bg-brand-soft text-brand-strong dark:bg-brand/15'
                          : 'text-sidebar-muted hover:bg-surface-muted hover:text-sidebar-ink',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Hash size={17} aria-hidden="true" />
                        <span className="min-w-0 flex-1 truncate">{tag.name || tag.id}</span>
                        {isActive ? (
                          <span className="size-2.5 shrink-0 rounded-full bg-brand" />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          ) : null}
        </details>

        <div className="mt-5 border-t border-sidebar-line pt-5">
          <NavItem
            to="/search"
            onNavigate={onNavigate}
            icon={<Search size={20} aria-hidden="true" />}
          >
            搜索聊天
          </NavItem>
        </div>
      </div>
    </aside>
  );
}

function SidebarSectionSummary({ children }: { readonly children: ReactNode }) {
  return (
    <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-xl px-2.5 py-[6px] text-sm font-semibold text-sidebar-muted hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
      <ChevronRight
        size={18}
        aria-hidden="true"
        className="transition-transform group-open:rotate-90"
      />
      {children}
    </summary>
  );
}
