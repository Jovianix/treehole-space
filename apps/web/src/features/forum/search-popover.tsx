import { useMutation } from '@tanstack/react-query';
import { normalizeThread, type ThreadView, type TreeHoleClient } from '@treehole/api';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { isThreadNotFound } from '../../errors';
import { useProfile, useSearchThreads } from '../../forum-data';
import { categoryMarkerClass } from '../../shared/category-colors';
import { cn } from '../../shared/lib/cn';
import { parseThreadShortcut, type ParsedThreadShortcut } from '../../shared/links';
import { RequestError } from '../../shared/ui/async-state';
import { ThreadList } from './forum-components';
import { ReadingContent, readingPreferences, threadNotice } from './reading';

export function SearchPopover({ client }: { readonly client: TreeHoleClient }) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <div
      ref={container}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-label="搜索"
        title="搜索"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? 'header-search' : undefined}
        onClick={() => setOpen(!open)}
        className="inline-flex size-10 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand aria-expanded:bg-surface-muted aria-expanded:text-ink"
      >
        <Search size={21} aria-hidden="true" />
      </button>
      {open && <SearchPanel client={client} />}
    </div>
  );
}

function SearchPanel({ client }: { readonly client: TreeHoleClient }) {
  const [input, setInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const results = useSearchThreads(client, keyword);
  const preferences = readingPreferences(useProfile(client).data?.setting);
  const lookup = useMutation({
    mutationFn: async ({ threadId }: ParsedThreadShortcut) => {
      const { response } = await client.getThread(threadId, { shouldStatistic: false });
      return normalizeThread(response);
    },
    retry: false,
  });
  const searching = lookup.isPending || results.isFetching;

  return (
    <div
      id="header-search"
      role="dialog"
      aria-label="搜索主题"
      className="absolute right-2 top-full flex max-h-[calc(100dvh_-_var(--header-height)_-_1rem)] w-[min(31rem,calc(100%_-_1rem))] flex-col rounded-b-xl border border-line bg-surface shadow-lg lg:right-5"
    >
      <form
        role="search"
        className="relative shrink-0 px-4 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          const query = input.trim();
          const shortcut = parseThreadShortcut(query);
          if (shortcut) lookup.mutate(shortcut);
          if (query === keyword) void results.refetch();
          else setKeyword(query);
        }}
      >
        <input
          autoFocus
          aria-label="搜索关键词"
          placeholder="搜索关键词或 #编号"
          enterKeyHint="search"
          className="h-11 w-full rounded-md border border-line-strong bg-surface pl-3 pr-11 text-base text-ink outline-none placeholder:text-ink-subtle focus:border-brand focus:ring-1 focus:ring-brand"
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setKeyword('');
            if (!lookup.isIdle) lookup.reset();
          }}
        />
        <button
          type="submit"
          aria-label="提交搜索"
          disabled={!input.trim() || searching}
          className="absolute right-4 top-3 inline-flex size-11 items-center justify-center rounded-md text-ink-muted hover:text-brand focus-visible:outline-2 focus-visible:outline-brand disabled:text-ink-subtle"
        >
          <Search size={18} aria-hidden="true" />
        </button>
      </form>
      <div
        className="min-h-0 max-h-[65dvh] space-y-2 overflow-y-auto overscroll-contain px-4 pb-3 empty:hidden"
        aria-live="polite"
      >
        {lookup.isPending && <SearchHint>正在查找主题…</SearchHint>}
        {lookup.isError && !isThreadNotFound(lookup.error) && <RequestError error={lookup.error} />}
        {(isThreadNotFound(lookup.error) || (lookup.isSuccess && !lookup.data.id)) && (
          <SearchHint>{`主题 #${lookup.variables?.threadId} 不存在`}</SearchHint>
        )}
        {lookup.data?.id && (
          <ReadingContent notice={threadNotice(lookup.data, preferences)}>
            <ThreadPreview thread={lookup.data} floor={lookup.variables.floor} />
          </ReadingContent>
        )}
        {!lookup.isIdle && <hr className="border-line" />}
        {results.isFetching && <SearchHint>搜索中…</SearchHint>}
        {results.isError && <SearchHint>搜索服务暂不可用</SearchHint>}
        {results.isSuccess &&
          (results.data.length ? (
            <ThreadList threads={results.data} keyPrefix="search" preferences={preferences} />
          ) : (
            <SearchHint>没有匹配的主题。</SearchHint>
          ))}
      </div>
    </div>
  );
}

function SearchHint({ children }: { children: string }) {
  return (
    <p role="status" className="px-1 py-1 text-sm text-ink-subtle">
      {children}
    </p>
  );
}

function ThreadPreview({ thread, floor }: { thread: ThreadView; floor?: number }) {
  const target = `/thread/${thread.id}${floor !== undefined ? `?floor=${floor}` : ''}`;
  const summary = thread.preview || thread.content;
  return (
    <Link
      to={target}
      className="block rounded-md px-1 py-1.5 transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand"
    >
      <h3 className="m-0 line-clamp-2 break-words text-base font-medium leading-6 text-brand">
        {thread.title || `主题 #${thread.id}`}
      </h3>
      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink-muted empty:hidden">
        {thread.categoryName && (
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn('size-2.5 rounded-[2px]', categoryMarkerClass(thread.categoryId))}
            />
            {thread.categoryName}
          </span>
        )}
        {thread.tags.map((tag) => (
          <span key={tag.id} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="size-2 bg-ink-subtle/70" />
            {tag.name}
          </span>
        ))}
        {floor !== undefined && <span className="ml-auto">第 {floor} 楼</span>}
      </div>
      {summary && (
        <p className="mt-1 line-clamp-5 whitespace-pre-wrap break-words text-sm leading-5 text-ink-muted">
          {summary}
        </p>
      )}
    </Link>
  );
}
