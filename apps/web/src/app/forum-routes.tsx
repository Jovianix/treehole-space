import { Route, Routes, useParams } from 'react-router-dom';

import type { TreeHoleClient } from '@treehole/api';

import { useForumClient } from './forum-client-context';
import {
  SearchPage,
  ThreadFeedPage,
  ThreadPage,
} from '../pages';
import {
  IdentitiesPage,
  NotificationsPage,
  PersonalPostsPage,
  PersonalThreadsPage,
  ProfilePage,
} from '../personal-pages';

export function ForumRoutes() {
  const client = useForumClient();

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
      <Route path="*" element={<NotFoundPage />} />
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

function NotFoundPage() {
  return (
    <section>
      <h2>页面不存在</h2>
      <p>当前地址没有对应的论坛页面。</p>
    </section>
  );
}
