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
const reply = {
  content: '回复正文',
  replyTo: { id: '9007199254740993', floor: '5', identityName: '甲', preview: '原文' },
};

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

  it('restores quoted posts per thread and removes only the sent draft', () => {
    saveReplyDraft('1', reply);
    saveReplyDraft('2', { content: '另一个主题', replyTo: null });
    expect(readReplyDraft('1')).toEqual(reply);
    clearSentReplyDraft('1', reply);
    expect(readReplyDraft('1')).toBeNull();
    expect(readReplyDraft('2')).toEqual({ content: '另一个主题', replyTo: null });
    saveReplyDraft('2', { content: '', replyTo: null });
    expect(readReplyDraft('2')).toBeNull();
  });

  it('keeps newer edits if an earlier send finishes after leaving the editor', () => {
    saveThreadDraft({ ...thread, tagIds: ['4'] });
    clearSentThreadDraft(thread);
    expect(readThreadDraft()?.tagIds).toEqual(['4']);
    clearSentThreadDraft({ ...thread, tagIds: ['4'] });
    expect(readThreadDraft()).toBeNull();
    saveReplyDraft('1', { ...reply, replyTo: null });
    clearSentReplyDraft('1', reply);
    expect(readReplyDraft('1')).toEqual({ ...reply, replyTo: null });
  });
});
