import { ArrowLeft, Eye, PencilLine, X } from 'lucide-react';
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
import { formControlClass } from '../../shared/ui/form-controls';
import { LoadingState, RequestError } from '../../shared/ui/async-state';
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

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
        <ArrowLeft size={15} aria-hidden="true" />
        返回时间线
      </Link>
      <header>
        <h2 className="text-2xl font-semibold tracking-tight text-ink">新建主题</h2>
        <p className="mt-2 text-sm text-ink-muted">分享你的想法，和大家聊一聊。</p>
      </header>
      {profile.isPending || categories.isPending || tags.isPending ? (
        <LoadingState label="读取身份、板块和标签中…" />
      ) : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {categories.isError ? <RequestError error={categories.error} /> : null}
      {tags.isError ? <RequestError error={tags.error} /> : null}
      <form
        className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit || !identity) return;
          create.mutate(
            { draft, tagIds, identityCode: identity.code },
            { onSuccess: (thread) => navigate(thread.id ? `/thread/${thread.id}` : '/') },
          );
        }}
      >
        <fieldset disabled={creating || profileWritePending} className="min-w-0 space-y-5">
          <CurrentIdentity
            client={client}
            identities={profile.data?.identities ?? []}
            identity={identity}
            anonymous={category?.isAlice?.value ?? false}
            disabled={creating || profileWritePending || !category || profile.isError}
          />
          <label className="block space-y-2 text-sm font-medium text-ink">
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
          <label className="block space-y-2 text-sm font-medium text-ink">
            <span>标题（选填）</span>
            <input
              className={inputClass}
              value={title}
              onChange={(event) => updateDraft({ title: event.target.value })}
            />
          </label>
          <fieldset className="space-y-2">
            <legend className="text-sm">标签（最多 3 个，可不选）</legend>
            <div className="flex flex-wrap gap-3">
              {tags.data?.map((tag) => (
                <label
                  key={tag.id}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs transition-colors has-[:checked]:border-brand/40 has-[:checked]:bg-brand-soft has-[:checked]:text-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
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
          {!saved && <p role="alert">草稿无法保存到本机。</p>}
          <div className="flex justify-end border-t border-line pt-4">
            <Button type="button" onClick={() => updateDraft(emptyThreadDraft)}>
              丢弃草稿
            </Button>
            <Button type="submit" variant="primary" disabled={!canSubmit}>
              {creating ? '正在发送…' : '发布主题'}
            </Button>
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

  return (
    <section
      id="reply-composer"
      className="scroll-mt-20 space-y-4 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5"
    >
      <header className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink">
          <PencilLine size={18} className="text-brand" aria-hidden="true" />
          回复主题
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="!size-8 !p-0"
          aria-label="关闭回复编辑器"
          disabled={create.isPending}
          onClick={onClose}
        >
          <X size={17} aria-hidden="true" />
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
        <span>
          本主题使用过的身份：{identities.data?.map((item) => item.code).join('，') || '暂无记录'}
        </span>
        <Button
          type="button"
          size="sm"
          disabled={identities.isFetching}
          onClick={() => void identities.refetch()}
        >
          {identities.isFetching ? '读取中…' : '刷新身份历史'}
        </Button>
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
            <div className="space-y-2 rounded-lg bg-surface-muted p-3 text-sm">
              <p>
                引用第 {replyTo.floor} 楼 · {replyTo.identityName}
              </p>
              <p className="line-clamp-3 whitespace-pre-wrap">{replyTo.preview}</p>
              <Button type="button" size="sm" onClick={() => onSelectReply(null)}>
                取消引用
              </Button>
            </div>
          ) : null}
          <ContentEditor content={content} onChange={onContentChange} />
          {!saved && <p role="alert">草稿无法保存到本机。</p>}
          {thread.isReadOnly ? <p className="text-sm text-ink-muted">本主题帖禁止回复。</p> : null}
          <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4">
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
            <Button type="button" onClick={onClose}>
              关闭
            </Button>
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
  const lookup = usePostLookup(client);

  return (
    <div className="space-y-3">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!disabled && !lookup.isPending && floor) lookup.mutate({ threadId, floor });
        }}
      >
        <fieldset
          disabled={disabled || lookup.isPending}
          className="flex flex-wrap items-end gap-3"
        >
          <label className="block space-y-1 text-sm">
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
        </fieldset>
      </form>
      {lookup.isError ? <RequestError error={lookup.error} /> : null}
      {lookup.data ? (
        <div className="space-y-2 rounded-lg bg-surface-muted p-3 text-sm">
          <p>
            第 {lookup.data.floor} 楼 · {lookup.data.identityName} · 回复编号 {lookup.data.id}
          </p>
          {lookup.data.status === model.PostStatus.POSTSTATUSKILLED ? (
            <p>此楼已被删除。</p>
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
  const options = identities.filter(
    (item) =>
      item.isActive ||
      (item.id && item.id !== '0' && item.status === model.IdentityStatus.IDENTITYSTATUSNORMAL),
  );
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
      {anonymous || options.length === 0 ? (
        <span>
          发帖身份：{identity ? (anonymous ? '匿名' : identity.code) : '尚无可用的当前身份'}
        </span>
      ) : (
        <label>
          发帖身份：
          <select
            value={identity?.id ?? ''}
            disabled={disabled || activate.isPending}
            onChange={(event) => {
              const selected = options.find((item) => item.id === event.target.value);
              if (selected && !selected.isActive) activate.mutate(selected);
            }}
          >
            {!identity && <option value="">选择身份</option>}
            {options.map((item) => (
              <option key={item.id} value={item.id}>
                {item.code}
              </option>
            ))}
          </select>
        </label>
      )}
      <Link to="/me">管理身份</Link>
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
      <label className="block space-y-1 text-sm">
        <span>正文</span>
        <textarea
          className={`${inputClass} min-h-48 resize-y font-normal`}
          placeholder="写下你的想法… 支持 Markdown"
          rows={8}
          value={content}
          onChange={(event) => onChange(event.target.value)}
          required
        />
      </label>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-expanded={preview}
        onClick={() => setPreview((value) => !value)}
      >
        <Eye size={14} aria-hidden="true" />
        {preview ? '收起预览' : '预览正文'}
      </Button>
      {preview ? (
        <div className="rounded-xl border border-line bg-surface-muted p-4">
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
