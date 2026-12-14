import { Eye, EyeOff, PenLine, Reply, X } from 'lucide-react';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useIsMutating } from '@tanstack/react-query';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  normalizePost,
  type IdentityView,
  type PostView,
  type ThreadView,
  type TreeHoleClient,
} from '@treehole/api';
import { model } from '@treehole/proto';

import { useProfile, useProfileWritePending } from '../../forum-data';
import { useSetActiveIdentity } from '../../forum-mutations';
import { Button } from '../../shared/ui/button';
import { formControlClass } from '../../shared/ui/form-controls';
import { RequestError } from '../../shared/ui/async-state';
import { cn } from '../../shared/lib/cn';
import { useIsDesktop } from '../../shared/lib/use-media-query';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import {
  useComposeCategories,
  useComposeTags,
  useCreatePost,
  useCreateThread,
} from './compose-data';
import { missingReplyFields, missingThreadFields } from './compose-validation';
import {
  hasThreadDraft,
  readReplyDraft,
  readThreadDraft,
  saveReplyDraft,
  saveThreadDraft,
  type ThreadDraft,
  type ReplyDraft,
} from './drafts';
import { ComposerSelect } from './composer-picker';
import { ThreadFields } from './thread-fields';

const emptyThreadDraft: ThreadDraft = { title: '', content: '', categoryId: '', tagIds: [] };

export function NewThreadComposer({ client }: { readonly client: TreeHoleClient }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  function close() {
    if (state?.background) navigate(-1);
    else navigate('/', { replace: true });
  }

  const [params] = useSearchParams();
  const [draft, setDraft] = useState(
    () => readThreadDraft() ?? { ...emptyThreadDraft, categoryId: params.get('category') ?? '' },
  );
  const [saved, setSaved] = useState(true);
  function updateDraft(changes: Partial<ThreadDraft>) {
    const next = { ...draft, ...changes };
    setDraft(next);
    setSaved(saveThreadDraft(next));
  }
  const categories = useComposeCategories(client);
  const tags = useComposeTags(client);
  const create = useCreateThread(client);
  const creating = useIsMutating({ mutationKey: ['create-thread'] }) > 0;
  const availableCategories = categories.data?.filter(isCategoryOpen) ?? [];
  const category = availableCategories.find((item) => String(item.model?.id) === draft.categoryId);
  const tagIds = tags.data
    ? draft.tagIds.filter((id) => tags.data.some((tag) => tag.id === id))
    : draft.tagIds;

  return (
    <Composer
      client={client}
      draft={draft}
      saved={saved}
      anonymous={category?.isAlice?.value ?? false}
      identityDisabled={!category}
      sending={creating}
      canSubmit={!!category && (tagIds.length === 0 || !!tags.data)}
      onContentChange={(content) => updateDraft({ content })}
      onClose={() => {
        if (!hasThreadDraft(draft) || saveThreadDraft(draft)) close();
        else setSaved(false);
      }}
      onDiscard={() => {
        if (saveThreadDraft(null)) close();
        else setSaved(false);
      }}
      onSubmit={(identityCode) =>
        create.mutate(
          { draft, tagIds, identityCode },
          {
            onSuccess: (thread) =>
              navigate(thread.id ? `/thread/${thread.id}` : '/', { replace: true }),
          },
        )
      }
      errors={
        <>
          {categories.isError && <RequestError error={categories.error} />}
          {tags.isError && <RequestError error={tags.error} />}
          {create.isError && <RequestError error={create.error} />}
        </>
      }
    >
      <ThreadFields
        draft={{ ...draft, tagIds }}
        categories={availableCategories}
        tags={tags.data ?? []}
        onChange={updateDraft}
      />
    </Composer>
  );
}

interface ReplyComposerProps {
  readonly disabled?: boolean;
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
  readonly replyTo: Pick<PostView, 'id' | 'floor'> | null;
  readonly targetUnavailable: boolean;
  readonly onClose: () => void;
  readonly onSent: (post: PostView) => void;
}

export function ReplyComposer({
  disabled = false,
  client,
  thread,
  targetUnavailable,
  replyTo,
  onClose,
  onSent,
}: ReplyComposerProps) {
  const [draft, setDraft] = useState(() => readReplyDraft(thread.id) ?? { content: '' });
  const [saved, setSaved] = useState(true);
  const create = useCreatePost(client, thread.id);
  return (
    <Composer
      client={client}
      draft={draft}
      saved={saved}
      anonymous={thread.isAlice ?? false}
      sending={create.isPending}
      disabled={disabled}
      canSubmit={!thread.isReadOnly && !targetUnavailable}
      replyTo={replyTo}
      onContentChange={(content) => {
        setDraft({ content });
        setSaved(saveReplyDraft(thread.id, { content }));
      }}
      onClose={() => {
        if (!draft.content.trim() || saveReplyDraft(thread.id, draft)) onClose();
        else setSaved(false);
      }}
      onDiscard={() => {
        if (saveReplyDraft(thread.id, null)) onClose();
        else setSaved(false);
      }}
      onSubmit={(identityCode) =>
        create.mutate(
          {
            draft,
            identityCode,
            ...(replyTo ? { replyToPostId: replyTo.id } : {}),
          },
          { onSuccess: (result) => onSent(normalizePost(result.response)) },
        )
      }
      errors={
        <>
          {create.isError && <RequestError error={create.error} />}
          {targetUnavailable && <p role="alert">该楼层已不可回复。</p>}
          {thread.isReadOnly && <p>本主题帖已关闭回复。</p>}
        </>
      }
    />
  );
}

