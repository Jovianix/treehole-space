import type { PostReplyView } from '@treehole/api';

export interface ThreadDraft {
  title: string;
  content: string;
  categoryId: string;
  tagIds: string[];
}

export interface ReplyDraft {
  content: string;
  replyTo: PostReplyView | null;
}

const threadKey = 'treehole.draft.thread';
const replyKey = (threadId: string) => 'treehole.draft.reply.' + threadId;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function readDraft(key: string) {
  try {
    const raw = window.localStorage.getItem(key);
    const value: unknown = raw && JSON.parse(raw);
    return isRecord(value) ? value : null;
  } catch {
    return null;
  }
}

function writeDraft(key: string, draft: ThreadDraft | ReplyDraft | null): boolean {
  try {
    if (draft) window.localStorage.setItem(key, JSON.stringify(draft));
    else window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function readThreadDraft(): ThreadDraft | null {
  const value = readDraft(threadKey);
  if (!value) return null;
  const { title, content, categoryId, tagIds } = value;
  if (
    typeof title !== 'string' ||
    typeof content !== 'string' ||
    typeof categoryId !== 'string' ||
    !Array.isArray(tagIds) ||
    !tagIds.every((id) => typeof id === 'string')
  )
    return null;
  return { title, content, categoryId, tagIds };
}

export function saveThreadDraft(draft: ThreadDraft | null) {
  const hasContent =
    draft && (draft.title || draft.content || draft.categoryId || draft.tagIds.length);
  return writeDraft(threadKey, hasContent ? draft : null);
}

export function readReplyDraft(threadId: string): ReplyDraft | null {
  const value = readDraft(replyKey(threadId));
  if (!value || typeof value.content !== 'string') return null;
  const { content, replyTo } = value;
  if (!isRecord(replyTo)) return { content, replyTo: null };
  const { id, floor, identityName, preview } = replyTo;
  if (
    typeof id !== 'string' ||
    !id ||
    typeof floor !== 'string' ||
    typeof identityName !== 'string' ||
    typeof preview !== 'string'
  )
    return { content, replyTo: null };
  return { content, replyTo: { id, floor, identityName, preview } };
}

export function saveReplyDraft(threadId: string, draft: ReplyDraft | null) {
  return writeDraft(replyKey(threadId), draft && (draft.content || draft.replyTo) ? draft : null);
}

// A completed request can outlive the editor or a newer draft in another tab.
export function clearSentThreadDraft(sent: ThreadDraft) {
  const saved = readThreadDraft();
  if (
    saved &&
    saved.title === sent.title &&
    saved.content === sent.content &&
    saved.categoryId === sent.categoryId &&
    saved.tagIds.length === sent.tagIds.length &&
    saved.tagIds.every((id, index) => id === sent.tagIds[index])
  )
    saveThreadDraft(null);
}

export function clearSentReplyDraft(threadId: string, sent: ReplyDraft) {
  const saved = readReplyDraft(threadId);
  if (saved && saved.content === sent.content && saved.replyTo?.id === sent.replyTo?.id)
    saveReplyDraft(threadId, null);
}
