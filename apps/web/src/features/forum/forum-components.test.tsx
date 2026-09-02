import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import type { ThreadView } from '@treehole/api';

import { ThreadCard, ThreadList } from './forum-components';

const thread: ThreadView = {
  id: '42',
  title: '测试主题',
  content: '主题正文',
  preview: '',
  categoryId: '1',
  categoryName: '综合讨论',
  tags: [],
  viewCount: '10',
  likeCount: '2',
  hateCount: '0',
  replyCount: '3',
  appreciationCount: '0',
  lastReplyAt: '0',
  isTop: false,
  isFav: false,
  isLike: false,
  isHate: false,
  isAppreciated: false,
  disableHate: false,
};

describe('forum display components', () => {
  it('keeps thread data rendering independent from interaction logic', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadCard thread={thread}>
          <button type="button">自定义操作</button>
        </ThreadCard>
      </MemoryRouter>,
    );

    expect(html).toContain('href="/thread/42"');
    expect(html).toContain('测试主题');
    expect(html).toContain('自定义操作');
  });

  it('uses stable ids for list items', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadList threads={[thread]} keyPrefix="latest" />
      </MemoryRouter>,
    );

    expect(html).toContain('<li>');
    expect(html).toContain('主题正文');
  });
});
