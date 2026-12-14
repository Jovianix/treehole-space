export interface ThreadDraft {
  title: string;
  content: string;
  categoryId: string;
  tagIds: string[];
}

export interface ReplyDraft {
  content: string;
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

export function hasThreadDraft(draft: ThreadDraft) {
  return Boolean(
    draft.title.trim() || draft.content.trim() || draft.categoryId || draft.tagIds.length,
  );
}

export function saveThreadDraft(draft: ThreadDraft | null) {
  return writeDraft(threadKey, draft && hasThreadDraft(draft) ? draft : null);
}

export function readReplyDraft(threadId: string): ReplyDraft | null {
  const content = readDraft(replyKey(threadId))?.content;
  return typeof content === 'string' && content.trim() ? { content } : null;
}

export function saveReplyDraft(threadId: string, draft: ReplyDraft | null) {
  const content = draft?.content;
  return writeDraft(replyKey(threadId), content?.trim() ? { content } : null);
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
  if (saved?.content === sent.content) saveReplyDraft(threadId, null);
}
