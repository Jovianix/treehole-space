import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { MarkdownContent } from './markdown-content';
import { renderMarkdown } from './markdown-parser';

describe('markdown content', () => {
  it('renders common forum markdown constructs', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <MarkdownContent content={'# 标题\n\n**加粗**\n\nhttps://example.com'} />
      </MemoryRouter>,
    );

    expect(html).toContain('<h1>标题</h1>');
    expect(html).toContain('<strong>加粗</strong>');
    expect(html).toContain('href="https://example.com"');
  });

  it('links thread and floor portals in prose and preserves the displayed numbers', () => {
    const html = renderMarkdown('参见**#000123!005**、#7，以及#123456。');
    expect(html).toContain('href="/thread/123?floor=5" data-thread-portal="">#000123!005</a>');
    expect(html).toContain('href="/thread/7"');
    expect(html).toContain('href="/thread/123456"');
  });

  it('leaves code, escaped markers, long IDs and existing links alone', () => {
    const html = renderMarkdown(
      [
        '`#12!3`、\\#42、#1234567、[#123](https://example.com/#42)',
        'https://example.com/#123',
        '```\n#5\n```',
      ].join('\n\n'),
    );
    expect(html).not.toContain('data-thread-portal');
    expect(html).toContain('href="https://example.com/#123"');
  });

  it('routes known forum links through the app instead of leaving the site', () => {
    const html = renderMarkdown(
      '[站内帖子](https://treehole.space/thread/123?floor=5) 和 [外站](https://example.com/thread/9)',
    );
    expect(html).toContain('href="/thread/123?floor=5" data-internal-link=""');
    expect(html).toContain('href="https://example.com/thread/9"');
    expect(html).not.toContain('href="https://treehole.space');
  });

  it('does not pass raw html through to the output', () => {
    const html = renderMarkdown('<script>alert(1)</script>');

    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('rejects unsafe link protocols', () => {
    const html = renderMarkdown('[危险链接](javascript:alert(1))');

    expect(html).not.toContain('href="javascript:');
  });
});
