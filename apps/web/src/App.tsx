import { useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { TreeHoleClient } from '@treehole/api';
import { GrpcWebTransport } from '@treehole/transport';

import { AuthPanel } from './auth-panel';
import { ForumClientProvider } from './app/forum-client-context';
import { ForumShell } from './app/forum-shell';
import { TREEHOLE_HOST } from './config';
import { useSessionStore } from './session-store';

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
      <ForumShell onLogout={logout} />
    </ForumClientProvider>
  );
}

export default App;
