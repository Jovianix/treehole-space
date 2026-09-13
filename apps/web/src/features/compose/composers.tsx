import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  normalizePost,
  type IdentityView,
  type PostView,
  type ThreadView,
  type TreeHoleClient,
} from '@treehole/api';
import { model } from '@treehole/proto';

import { useProfile } from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { LoadingState, RequestError } from '../../shared/ui/async-state';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import {
  useComposeCategories,
  useComposeTags,
  useCreatePost,
  useCreateThread,
  usePostLookup,
  useThreadIdentities,
} from './compose-data';

const inputClass = 'w-full rounded-lg border border-line bg-surface px-3 py-2 text-ink';

export function NewThreadPage({ client }: { readonly client: TreeHoleClient }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [categoryId, setCategoryId] = useState(params.get('category') ?? '');
  const [tagIds, setTagIds] = useState<string[]>([]);
  const profile = useProfile(client);
  const categories = useComposeCategories(client);
  const tags = useComposeTags(client);
  const create = useCreateThread(client);
  const identity = profile.data?.identities.find((item) => item.isActive);
  const availableCategories = categories.data?.filter(isCategoryOpen) ?? [];
  const category = availableCategories.find((item) => String(item.model?.id) === categoryId);

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold text-ink">新建主题</h2>
      <Link to="/">返回时间线</Link>
      {profile.isPending || categories.isPending || tags.isPending ? (
        <LoadingState label="读取身份、板块和标签中…" />
      ) : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {categories.isError ? <RequestError error={categories.error} /> : null}
      {tags.isError ? <RequestError error={tags.error} /> : null}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (create.isPending || !identity || !category || !content) return;
          create.mutate(
            { title, content, categoryId, tagIds, identityCode: identity.code },
            { onSuccess: (result) => navigate(`/thread/${String(result.response.model?.id)}`) },
          );
        }}
      >
        <fieldset disabled={create.isPending} className="min-w-0 space-y-4">
          <CurrentIdentity identity={identity} anonymous={category?.isAlice?.value ?? false} />
          <label className="block space-y-1 text-sm">
            <span>板块</span>
            <select
              className={inputClass}
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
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
          <label className="block space-y-1 text-sm">
            <span>标题（选填）</span>
            <input
              className={inputClass}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <fieldset className="space-y-2">
            <legend className="text-sm">标签（最多 3 个，可不选）</legend>
            <div className="flex flex-wrap gap-3">
              {tags.data?.map((tag) => (
                <label key={tag.id} className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={tagIds.includes(tag.id)}
                    disabled={!tagIds.includes(tag.id) && tagIds.length >= 3}
                    onChange={(event) =>
                      setTagIds((current) =>
                        event.target.checked
                          ? [...current, tag.id]
                          : current.filter((id) => id !== tag.id),
                      )
                    }
                  />
                  {tag.name}
                </label>
              ))}
            </div>
          </fieldset>
          <ContentEditor content={content} onChange={setContent} />
          <Button
            type="submit"
            variant="primary"
            disabled={create.isPending || !identity || profile.isError || !category || !content}
          >
            {create.isPending ? '正在发送…' : '发布主题'}
          </Button>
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
  readonly replyTo: PostView | null;
  readonly onSelectReply: (post: PostView | null) => void;
  readonly onClose: () => void;
  readonly onSent: (post: PostView) => void;
  readonly onPendingChange: (pending: boolean) => void;
}

export function ReplyComposer({
  disabled = false,
  client,
  thread,
  replyTo,
  onSelectReply,
  onClose,
  onSent,
  onPendingChange,
}: ReplyComposerProps) {
  const [content, setContent] = useState('');
  const profile = useProfile(client);
  const identities = useThreadIdentities(client, thread.id);
  const create = useCreatePost(client, thread.id);
  const identity = profile.data?.identities.find((item) => item.isActive);

  useEffect(() => {
    onPendingChange(create.isPending);
  }, [create.isPending, onPendingChange]);

  useEffect(() => () => onPendingChange(false), [onPendingChange]);

  return (
    <section
      id="reply-composer"
      className="scroll-mt-20 space-y-4 rounded-xl border border-line bg-surface p-4"
    >
      <h3 className="text-lg font-semibold text-ink">回复主题 #{thread.id}</h3>
      {profile.isPending ? <LoadingState label="读取当前身份中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      <CurrentIdentity identity={identity} anonymous={thread.isAlice} />
      <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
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
        client={client}
        threadId={thread.id}
        disabled={create.isPending || disabled}
        onSelect={onSelectReply}
      />
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (disabled || create.isPending || !identity || !content || thread.isReadOnly) return;
          create.mutate(
            {
              content,
              identityCode: identity.code,
              ...(replyTo ? { replyToPostId: replyTo.id } : {}),
            },
            { onSuccess: (result) => onSent(normalizePost(result.response)) },
          );
        }}
      >
        <fieldset disabled={create.isPending || disabled} className="min-w-0 space-y-4">
          {replyTo ? (
            <div className="space-y-2 rounded-lg bg-surface-muted p-3 text-sm">
              <p>
                引用第 {replyTo.floor} 楼 · {replyTo.identityName}
              </p>
              <p className="line-clamp-3 whitespace-pre-wrap">
                {replyTo.preview || replyTo.content}
              </p>
              <Button type="button" size="sm" onClick={() => onSelectReply(null)}>
                取消引用
              </Button>
            </div>
          ) : null}
          <ContentEditor content={content} onChange={setContent} />
          {thread.isReadOnly ? <p className="text-sm text-ink-muted">本主题帖禁止回复。</p> : null}
          <div className="flex gap-3">
            <Button
              type="submit"
              variant="primary"
              disabled={
                create.isPending || !identity || profile.isError || !content || thread.isReadOnly
              }
            >
              {create.isPending ? '正在发送…' : '发送回复'}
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
  client,
  threadId,
  disabled,
  onSelect,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly disabled: boolean;
  readonly onSelect: (post: PostView) => void;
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
            <MarkdownContent content={lookup.data.content || lookup.data.preview} />
          )}
          <Button
            type="button"
            size="sm"
            disabled={disabled || lookup.data.status === model.PostStatus.POSTSTATUSKILLED}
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
  identity,
  anonymous,
}: {
  readonly identity: IdentityView | undefined;
  readonly anonymous?: boolean;
}) {
  return (
    <p className="text-sm text-ink-muted">
      发帖身份：{identity ? (anonymous ? '匿名' : identity.code) : '尚无可用的当前身份'}
      {' · '}
      <Link to="/me">管理身份</Link>
    </p>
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
          className={inputClass}
          rows={8}
          value={content}
          onChange={(event) => onChange(event.target.value)}
          required
        />
      </label>
      <Button
        type="button"
        size="sm"
        aria-expanded={preview}
        onClick={() => setPreview((value) => !value)}
      >
        {preview ? '收起预览' : '预览正文'}
      </Button>
      {preview ? (
        <div className="rounded-lg border border-line p-3">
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