interface ComposerProps {
  readonly client: TreeHoleClient;
  readonly draft: ThreadDraft | ReplyDraft;
  readonly replyTo?: ReplyComposerProps['replyTo'];
  readonly saved: boolean;
  readonly anonymous: boolean;
  readonly identityDisabled?: boolean;
  readonly disabled?: boolean;
  readonly sending: boolean;
  readonly canSubmit: boolean;
  readonly onContentChange: (content: string) => void;
  readonly onClose: () => void;
  readonly onDiscard: () => void;
  readonly onSubmit: (identityCode: string) => void;
  readonly errors: ReactNode;
  readonly children?: ReactNode;
}

function Composer({
  client,
  draft,
  replyTo,
  saved,
  anonymous,
  identityDisabled = false,
  disabled = false,
  sending,
  canSubmit,
  onContentChange,
  onClose,
  onDiscard,
  onSubmit,
  errors,
  children,
}: ComposerProps) {
  const profile = useProfile(client);
  const profileWritePending = useProfileWritePending();
  const identity = profile.data?.identities.find((item) => item.isActive);
  const desktop = useIsDesktop();
  const [previewOverride, setPreview] = useState<boolean>();
  const preview = previewOverride ?? desktop;
  const previewOnly = preview && !desktop;
  const editor = useRef<HTMLFieldSetElement>(null);
  const isThread = 'title' in draft;
  const heading = isThread ? '新建主题' : replyTo ? `回复第 ${replyTo.floor} 楼` : '回复主题';
  const id = isThread ? 'thread-composer' : 'reply-composer';
  const busy = sending || profileWritePending || disabled;
  const fields = { content: draft.content, hasIdentity: Boolean(identity) };
  const missing = isThread
    ? missingThreadFields({ ...fields, categoryId: draft.categoryId })
    : missingReplyFields(fields);
  const canSend = !busy && !profile.isError && canSubmit && missing.length === 0;
  const SubmitIcon = isThread ? PenLine : Reply;
  const PreviewIcon = preview ? Eye : EyeOff;
  const iconClass = 'size-9 p-0 text-ink-muted';

  useLayoutEffect(() => {
    if (!previewOnly)
      editor.current?.querySelector<HTMLElement>('input, textarea')?.focus({ preventScroll: true });
  }, [replyTo?.id, previewOnly]);

  return (
    <footer
      id={id}
      aria-labelledby={`${id}-title`}
      className="fixed inset-x-0 bottom-[var(--composer-bottom,0px)] z-[45] flex h-[var(--composer-height,50dvh)] flex-col border-t border-line-strong bg-surface px-3 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(0,0,0,0.10)] lg:px-5"
    >
      <ComposerResizeHandle id={id} />
      <header className="flex shrink-0 items-center gap-2 pb-2 lg:gap-5">
        <h3 id={`${id}-title`} className="m-0 shrink-0 text-sm font-semibold text-ink lg:text-base">
          {heading}
        </h3>
        <CurrentIdentity
          client={client}
          identities={profile.data?.identities ?? []}
          identity={identity}
          anonymous={anonymous}
          disabled={busy || profile.isError || identityDisabled}
        />
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={cn(iconClass, preview && 'text-brand')}
            aria-label="预览"
            title={preview ? '预览已开启' : '预览已关闭'}
            aria-pressed={preview}
            onClick={() => setPreview(!preview)}
          >
            <PreviewIcon size={19} aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={iconClass}
            aria-label={isThread ? '关闭新建主题编辑器' : '关闭回复编辑器'}
            title="关闭"
            disabled={sending}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </Button>
        </div>
      </header>
      <form
        className="flex min-h-0 flex-1 flex-col"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSend || !identity) return;
          onSubmit(identity.code);
        }}
      >
        <div
          className={cn(
            'grid min-h-0 flex-1 grid-cols-1 grid-rows-1 gap-4',
            preview && 'lg:grid-cols-2',
          )}
        >
          <fieldset
            ref={editor}
            disabled={busy}
            className={cn('flex min-h-0 min-w-0 flex-col gap-2', previewOnly && 'hidden')}
          >
            {children}
            <textarea
              aria-label="正文"
              className={cn(formControlClass, 'min-h-0 flex-1 resize-none rounded-none')}
              value={draft.content}
              onChange={(event) => onContentChange(event.target.value)}
              required
            />
          </fieldset>
          {preview && (
            <section
              aria-label="正文预览"
              className="min-w-0 overflow-auto overscroll-contain px-3.5 py-2.5"
            >
              {isThread && draft.title && (
                <h2 className="mb-3 text-xl font-semibold wrap-anywhere">{draft.title}</h2>
              )}
              <MarkdownContent content={draft.content} />
            </section>
          )}
        </div>
        <div className="flex shrink-0 items-center justify-end gap-2 py-2 lg:py-3">
          <div className="mr-auto max-h-16 min-w-0 overflow-auto text-xs text-danger">
            {profile.isError && <RequestError error={profile.error} />}
            {errors}
            {!saved && <p role="alert">草稿无法保存到本机。</p>}
          </div>
          <Button type="submit" variant="primary" disabled={!canSend}>
            <SubmitIcon size={17} aria-hidden="true" />
            {sending ? '正在发送…' : isThread ? '发布主题' : '发送回复'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="text-ink-muted hover:text-danger"
            disabled={busy}
            onClick={onDiscard}
          >
            丢弃
          </Button>
        </div>
      </form>
    </footer>
  );
}

