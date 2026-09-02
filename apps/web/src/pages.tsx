import { useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';

import {
  flattenPostPages,
  flattenThreadPages,
  useBrowsableTags,
  useCategories,
  useProfile,
  useSearchThreads,
  useSiteConfig,
  useThread,
  useThreadFeed,
  useThreadPosts,
  useUnreadNotificationCount,
} from './forum-data';
import { describeRequestError } from './errors';
import { PostInteractionControls, ThreadInteractionControls } from './interaction-controls';
import {
  IdentitiesPage,
  NotificationsPage,
  PersonalPostsPage,
  PersonalThreadsPage,
  ProfilePage,
} from './personal-pages';
import type { TreeHoleClient } from '@treehole/api';

interface ForumAppProps {
  readonly client: TreeHoleClient;
  readonly onLogout: () => void;
}

export function ForumApp({ client, onLogout }: ForumAppProps) {
  const siteConfig = useSiteConfig(client);
  const profile = useProfile(client);
  const unreadNotifications = useUnreadNotificationCount(client);

  return (
    <main>
      <header>
        <h1>Treehole</h1>
        <p>
          {profile.isPending
            ? '正在读取用户资料…'
            : profile.data
              ? `已登录：${profile.data.account}`
              : '用户资料读取失败'}
        </p>
        {siteConfig.isPending ? <p>正在读取站点配置…</p> : null}
        {siteConfig.isError ? <p role="alert">{describeRequestError(siteConfig.error)}</p> : null}
        <nav aria-label="主导航">
          <NavLink to="/">时间线</NavLink> <NavLink to="/trend">热门</NavLink>{' '}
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

      <DirectoryNav client={client} />
      <RoutesContent client={client} />
    </main>
  );
}

function DirectoryNav({ client }: { readonly client: TreeHoleClient }) {
  const categories = useCategories(client);
  const tags = useBrowsableTags(client);

  return (
    <aside>
      <h2>目录</h2>
      <section>
        <h3>版块</h3>
        {categories.isPending ? <p>读取版块中…</p> : null}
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
        {tags.isPending ? <p>读取标签中…</p> : null}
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

function RoutesContent({ client }: { readonly client: TreeHoleClient }) {
  return (
    <Routes>
      <Route path="/" element={<ThreadFeedPage client={client} title="时间线" mode="latest" />} />
      <Route
        path="/trend"
        element={<ThreadFeedPage client={client} title="热门" mode="hottest" />}
      />
      <Route path="/search" element={<SearchPage client={client} />} />
      <Route path="/notifications" element={<NotificationsPage client={client} />} />
      <Route path="/me" element={<ProfilePage client={client} />} />
      <Route path="/me/threads" element={<PersonalThreadsPage client={client} mode="threads" />} />
      <Route path="/me/posts" element={<PersonalPostsPage client={client} />} />
      <Route
        path="/me/favorites"
        element={<PersonalThreadsPage client={client} mode="favorites" />}
      />
      <Route path="/me/identities" element={<IdentitiesPage client={client} />} />
      <Route path="/category/:id" element={<CategoryRoute client={client} />} />
      <Route path="/tag/:id" element={<TagRoute client={client} />} />
      <Route path="/thread/:id" element={<ThreadRoute client={client} />} />
      <Route path="*" element={<ThreadFeedPage client={client} title="时间线" mode="latest" />} />
    </Routes>
  );
}

function CategoryRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  return <ThreadFeedPage client={client} title={`版块 ${id}`} mode="latest" categoryId={id} />;
}

function TagRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  return <ThreadFeedPage client={client} title={`标签 ${id}`} mode="latest" tagId={id} />;
}

function ThreadRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  return <ThreadPage client={client} threadId={id} />;
}

interface ThreadFeedPageProps {
  readonly client: TreeHoleClient;
  readonly title: string;
  readonly mode: 'latest' | 'hottest';
  readonly categoryId?: string;
  readonly tagId?: string;
}

