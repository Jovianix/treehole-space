import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import type { PostView, ThreadView } from '@treehole/api';

import { ThreadList, ThreadListCard, ThreadReplyList } from './forum-components';

const thread: ThreadView = {
  id: '42',
  title: '测试主题',
  content: '主题正文',
  preview: '',
  identityName: '测试身份',
  createdAt: '2026-08-30T10:20:00.000Z',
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

const post: PostView = {
  id: '43',
  threadId: '42',
  threadTitle: '测试主题',
  floor: '2',
  content: '回复正文',
  preview: '',
  identityName: '回复身份',
  createdAt: '2026-08-30T10:20:00.000+08:00',
  likeCount: '3',
  hateCount: '1',
  appreciationCount: '0',
  isLike: false,
  isHate: false,
  isAppreciated: false,
  disableHate: false,
  replyTo: null,
};

describe('forum display components', () => {
  it('renders a home card without interaction controls', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadListCard thread={thread} />
      </MemoryRouter>,
    );

    expect(html).toContain('href="/thread/42"');
    expect(html).toContain('测试主题');
    expect(html).toContain('综合讨论');
    expect(html).not.toContain('<button');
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

  it('shows icon statistics and allows the net vote score to be negative', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadListCard thread={{ ...thread, likeCount: '2', hateCount: '5' }} />
      </MemoryRouter>,
    );

    expect(html).toContain('title="浏览 10"');
    expect(html).toContain('title="回复 3"');
    expect(html).toContain('title="点赞 -3"');
    expect(html).toContain('>-3</span>');
  });

  it('renders thread replies as a flat stream with identity and time metadata', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadReplyList posts={[post]} keyPrefix="42" authorIdentityName="回复身份" />
      </MemoryRouter>,
    );

    expect(html).toContain('回复身份');
    expect(html).toContain('楼主');
    expect(html).toContain('2026-08-30 10:20');
    expect(html).toContain('回复正文');
    expect(html).toContain('# 2');
    expect(html).not.toContain('rounded-2xl');
  });

  it('renders the referenced post when a reply targets another post', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadReplyList
          posts={[
            {
              ...post,
              replyTo: {
                id: '41',
                floor: '1',
                identityName: '楼主身份',
                preview: '被引用的内容',
              },
            },
          ]}
          keyPrefix="42"
        />
      </MemoryRouter>,
    );

    expect(html).toContain('回复 1 楼');
    expect(html).toContain('楼主身份');
    expect(html).toContain('被引用的内容');
  });
});
