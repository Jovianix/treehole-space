import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  clearSentReplyDraft,
  clearSentThreadDraft,
  readReplyDraft,
  readThreadDraft,
  saveReplyDraft,
  saveThreadDraft,
} from './drafts';

const thread = { title: '标题', content: '正文', categoryId: '2', tagIds: ['3', '5'] };
const reply = { content: '回复正文' };

describe('editor drafts', () => {
  beforeEach(() => {
    const items = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => items.get(key) ?? null,
        setItem: (key: string, value: string) => items.set(key, value),
        removeItem: (key: string) => items.delete(key),
      },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('restores every thread field, replaces the single draft and discards it', () => {
    saveThreadDraft(thread);
    expect(readThreadDraft()).toEqual(thread);
    const next = { ...thread, title: '', content: '', tagIds: [] };
    saveThreadDraft(next);
    expect(readThreadDraft()).toEqual(next);
    saveThreadDraft(null);
    expect(readThreadDraft()).toBeNull();
  });

  it('stores only the reply body per thread and removes only the sent draft', () => {
    const quoted = { ...reply, replyTo: { id: '20', floor: '5' } };
    saveReplyDraft('1', quoted);
    expect(JSON.parse(window.localStorage.getItem('treehole.draft.reply.1')!)).toEqual(reply);
    saveReplyDraft('2', { content: '另一个主题' });
    expect(readReplyDraft('1')).toEqual(reply);
    clearSentReplyDraft('1', reply);
    expect(readReplyDraft('1')).toBeNull();
    expect(readReplyDraft('2')).toEqual({ content: '另一个主题' });
    saveReplyDraft('2', { content: '' });
    expect(readReplyDraft('2')).toBeNull();
  });

  it('keeps newer edits if an earlier send finishes after leaving the editor', () => {
    saveThreadDraft({ ...thread, tagIds: ['4'] });
    clearSentThreadDraft(thread);
    expect(readThreadDraft()?.tagIds).toEqual(['4']);
    clearSentThreadDraft({ ...thread, tagIds: ['4'] });
    expect(readThreadDraft()).toBeNull();
    saveReplyDraft('1', { content: '更新后的正文' });
    clearSentReplyDraft('1', reply);
    expect(readReplyDraft('1')).toEqual({ content: '更新后的正文' });
  });
});
