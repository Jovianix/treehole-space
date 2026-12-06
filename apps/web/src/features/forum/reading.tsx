import { useState, type ReactNode } from 'react';
import type { PostView, ThreadView } from '@treehole/api';
import { model } from '@treehole/proto';

import { readFilteredWords } from '../settings/settings-data';
import { cn } from '../../shared/lib/cn';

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

  const prefix = floor ? `第 ${floor} 楼 · ` : '';

  if (notice.kind === 'hidden') {
    return (
      <p className="m-0 rounded-md bg-surface-muted/60 px-2.5 py-2 text-xs leading-5 text-ink-muted">
        <span className="font-mono tabular-nums text-ink-subtle">{prefix}</span>
        {notice.reason}
      </p>
    );
  }

  return (
    <div className="flex items-center gap-3 rounded-md bg-surface-muted/60 px-2.5 py-1.5 text-xs leading-5 text-ink-muted">
      <span className="min-w-0 flex-1 truncate" title={prefix + notice.reason}>
        <span className="font-mono tabular-nums text-ink-subtle">{prefix}</span>
        {notice.reason}
      </span>
      <button
        type="button"
        onClick={() => setRevealed(notice.reason)}
        className={cn(
          'shrink-0 rounded px-1.5 py-0.5 font-medium text-brand transition-colors hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        )}
      >
        仍要查看
      </button>
    </div>
  );
}
