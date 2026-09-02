import { Link, NavLink } from 'react-router-dom';
import {
  useBrowsableTags,
  useCategories,
  useProfile,
  useSiteConfig,
  useUnreadNotificationCount,
} from '../forum-data';
import { describeRequestError } from '../errors';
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
    <>
      <header>
        <h1>Treehole</h1>
        <p>
          {profile.isPending
            ? '正在读取用户资料…'
            : profile.data
              ? `已登录：${profile.data.account}`
              : '用户资料读取失败'}
        </p>
        {siteConfig.isPending ? <p role="status">正在读取站点配置…</p> : null}
        {siteConfig.isError ? <p role="alert">{describeRequestError(siteConfig.error)}</p> : null}
        <nav aria-label="主导航">
          <NavLink to="/">时间线</NavLink>{' '}
          <NavLink to="/trend">热门</NavLink>{' '}
          <NavLink to="/search">搜索</NavLink>{' '}
          <NavLink to="/notifications">
            通知
            {unreadNotifications.data && unreadNotifications.data !== '0'
              ? ` (${unreadNotifications.data})`
              : ''}
          </NavLink>{' '}
          <NavLink to="/me">我的</NavLink>{' '}
          <button type="button" onClick={onLogout}>
            退出
          </button>
        </nav>
      </header>

      <DirectoryNav />
      <main>
        <ForumRoutes />
      </main>
    </>
  );
}

function DirectoryNav() {
  const client = useForumClient();
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);

  return (
    <aside aria-label="论坛目录">
      <h2>目录</h2>
      <section>
        <h3>版块</h3>
        {categories.isPending ? <p role="status">读取版块中…</p> : null}
        {categories.isError ? <p role="alert">{describeRequestError(categories.error)}</p> : null}
        {categories.data ? (
          <ul>
            {categories.data.map((category) => (
              <li key={category.id}>
                <Link to={`/category/${category.id}`}>{category.name || category.id}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
      <section>
        <h3>标签</h3>
        {tags.isPending ? <p role="status">读取标签中…</p> : null}
        {tags.isError ? <p role="alert">{describeRequestError(tags.error)}</p> : null}
        {tags.data ? (
          <ul>
            {tags.data.map((tag) => (
              <li key={tag.id}>
                <Link to={`/tag/${tag.id}`}>{tag.name || tag.id}</Link>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </aside>
  );
}
