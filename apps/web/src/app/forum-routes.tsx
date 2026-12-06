import { Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';

import type { TreeHoleClient } from '@treehole/api';

import { useBrowsableTags, useCategories } from '../forum-data';
import { useForumClient } from './forum-client-context';
import { SearchPage, ThreadFeedPage, ThreadPage } from '../pages';
import { NewThreadPage } from '../features/compose/composers';
import { BoardsPage } from '../features/forum/boards-page';
import { RsaToolPage } from '../features/rsa/rsa-tool-page';
import { SettingsPage } from '../features/settings/settings-page';
import {
  NotificationsPage,
  PersonalPostsPage,
  PersonalThreadsPage,
  ProfilePage,
} from '../personal-pages';

export function ForumRoutes({ onLogout }: { readonly onLogout: () => void }) {
  const client = useForumClient();

  return (
    <Routes>
      <Route path="/" element={<ThreadFeedPage client={client} title="时间线" mode="latest" />} />
      <Route
        path="/trend"
        element={<ThreadFeedPage client={client} title="热门" mode="hottest" />}
      />
      <Route path="/search" element={<SearchPage client={client} />} />
      <Route path="/boards" element={<BoardsPage client={client} />} />
      <Route path="/new" element={<NewThreadPage client={client} />} />
      <Route path="/tools/rsa" element={<RsaToolPage />} />
      <Route path="/notifications" element={<NotificationsPage client={client} />} />
      <Route path="/me" element={<ProfilePage client={client} onLogout={onLogout} />} />
      <Route path="/me/settings" element={<SettingsPage client={client} />} />
      <Route path="/me/threads" element={<PersonalThreadsPage client={client} mode="threads" />} />
      <Route path="/me/posts" element={<PersonalPostsPage client={client} />} />
      <Route
        path="/me/favorites"
        element={<PersonalThreadsPage client={client} mode="favorites" />}
      />
      <Route path="/me/identities" element={<Navigate replace to="/me" />} />
      <Route path="/category/:id" element={<CategoryRoute client={client} />} />
      <Route path="/tag/:id" element={<TagRoute client={client} />} />
      <Route path="/thread/:id" element={<ThreadRoute client={client} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function CategoryRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  const categories = useCategories(client);
  const categoryName = categories.data?.find((category) => category.id === id)?.name || id;
  return <ThreadFeedPage client={client} title={categoryName} mode="latest" categoryId={id} />;
}

function TagRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  const tags = useBrowsableTags(client);
  const tagName = tags.data?.find((tag) => tag.id === id)?.name || id;
  return <ThreadFeedPage client={client} title={tagName} mode="latest" tagId={id} />;
}

function ThreadRoute({ client }: { readonly client: TreeHoleClient }) {
  const location = useLocation();
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const requestedFloor = params.get('floor') ?? '0';
  const floor =
    /^\d{1,20}$/.test(requestedFloor) && BigInt(requestedFloor) <= 18446744073709551615n
      ? String(BigInt(requestedFloor))
      : '0';
  return <ThreadPage key={location.key} client={client} threadId={id} initialFloor={floor} />;
}

function NotFoundPage() {
  return (
    <section>
      <h2>页面不存在</h2>
      <p>当前地址没有对应的论坛页面。</p>
    </section>
  );
}
