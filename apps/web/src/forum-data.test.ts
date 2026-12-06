import { InfiniteQueryObserver, QueryClient } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import { normalizeThread, type TreeHoleClient } from '@treehole/api';
import { describe, expect, it, vi } from 'vitest';
import { flattenPostPages, threadPostsOptions } from './forum-data';
import { markThreadRead } from './forum-cache';
import { forumKeys } from './forum-keys';

function response(...floors: number[]) {
  return { response: { posts: floors.map((floor) => ({ floor })) } };
}

function setup(sort = model.Sort.SORTASC, onlyAuthor = false) {
  const rpc = vi.fn();
  const client = { getThreadPostsEx: rpc } as unknown as TreeHoleClient;
  const query = new InfiniteQueryObserver(
    new QueryClient(),
    threadPostsOptions(client, '23', onlyAuthor, sort, true, '12'),
  );
  return { rpc, query };
}

describe('thread pagination', () => {
  it('prepends earlier floors, excludes an overlapping boundary and keeps the downward cursor', async () => {
    const { rpc, query } = setup();
    rpc
      .mockResolvedValueOnce(response(6, 7))
      .mockResolvedValueOnce(response(8, 9))
      .mockResolvedValueOnce(response(6, 5, 4))
      .mockResolvedValueOnce(response());
    await query.refetch();
    await query.fetchNextPage();
    await query.fetchPreviousPage();
    expect(rpc.mock.calls[2][0]).toMatchObject({
      threadId: '23',
      top: '6',
      last: '9',
      direction: model.LoadDirection.LOADDIRECTIONUP,
    });
    expect(flattenPostPages(query.getCurrentResult().data).map((p) => p.floor)).toEqual([
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
    ]);
    await query.fetchNextPage();
    expect(rpc.mock.calls[3][0]).toMatchObject({
      top: '4',
      last: '9',
      direction: model.LoadDirection.LOADDIRECTIONDOWN,
    });
  });

  it('preserves the visible window when an empty preceding page is refreshed', async () => {
    const { rpc, query } = setup();
    rpc
      .mockResolvedValueOnce(response(6, 7))
      .mockResolvedValueOnce(response())
      .mockResolvedValueOnce(response())
      .mockResolvedValueOnce(response(6, 7));
    await query.refetch();
    await query.fetchPreviousPage();
    expect(query.getCurrentResult().hasPreviousPage).toBe(false);
    await query.refetch();
    expect(query.getCurrentResult().isSuccess).toBe(true);
    expect(flattenPostPages(query.getCurrentResult().data).map((p) => p.floor)).toEqual(['6', '7']);
  });

  it.each([
    [model.Sort.SORTASC, false, 1],
    [model.Sort.SORTASC, true, 6],
    [model.Sort.SORTDESC, false, 6],
    [model.Sort.SORTPOPULAR, false, 6],
  ] as const)(
    'has no previous page for sort %s, onlyAuthor %s, first floor %s',
    async (sort, onlyAuthor, floor) => {
      const { rpc, query } = setup(sort, onlyAuthor);
      rpc.mockResolvedValueOnce(response(floor));
      await query.refetch();
      expect(query.getCurrentResult().hasPreviousPage).toBe(false);
    },
  );
});

it('marks the opened thread as read across every cached thread list', () => {
  const cache = new QueryClient();
  const items = ['42', '43'].map((id) => ({ ...normalizeThread({}), id }));
  const keys = [
    forumKeys.threadFeed('latest'),
    forumKeys.threadFeed('hottest'),
    forumKeys.personalThreadFeed('threads'),
    forumKeys.personalThreadFeed('favorites'),
  ];
  for (const key of keys)
    cache.setQueryData(key, { pages: [{ items, nextCursor: '0' }], pageParams: ['0'] });
  cache.setQueryData(forumKeys.searchThreads('关键词'), items);

  markThreadRead(cache, '42');

  for (const key of keys)
    expect(cache.getQueryData(key)).toMatchObject({
      pages: [{ items: [{ hasRead: true }, { hasRead: false }] }],
    });
  expect(cache.getQueryData(forumKeys.searchThreads('关键词'))).toMatchObject([
    { hasRead: true },
    { hasRead: false },
  ]);
});
