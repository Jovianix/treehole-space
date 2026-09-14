import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import type { TreeHoleClient } from '@treehole/api';

import { ForumClientProvider, useForumClient } from './forum-client-context';

function ClientConsumer() {
  const client = useForumClient();
  return <output>{client ? 'client-ready' : 'client-missing'}</output>;
}

describe('ForumClientProvider', () => {
  it('provides the authenticated client to descendants', () => {
    const client = {} as TreeHoleClient;
    const html = renderToStaticMarkup(
      <ForumClientProvider client={client}>
        <ClientConsumer />
      </ForumClientProvider>,
    );

    expect(html).toBe('<output>client-ready</output>');
  });
});
