import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { model } from '@treehole/proto';
import { readingPreferences, threadNotice, postNotice } from './reading';
import type { PostView, ThreadView } from '@treehole/api';

import { PostList, ThreadList, ThreadListCard, ThreadReplyList } from './forum-components';

const thread: ThreadView = {
  status: 0,
  hideReason: '',
  hasRead: false,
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
  hideReason: '',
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

  it('shows the latest reply time in the title row and falls back to creation time', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadListCard thread={{ ...thread, lastReplyAt: '1700000000000' }} />
      </MemoryRouter>,
    );

    expect(html).toContain('dateTime="2023-11-14T22:13:20.000Z"');
    expect(html).toContain('title="2023-11-15 06:13"');

    const fallbackHtml = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadListCard thread={thread} />
      </MemoryRouter>,
    );
    expect(fallbackHtml).toContain('dateTime="2026-08-30T10:20:00.000Z"');
  });

  it('renders thread replies as a flat stream with identity and time metadata', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadReplyList posts={[post]} keyPrefix="42" authorIdentityName="回复身份" />
      </MemoryRouter>,
    );

    expect(html).toContain('回复身份');
    expect(html).toContain('楼主');
    expect(html).toContain('title="2026-08-30 10:20"');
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

  it('renders personal replies with the feed-card markdown layout and thread link', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <PostList
          posts={[{ ...post, content: '**加粗回复**' }]}
          keyPrefix="user-post"
          showThreadLink
        />
      </MemoryRouter>,
    );

    expect(html).toContain('href="/thread/42?floor=2"');
    expect(html).toContain('测试主题');
    expect(html).toContain('title="2026-08-30 10:20"');
    expect(html).toContain('<strong>加粗回复</strong>');
    expect(html).toContain('# 2 · 回复身份');
    expect(html).toContain('title="点赞 3"');
    expect(html).toContain('title="点踩 1"');
    expect(html).toContain('title="感谢 0"');
    expect(html).not.toContain('rounded-2xl');
    expect(html).not.toContain('<button');
  });
});

describe('reading preferences', () => {
  const preferences = readingPreferences({
    filteredWords: '["Book"]',
    hideBadThreads: { value: true },
    hideBadPosts: { value: true },
    inactiveRead: { value: true },
  });
  it('matches title and original body case-sensitively and folds at ten net downvotes', () => {
    expect(threadNotice({ ...thread, title: 'Books' }, preferences)?.kind).toBe('collapsed');
    expect(threadNotice({ ...thread, content: 'Books', preview: '摘要' }, preferences)?.kind).toBe(
      'collapsed',
    );
    expect(
      threadNotice({ ...thread, title: 'books', hateCount: '11' }, preferences),
    ).toBeUndefined();
    expect(threadNotice({ ...thread, hateCount: '12' }, preferences)?.kind).toBe('collapsed');
    expect(postNotice({ ...post, hateCount: '13' }, preferences)?.kind).toBe('collapsed');
    expect(postNotice({ ...post, content: 'Books' }, preferences)?.kind).toBe('collapsed');
  });
  it('hides moderated content and offers local reveal only for collapsed content', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <ThreadListCard
          thread={{ ...thread, title: 'hidden-title', status: model.ThreadStatus.THREADSTATUSHIDE }}
          preferences={preferences}
        />
        <ThreadReplyList
          keyPrefix="k"
          posts={[
            { ...post, content: 'hidden-body', status: model.PostStatus.POSTSTATUSHIDE },
            {
              ...post,
              id: '44',
              floor: '3',
              content: 'collapsed-body',
              hideReason: '折叠原因',
              status: model.PostStatus.POSTSTATUSCOLLAPSED,
            },
          ]}
        />
      </MemoryRouter>,
    );
    expect(html).not.toMatch(/hidden-title|hidden-body|collapsed-body/);
    expect(html).toContain('折叠原因');
    expect(html.match(/仍要查看/g)).toHaveLength(1);
  });
});
