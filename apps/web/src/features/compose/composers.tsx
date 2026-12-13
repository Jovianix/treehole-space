import { ArrowLeft, Check, ChevronDown, Eye, Hash, PencilLine, X } from 'lucide-react';
import { useState } from 'react';
import { useIsMutating } from '@tanstack/react-query';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  normalizePost,
  type IdentityView,
  type PostView,
  type PostReplyView,
  type ThreadView,
  type TreeHoleClient,
} from '@treehole/api';
import { model } from '@treehole/proto';

import { useProfile, useProfileWritePending } from '../../forum-data';
import { useSetActiveIdentity } from '../../forum-mutations';
import { Button } from '../../shared/ui/button';
import { BottomSheet } from '../../shared/ui/bottom-sheet';
import { formControlClass } from '../../shared/ui/form-controls';
import { LoadingState, RequestError } from '../../shared/ui/async-state';
import { cn } from '../../shared/lib/cn';
import { useIsDesktop } from '../../shared/lib/use-media-query';
import {
  ReadingContent,
  readingPreferences,
  postNotice,
  type ReadingPreferences,
} from '../forum/reading';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import {
  useComposeCategories,
  useComposeTags,
  useCreatePost,
  useCreateThread,
  usePostLookup,
  useThreadIdentities,
} from './compose-data';
import { missingReplyFields, missingThreadFields } from './compose-validation';
import { readThreadDraft, saveThreadDraft, type ThreadDraft, type ReplyDraft } from './drafts';

const inputClass = formControlClass;
const emptyThreadDraft: ThreadDraft = { title: '', content: '', categoryId: '', tagIds: [] };

