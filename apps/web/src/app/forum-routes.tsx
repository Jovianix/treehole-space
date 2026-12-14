import { Navigate, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';

import type { TreeHoleClient } from '@treehole/api';

import { useForumClient } from './forum-client-context';
import { ThreadFeedPage, ThreadPage } from '../pages';
import { NewThreadComposer } from '../features/compose/composers';
import { BoardsPage } from '../features/forum/boards-page';
import { RsaToolPage } from '../features/rsa/rsa-tool-page';
import { SettingsPage } from '../features/settings/settings-page';
import {
  NotificationsPage,
  PersonalPostsPage,
  PersonalThreadsPage,
  ProfileLayout,
  ProfilePage,
} from '../personal-pages';

export function ForumRoutes({ onLogout }: { readonly onLogout: () => void }) {
  const client = useForumClient();

  const location = useLocation();
  const composing = location.pathname === '/new';
  const background = composing ? (location.state?.background ?? '/') : location;

  return (
    <>
      <Routes location={background}>
        <Route path="/" element={<ThreadFeedPage client={client} mode="latest" />} />
        <Route path="/trend" element={<ThreadFeedPage client={client} mode="hottest" />} />
        <Route path="/boards" element={<BoardsPage client={client} />} />
        <Route path="/tools/rsa" element={<RsaToolPage />} />
        <Route path="/notifications" element={<NotificationsPage client={client} />} />
        <Route path="/me" element={<ProfileLayout client={client} />}>
          <Route index element={<ProfilePage client={client} onLogout={onLogout} />} />
          <Route path="threads" element={<PersonalThreadsPage client={client} mode="threads" />} />
          <Route path="posts" element={<PersonalPostsPage client={client} />} />
          <Route
            path="favorites"
            element={<PersonalThreadsPage client={client} mode="favorites" />}
          />
          <Route path="settings" element={<SettingsPage client={client} />} />
          <Route path="identities" element={<Navigate replace to="/me" />} />
        </Route>
        <Route path="/category/:id" element={<CategoryRoute client={client} />} />
        <Route path="/tag/:id" element={<TagRoute client={client} />} />
        <Route path="/thread/:id" element={<ThreadRoute client={client} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {composing && <NewThreadComposer client={client} />}
    </>
  );
}

function CategoryRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  return <ThreadFeedPage client={client} mode="latest" categoryId={id} />;
}

function TagRoute({ client }: { readonly client: TreeHoleClient }) {
  const { id = '' } = useParams();
  return <ThreadFeedPage client={client} mode="latest" tagId={id} />;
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
