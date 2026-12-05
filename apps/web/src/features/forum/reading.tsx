import { useState, type ReactNode } from 'react';
import type { PostView, ThreadView } from '@treehole/api';
import { model } from '@treehole/proto';

import { readFilteredWords } from '../settings/settings-data';
import { Button } from '../../shared/ui/button';

export function readingPreferences(setting?: model.Setting.$Properties | null) {
  return {
    words: readFilteredWords(setting?.filteredWords) ?? [],
    foldThreads: setting?.hideBadThreads?.value === true,
    foldPosts: setting?.hideBadPosts?.value === true,
    dimRead: setting?.inactiveRead?.value === true,
  };
}

export type ReadingPreferences = ReturnType<typeof readingPreferences>;
type Notice = { kind: 'hidden' | 'collapsed'; reason: string };

function preferenceNotice(
  item: ThreadView | PostView,
  prefs: ReadingPreferences,
  foldByVotes: boolean,
): Notice | undefined {
  const word = prefs.words.find(
    (word) =>
      word && (item.content.includes(word) || ('title' in item && item.title.includes(word))),
  );
  if (word) return { kind: 'collapsed', reason: '含屏蔽词「' + word + '」，已折叠。' };
  if (foldByVotes && BigInt(item.hateCount) - BigInt(item.likeCount) >= 10n)
    return { kind: 'collapsed', reason: '净点踩达到 10，已折叠。' };
}

export function threadNotice(thread: ThreadView, prefs?: ReadingPreferences): Notice | undefined {
  if (thread.status === model.ThreadStatus.THREADSTATUSHIDE)
    return { kind: 'hidden', reason: '此主题已被隐藏。' + thread.hideReason };
  if (thread.status === model.ThreadStatus.THREADSTATUSCOLLAPSED)
    return { kind: 'collapsed', reason: thread.hideReason || '此主题已被折叠。' };
  return prefs && preferenceNotice(thread, prefs, prefs.foldThreads);
}

export function postNotice(post: PostView, prefs?: ReadingPreferences): Notice | undefined {
  if (post.status === model.PostStatus.POSTSTATUSHIDE)
    return { kind: 'hidden', reason: '此楼已被隐藏。' + post.hideReason };
  if (post.status === model.PostStatus.POSTSTATUSCOLLAPSED)
    return { kind: 'collapsed', reason: post.hideReason || '此楼已被折叠。' };
  return prefs && preferenceNotice(post, prefs, prefs.foldPosts);
}

export function ReadingContent({
  notice,
  floor,
  children,
}: {
  notice?: Notice;
  floor?: string;
  children: ReactNode;
}) {
  const [revealed, setRevealed] = useState<string>();
  if (!notice || (notice.kind === 'collapsed' && revealed === notice.reason))
    return <>{children}</>;
  return (
    <div className="space-y-2 text-sm text-ink-muted">
      <p>
        {floor && `第 ${floor} 楼 · `}
        {notice.reason}
      </p>
      {notice.kind === 'collapsed' && (
        <Button
          type="button"
          size="sm"
          className="relative z-20"
          onClick={() => setRevealed(notice.reason)}
        >
          仍要查看
        </Button>
      )}
    </div>
  );
}
