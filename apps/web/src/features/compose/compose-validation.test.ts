import { describe, expect, it } from 'vitest';

import { missingReplyFields, missingThreadFields } from './compose-validation';

describe('compose validation hints', () => {
  it('lists every missing thread field in a stable order', () => {
    expect(missingThreadFields({ categoryId: '', content: '  ', hasIdentity: false })).toEqual([
      '选择板块',
      '填写正文',
      '选择可用身份',
    ]);
  });

  it('only reports fields that are actually missing', () => {
    expect(missingThreadFields({ categoryId: '1', content: '正文', hasIdentity: true })).toEqual(
      [],
    );
    expect(missingThreadFields({ categoryId: '1', content: '', hasIdentity: true })).toEqual([
      '填写正文',
    ]);
  });

  it('treats whitespace-only replies as empty without trimming stored content', () => {
    expect(missingReplyFields({ content: '\n\t ', hasIdentity: true })).toEqual(['填写正文']);
    expect(missingReplyFields({ content: '好', hasIdentity: false })).toEqual(['选择可用身份']);
  });
});
