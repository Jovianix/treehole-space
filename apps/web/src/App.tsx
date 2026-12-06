import { useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { TreeHoleClient } from '@treehole/api';
import { GrpcWebTransport } from '@treehole/transport';

import { AuthPanel } from './auth-panel';
import { ForumClientProvider } from './app/forum-client-context';
import { ForumShell } from './app/forum-shell';
import { TREEHOLE_HOST } from './config';
import { useCheckIn } from './features/settings/settings-data';
import { takeRestoredCheckIn, useSessionStore, type BrowserSession } from './session-store';

function App() {
  const session = useSessionStore((state) => state.session);
  const clearSession = useSessionStore((state) => state.clearSession);
  const queryClient = useQueryClient();

  const forumClient = useMemo(
    () =>
      session
        ? new TreeHoleClient(new GrpcWebTransport({ host: TREEHOLE_HOST }), {
            token: session.token,
          })
        : null,
    [session],
  );

  if (!session || !forumClient) {
    return <AuthPanel />;
  }

  const logout = () => {
    clearSession();
    queryClient.clear();
  };

  return (
    <ForumClientProvider client={forumClient}>
      <RestoredSessionCheckIn session={session} client={forumClient} />
      <ForumShell onLogout={logout} />
    </ForumClientProvider>
  );
}

function RestoredSessionCheckIn({
  client,
  session,
}: {
  client: TreeHoleClient;
  session: BrowserSession;
}) {
  const { mutate } = useCheckIn(client);
  useEffect(() => {
    if (takeRestoredCheckIn(session)) mutate();
  }, [session, mutate]);
  return null;
}

export default App;
