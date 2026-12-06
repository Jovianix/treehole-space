import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

import { ConfirmDialogPanel, confirmActionLabels, confirmMessage } from './confirm-sheet';

describe('confirm dialog', () => {
  it('falls back to neutral labels for a default confirmation', () => {
    expect(confirmActionLabels({ title: '继续？' })).toEqual({
      confirm: '确定',
      cancel: '取消',
      tone: 'default',
    });
  });

  it('keeps custom labels and the danger tone', () => {
    expect(
      confirmActionLabels({
        title: '删除？',
        confirmLabel: '删除',
        cancelLabel: '再想想',
        tone: 'danger',
      }),
    ).toEqual({ confirm: '删除', cancel: '再想想', tone: 'danger' });
  });

  it('composes a plain-text message for the native fallback', () => {
    expect(confirmMessage({ title: '确定继续？' })).toBe('确定继续？');
    expect(confirmMessage({ title: '确定继续？', description: '将花费 1 个小鱼干。' })).toBe(
      '确定继续？ 将花费 1 个小鱼干。',
    );
  });

  it('renders the desktop card with title, description and actions', () => {
    const html = renderToStaticMarkup(
      <ConfirmDialogPanel
        options={{
          title: '删除主题 #12？',
          description: '此操作将不可恢复。',
          confirmLabel: '删除',
          tone: 'danger',
        }}
        onConfirm={() => undefined}
        onCancel={() => undefined}
      />,
    );

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('删除主题 #12？');
    expect(html).toContain('此操作将不可恢复。');
    expect(html).toContain('删除');
    expect(html).toContain('取消');
    expect(html).toContain('text-danger');
    expect(html).toContain('aria-describedby');
  });

  it('omits the description reference when there is no description', () => {
    const html = renderToStaticMarkup(
      <ConfirmDialogPanel
        options={{ title: '举报主题 #12？' }}
        onConfirm={() => undefined}
        onCancel={() => undefined}
      />,
    );

    expect(html).not.toContain('aria-describedby');
    expect(html).toContain('确定');
  });
});
