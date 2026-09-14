import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { EmptyState, LoadingState } from './async-state';

describe('async state components', () => {
  it('exposes loading state to assistive technology', () => {
    const html = renderToStaticMarkup(<LoadingState label="加载主题中…" />);

    expect(html).toContain('role="status"');
    expect(html).toContain('加载主题中…');
  });

  it('renders a consistent empty state', () => {
    const html = renderToStaticMarkup(<EmptyState label="暂无主题。" />);

    expect(html).toContain('role="status"');
    expect(html).toContain('暂无主题。');
  });
});
