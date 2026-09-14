import { createContext, useContext, type ReactNode } from 'react';

import type { TreeHoleClient } from '@treehole/api';

const ForumClientContext = createContext<TreeHoleClient | null>(null);

interface ForumClientProviderProps {
  readonly client: TreeHoleClient;
  readonly children: ReactNode;
}

export function ForumClientProvider({ client, children }: ForumClientProviderProps) {
  return <ForumClientContext.Provider value={client}>{children}</ForumClientContext.Provider>;
}

/** Returns the authenticated client for the current forum session. */
export function useForumClient(): TreeHoleClient {
  const client = useContext(ForumClientContext);
  if (!client) {
    throw new Error('useForumClient must be used inside ForumClientProvider');
  }
  return client;
}
