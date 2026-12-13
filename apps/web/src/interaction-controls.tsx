import { useIsMutating } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { PostView, ThreadView, TreeHoleClient } from '@treehole/api';
import { Beer, Bookmark, Link2, Reply, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { useProfile } from './forum-data';
import {
  usePostAppreciation,
  usePostRate,
  useThreadAppreciation,
  useThreadFavorite,
  useThreadRate,
} from './forum-mutations';
import { cn } from './shared/lib/cn';
import { RsaDecryptDialog } from './features/rsa/rsa-dialogs';
import { extractCiphertextCandidates } from './features/rsa/rsa-crypto';
import { buildThreadUrl } from './shared/links';
import { RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
import { ActionMenu } from './shared/ui/action-menu';
import { useConfirm } from './shared/ui/confirm-sheet';
import { useToast } from './shared/ui/toast';
import {
  useDeletePost,
  useDeleteThread,
  usePutReport,
} from './features/moderation/moderation-data';

function useCopyText() {
  const toast = useToast();
  return async (label: string, text: string) => {
    // The LAN dev server runs over HTTP, where the Clipboard API is unavailable.
    if (!window.isSecureContext) {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      toast(copied ? label + '已复制。' : '复制失败，请检查浏览器剪贴板权限。');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast(label + '已复制。');
    } catch {
      toast('复制失败，请检查浏览器剪贴板权限。');
    }
  };
}

/**
 * Detail-view actions keep each interaction's count next to its icon so the
 * value and the operation remain one control.
 */
export function ThreadInteractionControls({
  client,
  thread,
  onReply,
  replyExpanded,
  subscriptionOpen,
  onToggleSubscription,
  disabled = false,
}: {
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
  readonly onReply: () => void;
  readonly replyExpanded: boolean;
  readonly subscriptionOpen: boolean;
  readonly onToggleSubscription: () => void;
  readonly disabled?: boolean;
}) {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const [rsaOpen, setRsaOpen] = useState(false);
  const profile = useProfile(client);
  const interacting = useIsMutating({ mutationKey: ['thread-interaction', thread.id] }) > 0;
  const rate = useThreadRate(client, thread.id);
  const favorite = useThreadFavorite(client, thread.id);
  const appreciation = useThreadAppreciation(client, thread.id);
  const deletion = useDeleteThread(client, thread.id, () =>
    navigate('/', { replace: true, state: { deletedThreadId: thread.id } }),
  );
  const report = usePutReport(client, thread.id);
  const unavailable =
    !thread.id ||
    disabled ||
    interacting ||
    rate.isPending ||
    favorite.isPending ||
    appreciation.isPending ||
    deletion.isPending ||
    report.isPending;
  const noFish = profile.data === undefined || profile.isError || profile.data.fishCount < 1;

  return (
    <div className="ml-auto flex flex-wrap items-center justify-end gap-0.5 sm:gap-2">
      <section aria-label="主题互动" className="flex items-center gap-0.5 sm:gap-2">
        <IconActionButton
          label={thread.isLike ? '取消点赞' : '点赞'}
          pressed={thread.isLike}
          tone="like"
          count={thread.likeCount}
          disabled={unavailable}
          onClick={() =>
            rate.mutate({
              threadId: thread.id,
              current: thread,
              button: model.RateType.RATETYPELIKE,
            })
          }
        >
          <ThumbsUp size={17} aria-hidden="true" fill={thread.isLike ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isHate ? '取消点踩' : '点踩'}
          pressed={thread.isHate}
          tone="hate"
          count={thread.hateCount}
          disabled={unavailable || (thread.disableHate && !thread.isHate)}
          onClick={() =>
            rate.mutate({
              threadId: thread.id,
              current: thread,
              button: model.RateType.RATETYPEHATE,
            })
          }
        >
          <ThumbsDown size={17} aria-hidden="true" fill={thread.isHate ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isAppreciated ? '已打赏' : '打赏（1 小鱼干）'}
          pressed={thread.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={thread.appreciationCount}
          disabled={unavailable || thread.isAppreciated || noFish}
          onClick={async () => {
            const ok = await confirm({
              title: '打赏楼主',
              description: '将花费 1 个小鱼干，确定继续吗？',
              confirmLabel: '确定打赏',
            });
            if (ok) appreciation.mutate({ threadId: thread.id });
          }}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
        <IconActionButton
          label={thread.isFav ? '取消收藏' : '收藏'}
          pressed={thread.isFav}
          tone="favorite"
          disabled={unavailable}
          onClick={() => favorite.mutate({ threadId: thread.id, isFav: !thread.isFav })}
        >
          <Bookmark size={17} aria-hidden="true" fill={thread.isFav ? 'currentColor' : 'none'} />
        </IconActionButton>
      </section>
      <CopyLinkButton threadId={thread.id} />
      <ActionMenu label="主题更多操作">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          aria-expanded={subscriptionOpen}
          disabled={unavailable}
          onClick={onToggleSubscription}
        >
          订阅设置
        </Button>
        {thread.canDelete && thread.raw ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="text-danger hover:text-danger"
            disabled={unavailable}
            onClick={async () => {
              if (!thread.raw) return;
              const ok = await confirm({
                title: `删除主题 #${thread.id}？`,
                description: '此操作将不可恢复。',
                confirmLabel: '删除',
                tone: 'danger',
              });
              if (ok) {
                report.reset();
                deletion.mutate(thread.raw);
              }
            }}
          >
            {deletion.isPending ? '删除中…' : '删除主题'}
          </Button>
        ) : null}
        {extractCiphertextCandidates(thread.content || thread.preview || '').length > 0 ? (
          <Button type="button" size="sm" variant="ghost" onClick={() => setRsaOpen(true)}>
            RSA 解密
          </Button>
        ) : null}
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={unavailable || report.isSuccess}
          onClick={async () => {
            const ok = await confirm({
              title: `举报主题 #${thread.id}？`,
              description: '确认提交举报，处理结果由管理员判定。',
              confirmLabel: '举报',
            });
            if (ok) {
              deletion.reset();
              report.mutate({ target: model.ReportTarget.REPORTTARGETTHREAD, targetId: thread.id });
            }
          }}
        >
          {report.isPending ? '提交中…' : report.isSuccess ? '已举报' : '举报主题'}
        </Button>
      </ActionMenu>
      <ReplyButton
        label={thread.isReadOnly ? '本主题帖禁止回复' : '回复主题'}
        expanded={replyExpanded}
        disabled={unavailable || thread.isReadOnly}
        onReply={onReply}
      />
      <RsaDecryptDialog
        open={rsaOpen}
        content={thread.content || thread.preview || ''}
        onClose={() => setRsaOpen(false)}
      />
      {report.isSuccess ? (
        <p role="status" className="w-full text-sm text-ink-muted">
          主题举报已提交。
        </p>
      ) : null}
      {report.isError ? (
        <p role="status" className="w-full text-sm text-ink-muted">
          未收到举报成功确认。
        </p>
      ) : null}
      <MutationError
        error={deletion.error ?? report.error ?? rate.error ?? favorite.error ?? appreciation.error}
      />
    </div>
  );
}

export function PostInteractionControls({
  client,
  threadId,
  post,
  onReply,
  replyExpanded,
  disabled = false,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly post: PostView;
  readonly onReply?: () => void;
  readonly replyExpanded: boolean;
  readonly disabled?: boolean;
}) {
  const profile = useProfile(client);
  const confirm = useConfirm();
  const [rsaOpen, setRsaOpen] = useState(false);
  const interacting = useIsMutating({ mutationKey: ['thread-interaction', threadId] }) > 0;
  const rate = usePostRate(client, threadId);
  const appreciation = usePostAppreciation(client, threadId);
  const deletion = useDeletePost(client, threadId);
  const report = usePutReport(client, threadId);
  const unavailable =
    !post.id ||
    disabled ||
    interacting ||
    rate.isPending ||
    appreciation.isPending ||
    deletion.isPending ||
    report.isPending;
  const noFish = profile.data === undefined || profile.data.fishCount < 1;

  return (
    <div className="flex w-full flex-wrap items-center justify-end gap-0.5 sm:gap-2">
      <section
        aria-label={`第 ${post.floor || '未知'} 楼互动`}
        className="flex items-center gap-0.5 sm:gap-2"
      >
        <IconActionButton
          label={post.isLike ? '取消点赞' : '点赞'}
          pressed={post.isLike}
          tone="like"
          count={post.likeCount}
          disabled={unavailable}
          onClick={() =>
            rate.mutate({
              postId: post.id,
              current: post,
              button: model.RateType.RATETYPELIKE,
            })
          }
        >
          <ThumbsUp size={17} aria-hidden="true" fill={post.isLike ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={post.isHate ? '取消点踩' : '点踩'}
          pressed={post.isHate}
          tone="hate"
          count={post.hateCount}
          disabled={unavailable || (post.disableHate && !post.isHate)}
          onClick={() =>
            rate.mutate({
              postId: post.id,
              current: post,
              button: model.RateType.RATETYPEHATE,
            })
          }
        >
          <ThumbsDown size={17} aria-hidden="true" fill={post.isHate ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={post.isAppreciated ? '已打赏' : '打赏（1 小鱼干）'}
          pressed={post.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={post.appreciationCount}
          disabled={unavailable || post.isAppreciated || noFish}
          onClick={async () => {
            const ok = await confirm({
              title: '打赏层主',
              description: '将花费 1 个小鱼干，确定继续吗？',
              confirmLabel: '确定打赏',
            });
            if (ok) appreciation.mutate({ postId: post.id });
          }}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
      </section>
      <CopyLinkButton threadId={threadId} floor={Number(post.floor)} />
      <ActionMenu label="回复更多操作">
        {post.canDelete && post.raw ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="text-danger hover:text-danger"
            disabled={unavailable}
            onClick={async () => {
              if (!post.raw) return;
              const ok = await confirm({
                title: `删除第 ${post.floor} 楼？`,
                description: `回复 #${post.id}，此操作将不可恢复。`,
                confirmLabel: '删除',
                tone: 'danger',
              });
              if (ok) {
                report.reset();
                deletion.mutate(post.raw);
              }
            }}
          >
            {deletion.isPending ? '删除中…' : '删除回复'}
          </Button>
        ) : null}
        {extractCiphertextCandidates(post.content || post.preview || '').length > 0 ? (
          <Button type="button" size="sm" variant="ghost" onClick={() => setRsaOpen(true)}>
            RSA 解密
          </Button>
        ) : null}
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={unavailable || report.isSuccess}
          onClick={async () => {
            const ok = await confirm({
              title: `举报第 ${post.floor} 楼？`,
              description: `回复 #${post.id}，处理结果由管理员判定。`,
              confirmLabel: '举报',
            });
            if (ok) {
              deletion.reset();
              report.mutate({ target: model.ReportTarget.REPORTTARGETPOST, targetId: post.id });
            }
          }}
        >
          {report.isPending ? '提交中…' : report.isSuccess ? '已举报' : '举报回复'}
        </Button>
      </ActionMenu>
      <ReplyButton
        label="回复此楼"
        expanded={replyExpanded}
        disabled={unavailable}
        onReply={onReply}
      />
      <RsaDecryptDialog
        open={rsaOpen}
        content={post.content || post.preview || ''}
        onClose={() => setRsaOpen(false)}
      />
      {report.isSuccess ? (
        <p role="status" className="w-full text-sm text-ink-muted">
          第 {post.floor} 楼的举报已提交。
        </p>
      ) : null}
      {report.isError ? (
        <p role="status" className="w-full text-sm text-ink-muted">
          未收到举报成功确认。
        </p>
      ) : null}
      <MutationError error={deletion.error ?? report.error ?? rate.error ?? appreciation.error} />
    </div>
  );
}

function CopyLinkButton({ threadId, floor }: { readonly threadId: string; readonly floor?: number }) {
  const copyText = useCopyText();
  const label = floor === undefined ? '链接' : '本层链接';
  return (
    <button
      type="button"
      aria-label={`复制${label}`}
      title={`复制${label}`}
      disabled={!threadId}
      onClick={() => void copyText(label, buildThreadUrl(threadId, floor))}
      className="inline-flex size-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <Link2 size={19} aria-hidden="true" />
    </button>
  );
}

function ReplyButton({
  label,
  expanded,
  disabled,
  onReply,
}: {
  readonly label: string;
  readonly expanded: boolean;
  readonly disabled?: boolean;
  readonly onReply?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-expanded={expanded}
      disabled={disabled || !onReply}
      onClick={onReply}
      className="inline-flex h-8 items-center justify-center gap-1 rounded-full px-1.5 text-ink-muted transition-colors max-[360px]:px-0.5 hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50 aria-expanded:bg-brand-soft aria-expanded:text-brand"
    >
      <Reply size={18} aria-hidden="true" />
      <span className="text-sm font-medium">回复</span>
    </button>
  );
}

type ActionTone = 'like' | 'hate' | 'favorite' | 'appreciate';

function IconActionButton({
  label,
  pressed,
  tone,
  activeStyle = 'filled',
  count,
  disabled,
  onClick,
  children,
}: {
  readonly label: string;
  readonly pressed?: boolean;
  readonly tone: ActionTone;
  readonly activeStyle?: 'filled' | 'appreciated';
  readonly count?: string;
  readonly disabled: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
}) {
  const toneClasses: Record<ActionTone, string> = {
    like: 'text-like hover:text-like',
    hate: 'text-hate hover:text-hate',
    favorite: 'text-brand hover:text-brand-strong',
    appreciate: 'text-appreciate hover:text-appreciate',
  };

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex min-h-8 items-center justify-center rounded-full text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-brand/40 disabled:pointer-events-none disabled:opacity-50',
        count === undefined ? 'size-8' : 'gap-1 px-1.5 max-[360px]:px-0.5',
        pressed
          ? activeStyle === 'appreciated'
            ? 'text-appreciate opacity-60'
            : toneClasses[tone]
          : 'hover:text-ink',
      )}
    >
      {children}
      {count !== undefined ? <span className="text-xs tabular-nums">{count}</span> : null}
    </button>
  );
}

function MutationError({ error }: { readonly error: Error | null }) {
  return error ? <RequestError error={error} /> : null;
}