export function NewThreadPage({ client }: { readonly client: TreeHoleClient }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(
    () => readThreadDraft() ?? { ...emptyThreadDraft, categoryId: params.get('category') ?? '' },
  );
  const [saved, setSaved] = useState(true);
  const { title, content, categoryId } = draft;
  function updateDraft(changes: Partial<ThreadDraft>) {
    const next = { ...draft, ...changes };
    setDraft(next);
    setSaved(saveThreadDraft(next));
  }
  const profile = useProfile(client);
  const profileWritePending = useProfileWritePending();
  const categories = useComposeCategories(client);
  const tags = useComposeTags(client);
  const create = useCreateThread(client);
  const creating = useIsMutating({ mutationKey: ['create-thread'] }) > 0;
  const identity = profile.data?.identities.find((item) => item.isActive);
  const availableCategories = categories.data?.filter(isCategoryOpen) ?? [];
  const category = availableCategories.find((item) => String(item.model?.id) === categoryId);
  const tagIds = tags.data
    ? draft.tagIds.filter((id) => tags.data.some((tag) => tag.id === id))
    : draft.tagIds;
  const canSubmit =
    !creating &&
    !profileWritePending &&
    !profile.isError &&
    !!category &&
    !!content &&
    !!identity &&
    (tagIds.length === 0 || !!tags.data);
  const blockers = missingThreadFields({
    categoryId,
    content,
    hasIdentity: Boolean(identity),
  });

  return (
    <section className="space-y-5">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        返回时间线
      </Link>
      <header>
        <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">新建主题</h2>
        <p className="mt-1 text-[13px] text-ink-muted">分享你的想法，和大家聊一聊。</p>
      </header>
      {profile.isPending || categories.isPending || tags.isPending ? (
        <LoadingState label="读取身份、板块和标签中…" />
      ) : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {categories.isError ? <RequestError error={categories.error} /> : null}
      {tags.isError ? <RequestError error={tags.error} /> : null}
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit || !identity) return;
          create.mutate(
            { draft, tagIds, identityCode: identity.code },
            { onSuccess: (thread) => navigate(thread.id ? `/thread/${thread.id}` : '/') },
          );
        }}
      >
        <fieldset disabled={creating || profileWritePending} className="min-w-0 space-y-6">
          <CurrentIdentity
            client={client}
            identities={profile.data?.identities ?? []}
            identity={identity}
            anonymous={category?.isAlice?.value ?? false}
            disabled={creating || profileWritePending || !category || profile.isError}
          />
          <label className="block space-y-1.5 text-[13px] font-medium text-ink">
            <span>板块</span>
            <select
              className={inputClass}
              value={categoryId}
              onChange={(event) => updateDraft({ categoryId: event.target.value })}
              required
            >
              <option value="">选择板块</option>
              {availableCategories.map((item) => (
                <option key={String(item.model?.id)} value={String(item.model?.id)}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5 text-[13px] font-medium text-ink">
            <span>标题（选填）</span>
            <input
              className={inputClass}
              value={title}
              onChange={(event) => updateDraft({ title: event.target.value })}
            />
          </label>
          <fieldset className="space-y-2">
            <legend className="text-[13px] font-medium text-ink">标签（最多 3 个，可不选）</legend>
            <div className="flex flex-wrap gap-2">
              {tags.data?.map((tag) => (
                <label
                  key={tag.id}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted transition-colors has-[:checked]:border-brand/30 has-[:checked]:bg-brand-soft has-[:checked]:text-brand-strong has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
                >
                  <input
                    type="checkbox"
                    className="size-3.5 accent-brand"
                    checked={tagIds.includes(tag.id)}
                    disabled={!tagIds.includes(tag.id) && tagIds.length >= 3}
                    onChange={(event) =>
                      updateDraft({
                        tagIds: event.target.checked
                          ? [...tagIds, tag.id]
                          : tagIds.filter((id) => id !== tag.id),
                      })
                    }
                  />
                  {tag.name}
                </label>
              ))}
            </div>
          </fieldset>
          <ContentEditor content={content} onChange={(content) => updateDraft({ content })} />
          {!saved && (
            <p role="alert" className="m-0 text-xs text-danger">
              草稿无法保存到本机。
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="m-0 text-xs text-ink-subtle">
              {blockers.length > 0
                ? `发布前还需：${blockers.join('、')}`
                : '已填写完整，可以发布。'}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={() => updateDraft(emptyThreadDraft)}>
                丢弃草稿
              </Button>
              <Button type="submit" variant="primary" disabled={!canSubmit}>
                {creating ? '正在发送…' : '发布主题'}
              </Button>
            </div>
          </div>
        </fieldset>
      </form>
      {create.isError ? <RequestError error={create.error} /> : null}
    </section>
  );
}

interface ReplyComposerProps {
  readonly disabled?: boolean;
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
  readonly draft: ReplyDraft;
  readonly onContentChange: (content: string) => void;
  readonly onDiscard: () => void;
  readonly saved: boolean;
  readonly replyTo: PostReplyView | null;
  readonly onSelectReply: (post: PostView | null) => void;
  readonly onClose: () => void;
  readonly onSent: (post: PostView) => void;
}

export function ReplyComposer({
  disabled = false,
  client,
  thread,
  replyTo,
  draft,
  onContentChange,
  onDiscard,
  saved,
  onSelectReply,
  onClose,
  onSent,
}: ReplyComposerProps) {
  const profile = useProfile(client);
  const { content } = draft;
  const identities = useThreadIdentities(client, thread.id);
  const profileWritePending = useProfileWritePending();
  const create = useCreatePost(client, thread.id);
  const identity = profile.data?.identities.find((item) => item.isActive);
  const blockers = missingReplyFields({ content, hasIdentity: Boolean(identity) });

  return (
    <section id="reply-composer" className="scroll-mt-24 space-y-4">
      <header className="flex items-center justify-between gap-3">
        <h3 className="m-0 flex items-center gap-2 text-[15px] font-semibold text-ink">
          <PencilLine size={16} className="text-brand" aria-hidden="true" />
          回复主题
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="!size-7 !p-0"
          aria-label="关闭回复编辑器"
          disabled={create.isPending}
          onClick={onClose}
        >
          <X size={16} aria-hidden="true" />
        </Button>
      </header>
      {profile.isPending ? <LoadingState label="读取当前身份中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      <CurrentIdentity
        client={client}
        identities={profile.data?.identities ?? []}
        identity={identity}
        anonymous={thread.isAlice}
        disabled={disabled || create.isPending || profileWritePending || profile.isError}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="text-ink-subtle">
          本主题使用过的身份：
          <span className="font-mono text-ink-muted">
            {identities.data?.map((item) => item.code).join('，') || '暂无记录'}
          </span>
        </span>
        <button
          type="button"
          disabled={identities.isFetching}
          onClick={() => void identities.refetch()}
          className="rounded-md px-1.5 py-0.5 font-medium text-brand transition-colors hover:bg-surface-muted hover:text-brand-strong disabled:opacity-50"
        >
          {identities.isFetching ? '读取中…' : '刷新身份历史'}
        </button>
      </div>
      {identities.isError ? <RequestError error={identities.error} /> : null}
      <PostLookup
        preferences={readingPreferences(profile.data?.setting)}
        client={client}
        threadId={thread.id}
        disabled={create.isPending || profileWritePending || disabled}
        onSelect={onSelectReply}
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (
            disabled ||
            create.isPending ||
            profileWritePending ||
            !identity ||
            !content ||
            thread.isReadOnly
          )
            return;
          create.mutate(
            {
              draft,
              identityCode: identity.code,
              ...(replyTo ? { replyToPostId: replyTo.id } : {}),
            },
            { onSuccess: (result) => onSent(normalizePost(result.response)) },
          );
        }}
      >
        <fieldset
          disabled={create.isPending || profileWritePending || disabled}
          className="min-w-0 space-y-4"
        >
          {replyTo ? (
            <div className="rounded-md border-l-2 border-line-strong bg-surface-muted/70 py-2 pl-3 pr-2 text-xs text-ink-muted">
              <p className="m-0 text-[11.5px] text-ink-subtle">
                引用第 {replyTo.floor} 楼 · {replyTo.identityName}
              </p>
              <p className="mt-0.5 line-clamp-2 whitespace-pre-wrap">{replyTo.preview}</p>
              <button
                type="button"
                onClick={() => onSelectReply(null)}
                className="mt-1 font-medium text-brand transition-colors hover:text-brand-strong"
              >
                取消引用
              </button>
            </div>
          ) : null}
          <ContentEditor content={content} onChange={onContentChange} />
          {!saved && (
            <p role="alert" className="m-0 text-xs text-danger">
              草稿无法保存到本机。
            </p>
          )}
          {thread.isReadOnly ? (
            <p className="m-0 text-xs text-ink-muted">本主题帖禁止回复。</p>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="m-0 text-xs text-ink-subtle">
              {thread.isReadOnly
                ? '本主题帖已关闭回复。'
                : blockers.length > 0
                  ? `发送前还需：${blockers.join('、')}`
                  : '已填写完整，可以发送。'}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="submit"
                variant="primary"
                disabled={
                  create.isPending ||
                  profileWritePending ||
                  !identity ||
                  profile.isError ||
                  !content ||
                  thread.isReadOnly
                }
              >
                {create.isPending ? '正在发送…' : '发送回复'}
              </Button>
              <Button type="button" onClick={onDiscard}>
                丢弃草稿
              </Button>
              <Button type="button" variant="ghost" onClick={onClose}>
                关闭
              </Button>
            </div>
          </div>
        </fieldset>
      </form>
      {create.isError ? <RequestError error={create.error} /> : null}
    </section>
  );
}

function PostLookup({
  preferences,
  client,
  threadId,
  disabled,
  onSelect,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly disabled: boolean;
  readonly onSelect: (post: PostView) => void;
  readonly preferences: ReadingPreferences;
}) {
  const [floor, setFloor] = useState('');
  const [open, setOpen] = useState(false);
  const lookup = usePostLookup(client);

  return (
    <div className="space-y-3">
      {open ? (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!disabled && !lookup.isPending && floor) lookup.mutate({ threadId, floor });
          }}
        >
          <fieldset
            disabled={disabled || lookup.isPending}
            className="flex flex-wrap items-end gap-2"
          >
            <label className="block min-w-0 flex-1 space-y-1 text-xs text-ink-subtle">
              <span>按楼层查找引用</span>
              <input
                className={inputClass}
                inputMode="numeric"
                value={floor}
                onChange={(event) => {
                  setFloor(event.target.value);
                  lookup.reset();
                }}
                required
              />
            </label>
            <Button type="submit" disabled={!floor}>
              {lookup.isPending ? '查询中…' : '查询楼层'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setOpen(false);
                lookup.reset();
              }}
            >
              收起
            </Button>
          </fieldset>
        </form>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
        >
          <Hash size={13} aria-hidden="true" />
          按楼层号引用
        </button>
      )}
      {lookup.isError ? <RequestError error={lookup.error} /> : null}
      {lookup.data ? (
        <div className="space-y-2 rounded-lg bg-surface-muted/70 p-3 text-sm">
          <p className="m-0 text-xs text-ink-muted">
            第 {lookup.data.floor} 楼 · {lookup.data.identityName} · 回复编号{' '}
            <span className="font-mono tabular-nums">{lookup.data.id}</span>
          </p>
          {lookup.data.status === model.PostStatus.POSTSTATUSKILLED ? (
            <p className="m-0 text-sm text-ink-muted">此楼已被删除。</p>
          ) : (
            <ReadingContent key={lookup.data.id} notice={postNotice(lookup.data, preferences)}>
              <MarkdownContent content={lookup.data.content || lookup.data.preview} />
            </ReadingContent>
          )}
          <Button
            type="button"
            size="sm"
            disabled={
              disabled ||
              !lookup.data.id ||
              lookup.data.status === model.PostStatus.POSTSTATUSKILLED ||
              lookup.data.status === model.PostStatus.POSTSTATUSHIDE
            }
            onClick={() => {
              if (lookup.data) onSelect(lookup.data);
            }}
          >
            引用此楼
          </Button>
        </div>
      ) : null}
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
  const [pickerOpen, setPickerOpen] = useState(false);
  const options = identities.filter(
    (item) =>
      item.isActive ||
      (item.id && item.id !== '0' && item.status === model.IdentityStatus.IDENTITYSTATUSNORMAL),
  );

  if (anonymous || options.length === 0) {
    return (
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
        <span>
          发帖身份：
          <span className="font-mono text-ink">
            {identity ? (anonymous ? '匿名' : identity.code) : '尚无可用的当前身份'}
          </span>
        </span>
        <Link to="/me" className="font-medium text-brand hover:text-brand-strong">
          管理身份
        </Link>
        {activate.isError && <RequestError error={activate.error} />}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-muted">
      <span className="text-ink-subtle">发帖身份</span>
      {isDesktop ? (
        <select
          value={identity?.id ?? ''}
          disabled={disabled || activate.isPending}
          onChange={(event) => {
            const selected = options.find((item) => item.id === event.target.value);
            if (selected && !selected.isActive) activate.mutate(selected);
          }}
          className="h-8 rounded-md border border-line bg-surface px-2 font-mono text-xs text-ink outline-none transition-colors hover:border-line-strong focus:border-brand disabled:opacity-50"
        >
          {!identity && <option value="">选择身份</option>}
          {options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.code}
            </option>
          ))}
        </select>
      ) : (
        <>
          <button
            type="button"
            disabled={disabled || activate.isPending}
            onClick={() => setPickerOpen(true)}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-ink transition-colors hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
          >
            {identity?.code ?? '选择身份'}
            <ChevronDown size={13} aria-hidden="true" className="text-ink-subtle" />
          </button>
          <BottomSheet open={pickerOpen} title="选择发帖身份" onClose={() => setPickerOpen(false)}>
            <ul className="m-0 list-none p-0">
              {options.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    disabled={activate.isPending}
                    onClick={() => {
                      setPickerOpen(false);
                      if (!item.isActive) activate.mutate(item);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-surface-muted disabled:opacity-50',
                      item.isActive ? 'text-ink' : 'text-ink-muted',
                    )}
                  >
                    <span className="font-mono">{item.code}</span>
                    {item.isActive ? (
                      <Check size={15} aria-hidden="true" className="shrink-0 text-brand" />
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </BottomSheet>
        </>
      )}
      <Link to="/me" className="font-medium text-brand hover:text-brand-strong">
        管理身份
      </Link>
      {activate.isError && <RequestError error={activate.error} />}
    </div>
  );
}

function ContentEditor({
  content,
  onChange,
}: {
  readonly content: string;
  readonly onChange: (value: string) => void;
}) {
  const [preview, setPreview] = useState(false);
  return (
    <div className="space-y-3">
      <label className="block space-y-1.5 text-[13px] font-medium text-ink">
        <span>正文</span>
        <textarea
          className={`${inputClass} min-h-64 resize-y font-normal lg:min-h-48`}
          placeholder="写下你的想法… 支持 Markdown"
          rows={8}
          value={content}
          onChange={(event) => onChange(event.target.value)}
          required
        />
      </label>
      <button
        type="button"
        aria-expanded={preview}
        onClick={() => setPreview((value) => !value)}
        className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <Eye size={13} aria-hidden="true" />
        {preview ? '收起预览' : '预览正文'}
      </button>
      {preview ? (
        <div className="rounded-lg border border-line bg-surface-muted/60 p-4">
          <MarkdownContent content={content} />
        </div>
      ) : null}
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
