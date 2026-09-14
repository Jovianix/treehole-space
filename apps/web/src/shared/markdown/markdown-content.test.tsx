import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { MarkdownContent } from './markdown-content';
import { renderMarkdown } from './markdown-parser';

describe('markdown content', () => {
  it('renders common forum markdown constructs', () => {
    const html = renderToStaticMarkup(
      <MarkdownContent content={'# 标题\n\n**加粗**\n\nhttps://example.com'} />,
    );

    expect(html).toContain('<h1>标题</h1>');
    expect(html).toContain('<strong>加粗</strong>');
    expect(html).toContain('href="https://example.com"');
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