function ThreadFeedPage({ client, title, mode, categoryId, tagId }: ThreadFeedPageProps) {
  const query = useThreadFeed(client, { mode, categoryId, tagId });
  const threads = flattenThreadPages(query.data);

  return (
    <section>
      <h2>{title}</h2>
      {query.isPending ? <p>加载主题中…</p> : null}
      {query.isError ? <p role="alert">{describeRequestError(query.error)}</p> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? <p>暂无主题。</p> : null}
      <ul>
        {threads.map((thread, index) => (
          <li key={thread.id || `${mode}-${index}`}>
            <article>
              <h3>
                <Link to={`/thread/${thread.id}`}>{thread.title || `主题 ${thread.id}`}</Link>
              </h3>
              {thread.categoryName ? <p>版块：{thread.categoryName}</p> : null}
              {thread.preview || thread.content ? <p>{thread.preview || thread.content}</p> : null}
              <p>
                浏览 {thread.viewCount} · 回复 {thread.replyCount} · 点赞 {thread.likeCount}
              </p>
              <ThreadInteractionControls client={client} thread={thread} />
            </article>
          </li>
        ))}
      </ul>
      {query.hasNextPage ? (
        <button
          type="button"
          onClick={() => void query.fetchNextPage()}
          disabled={query.isFetchingNextPage}
        >
          {query.isFetchingNextPage ? '加载中…' : '加载更多'}
        </button>
      ) : threads.length > 0 ? (
        <p>没有更多主题。</p>
      ) : null}
    </section>
  );
}

function ThreadPage({
  client,
  threadId,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
}) {
  const [onlyAuthor, setOnlyAuthor] = useState(false);
  const thread = useThread(client, threadId);
  const posts = useThreadPosts(client, threadId, onlyAuthor);
  const postItems = flattenPostPages(posts.data);

  return (
    <section>
      <p>
        <Link to="/">返回时间线</Link>
      </p>
      {thread.isPending ? <p>加载主题中…</p> : null}
      {thread.isError ? <p role="alert">{describeRequestError(thread.error)}</p> : null}
      {thread.data ? (
        <article>
          <h2>{thread.data.title || `主题 ${thread.data.id || threadId}`}</h2>
          {thread.data.categoryName ? <p>版块：{thread.data.categoryName}</p> : null}
          <p>{thread.data.content || thread.data.preview}</p>
          <ThreadInteractionControls client={client} thread={thread.data} />
        </article>
      ) : null}

      <section>
        <h3>回复</h3>
        <label>
          <input
            type="checkbox"
            checked={onlyAuthor}
            onChange={(event) => setOnlyAuthor(event.target.checked)}
          />{' '}
          只看楼主
        </label>
        {posts.isPending ? <p>加载回复中…</p> : null}
        {posts.isError ? <p role="alert">{describeRequestError(posts.error)}</p> : null}
        <ol>
          {postItems.map((post, index) => (
            <li key={post.id || `${post.floor}-${index}`}>
              <article>
                <h4>第 {post.floor || index + 1} 楼</h4>
                <p>{post.content || post.preview}</p>
                <PostInteractionControls client={client} threadId={threadId} post={post} />
              </article>
            </li>
          ))}
        </ol>
        {posts.hasNextPage ? (
          <button
            type="button"
            onClick={() => void posts.fetchNextPage()}
            disabled={posts.isFetchingNextPage}
          >
            {posts.isFetchingNextPage ? '加载中…' : '加载更多回复'}
          </button>
        ) : postItems.length > 0 ? (
          <p>没有更多回复。</p>
        ) : !posts.isPending && !posts.isError ? (
          <p>暂无回复。</p>
        ) : null}
      </section>
    </section>
  );
}

function SearchPage({ client }: { readonly client: TreeHoleClient }) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState('');
  const results = useSearchThreads(client, submitted);

  return (
    <section>
      <h2>搜索主题</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(input.trim());
        }}
      >
        <label>
          关键词
          <input value={input} onChange={(event) => setInput(event.target.value)} required />
        </label>{' '}
        <button type="submit">搜索</button>
      </form>
      {results.isPending && submitted ? <p>搜索中…</p> : null}
      {results.isError ? <p role="alert">{describeRequestError(results.error)}</p> : null}
      {results.data ? (
        results.data.length > 0 ? (
          <ul>
            {results.data.map((thread, index) => (
              <li key={thread.id || `search-${index}`}>
                <Link to={`/thread/${thread.id}`}>{thread.title || `主题 ${thread.id}`}</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>没有匹配的主题。</p>
        )
      ) : null}
    </section>
  );
}