function readViewport() {
  const viewport = window.visualViewport;
  const height = viewport?.height ?? window.innerHeight;
  const bottom = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
  return { height, bottom };
}

function ComposerResizeHandle({ id }: { readonly id: string }) {
  const isThread = id === 'thread-composer';
  const [viewport, setViewport] = useState(readViewport);
  const [requestedHeight, setRequestedHeight] = useState<number>();
  const drag = useRef({ y: 0, height: 0 });
  const max = Math.max(0, Math.floor(viewport.height - 56));
  const min = Math.min(isThread ? 300 : 200, max);
  const height = Math.min(
    max,
    Math.max(min, requestedHeight ?? Math.round(window.innerHeight / 2)),
  );

  useLayoutEffect(() => {
    const update = () => setViewport(readViewport());
    const viewport = window.visualViewport;
    window.addEventListener('resize', update);
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    return () => {
      window.removeEventListener('resize', update);
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
    };
  }, []);

  // The fixed rail and the end of the page both need to clear the editor.
  useLayoutEffect(() => {
    const style = document.documentElement.style;
    style.setProperty('--composer-height', `${height}px`);
    style.setProperty('--composer-bottom', `${viewport.bottom}px`);
    return () => {
      style.removeProperty('--composer-height');
      style.removeProperty('--composer-bottom');
    };
  }, [height, viewport.bottom]);

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-label={isThread ? '调整新建主题框高度' : '调整回复框高度'}
      aria-controls={id}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={height}
      onPointerDown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { y: event.clientY, height };
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          setRequestedHeight(Math.round(drag.current.height + drag.current.y - event.clientY));
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        setRequestedHeight(height + (event.key === 'ArrowUp' ? 24 : -24));
      }}
      className="group flex h-5 shrink-0 cursor-ns-resize touch-none select-none items-center justify-center outline-none"
    >
      <span className="h-1 w-12 rounded-full bg-ink-muted/50 transition-colors group-hover:bg-brand group-focus-visible:bg-brand" />
    </div>
  );
}

function CurrentIdentity({
  client,
  identities,
  identity,
  anonymous,
  disabled,
}: {
  readonly client: TreeHoleClient;
  readonly identities: readonly IdentityView[];
  readonly identity?: IdentityView;
  readonly anonymous?: boolean;
  readonly disabled: boolean;
}) {
  const activate = useSetActiveIdentity(client);
  const isDesktop = useIsDesktop();
  const options = identities.filter(
    (item) =>
      item.isActive ||
      (item.id && item.id !== '0' && item.status === model.IdentityStatus.IDENTITYSTATUSNORMAL),
  );

  const rowClass = 'flex min-w-0 items-center gap-2 text-xs text-ink-muted lg:gap-3';

  if (anonymous || options.length === 0) {
    return (
      <div className={rowClass}>
        <span className="truncate">
          {isDesktop && '发帖身份：'}
          <span className="font-mono text-ink">
            {identity ? (anonymous ? '匿名' : identity.code) : '尚无可用的当前身份'}
          </span>
        </span>
        {activate.isError && <RequestError error={activate.error} />}
      </div>
    );
  }

  return (
    <div className={rowClass}>
      {isDesktop && <span className="shrink-0 text-ink-subtle">发帖身份</span>}
      <ComposerSelect
        label="发帖身份"
        placeholder="选择身份"
        value={identity?.id ?? ''}
        options={options.map(({ id, code }) => ({ id, name: code }))}
        disabled={disabled || activate.isPending}
        onChange={(id) => {
          const selected = options.find((item) => item.id === id);
          if (selected && !selected.isActive) activate.mutate(selected);
        }}
        className="h-8 rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-ink transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
      />
      {activate.isError && <RequestError error={activate.error} />}
    </div>
  );
}

function isCategoryOpen(category: model.Category.$Properties): boolean {
  if (!category.openTime || !category.closeTime) return true;
  const now = new Date(Date.now() + 8 * 60 * 60 * 1_000);
  const time = now.getUTCHours() * 100 + now.getUTCMinutes();
  const open = category.openTime.value ?? 0;
  const close = category.closeTime.value ?? 0;
  return open <= close ? time >= open && time < close : time >= open || time < close;
}
