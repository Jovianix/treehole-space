import { useIsMutating } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { PostView, ThreadView, TreeHoleClient } from '@treehole/api';
import {
  Beer,
  Bell,
  Bookmark,
  Flag,
  Link2,
  LockKeyholeOpen,
  MoreHorizontal,
  Reply,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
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
import { composeActionClass } from './features/compose/compose-link';
import { SubscriptionPanel } from './features/notifications/subscription-panel';
import { RsaDecryptDialog } from './features/rsa/rsa-dialogs';
import { extractCiphertextCandidates } from './features/rsa/rsa-crypto';
import { buildThreadUrl } from './shared/links';
import { RequestError } from './shared/ui/async-state';
import { Button } from './shared/ui/button';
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

export function useThreadActions(client: TreeHoleClient, threadId: string) {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const favorite = useThreadFavorite(client, threadId);
  const report = usePutReport(client, threadId);
  const deletion = useDeleteThread(client, threadId, () =>
    navigate('/', { replace: true, state: { deletedThreadId: threadId } }),
  );

  async function reportThread() {
    const ok = await confirm({
      title: `举报主题 #${threadId}？`,
      description: '确认提交举报，处理结果由管理员判定。',
      confirmLabel: '举报',
      tone: 'dangerSolid',
    });
    if (ok) {
      deletion.reset();
      report.mutate({ target: model.ReportTarget.REPORTTARGETTHREAD, targetId: threadId });
    }
  }

  return {
    favorite,
    deletion,
    report,
    reportThread,
    toggleFavorite: (isFav: boolean) => favorite.mutate({ threadId, isFav: !isFav }),
  };
}

interface ThreadActionProps {
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
  readonly actions: ReturnType<typeof useThreadActions>;
  readonly disabled: boolean;
  readonly onReply: () => void;
  readonly replyExpanded: boolean;
}

export function ThreadInteractionControls({
  client,
  thread,
  actions,
  onReply,
  replyExpanded,
  disabled,
}: ThreadActionProps) {
  const { favorite, deletion, report } = actions;
  const confirm = useConfirm();
  const profile = useProfile(client);
  const interacting = useIsMutating({ mutationKey: ['thread-interaction', thread.id] }) > 0;
  const rate = useThreadRate(client, thread.id);
  const appreciation = useThreadAppreciation(client, thread.id);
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
          onClick={() => actions.toggleFavorite(thread.isFav)}
        >
          <Bookmark size={17} aria-hidden="true" fill={thread.isFav ? 'currentColor' : 'none'} />
        </IconActionButton>
      </section>
      <CopyLinkButton threadId={thread.id} />
      <MoreActions
        key={thread.id}
        target="主题"
        content={thread.content || thread.preview || ''}
        disabled={unavailable}
        reported={report.isSuccess}
        onReport={actions.reportThread}
      >
        {thread.canDelete && thread.raw ? (
          <IconActionButton
            label={deletion.isPending ? '删除中…' : '删除主题'}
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
            <Trash2 size={17} aria-hidden="true" />
          </IconActionButton>
        ) : null}
      </MoreActions>
      <ReplyButton
        label={thread.isReadOnly ? '本主题帖禁止回复' : '回复主题'}
        expanded={replyExpanded}
        disabled={unavailable || thread.isReadOnly}
        onReply={onReply}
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

export function ThreadFooter({
  client,
  thread,
  actions,
  disabled,
  onReply,
  replyExpanded,
}: ThreadActionProps) {
  const copyText = useCopyText();
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const { favorite, report } = actions;
  const favoriteLabel = thread.isFav ? '取消收藏' : '收藏';
  const reportLabel = report.isSuccess ? '已举报' : '举报';
  const actionClass = 'h-9 gap-1.5 px-2.5 sm:px-3';

  return (
    <footer aria-label="主题底部操作" className="border-t border-line pt-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            className={actionClass}
            aria-label="复制链接"
            title="复制链接"
            onClick={() => void copyText('链接', buildThreadUrl(thread.id))}
          >
            <Link2 size={17} aria-hidden="true" />
            <span className="hidden text-[13.5px] sm:inline">复制链接</span>
          </Button>
          <Button
            type="button"
            size="sm"
            className={cn(actionClass, 'aria-pressed:border-brand aria-pressed:text-brand')}
            aria-label={favoriteLabel}
            title={favoriteLabel}
            aria-pressed={thread.isFav}
            disabled={disabled}
            onClick={() => actions.toggleFavorite(thread.isFav)}
          >
            <Bookmark size={17} aria-hidden="true" fill={thread.isFav ? 'currentColor' : 'none'} />
            <span className="hidden text-[13.5px] sm:inline">{favoriteLabel}</span>
          </Button>
          <div className="relative">
            <Button
              type="button"
              size="sm"
              className={cn(actionClass, 'aria-expanded:border-brand aria-expanded:text-brand')}
              aria-label="订阅"
              title="订阅"
              aria-expanded={subscriptionOpen}
              aria-haspopup="dialog"
              disabled={disabled}
              onClick={() => setSubscriptionOpen(!subscriptionOpen)}
            >
              <Bell size={17} aria-hidden="true" />
              <span className="hidden text-[13.5px] sm:inline">订阅</span>
            </Button>
            {subscriptionOpen ? (
              <SubscriptionPanel
                client={client}
                threadId={thread.id}
                disabled={disabled}
                onClose={() => setSubscriptionOpen(false)}
              />
            ) : null}
          </div>
          <Button
            type="button"
            size="sm"
            className={actionClass}
            aria-label={reportLabel}
            title={reportLabel}
            disabled={disabled || report.isSuccess}
            onClick={actions.reportThread}
          >
            <Flag size={17} aria-hidden="true" />
            <span className="hidden text-[13.5px] sm:inline">{reportLabel}</span>
          </Button>
        </div>
        <button
          type="button"
          aria-label={thread.isReadOnly ? '本主题帖禁止回复' : '回复主题'}
          aria-expanded={replyExpanded}
          disabled={disabled || thread.isReadOnly}
          onClick={onReply}
          className={cn(composeActionClass, 'px-4 disabled:opacity-50')}
        >
          <Reply size={17} aria-hidden="true" />
          <span className="text-[13.5px] font-medium">回复</span>
        </button>
      </div>
      {report.isSuccess ? (
        <p role="status" className="mt-2 text-sm text-ink-muted">
          主题举报已提交。
        </p>
      ) : null}
      <MutationError error={favorite.error ?? report.error} />
    </footer>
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
      <MoreActions
        key={post.id}
        target="回复"
        content={post.content || post.preview || ''}
        disabled={unavailable}
        reported={report.isSuccess}
        onReport={async () => {
          const ok = await confirm({
            title: `举报第 ${post.floor} 楼？`,
            description: `回复 #${post.id}，处理结果由管理员判定。`,
            confirmLabel: '举报',
            tone: 'dangerSolid',
          });
          if (ok) {
            deletion.reset();
            report.mutate({ target: model.ReportTarget.REPORTTARGETPOST, targetId: post.id });
          }
        }}
      >
        {post.canDelete && post.raw ? (
          <IconActionButton
            label={deletion.isPending ? '删除中…' : '删除回复'}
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
            <Trash2 size={17} aria-hidden="true" />
          </IconActionButton>
        ) : null}
      </MoreActions>
      <ReplyButton
        label="回复此楼"
        expanded={replyExpanded}
        disabled={unavailable}
        onReply={onReply}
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

function MoreActions({
  target,
  content,
  disabled,
  reported,
  onReport,
  children,
}: {
  readonly target: '主题' | '回复';
  readonly content: string;
  readonly disabled: boolean;
  readonly reported: boolean;
  readonly onReport: () => void;
  readonly children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const [rsaOpen, setRsaOpen] = useState(false);

  if (!expanded) {
    return (
      <IconActionButton label={`${target}更多操作`} onClick={() => setExpanded(true)}>
        <MoreHorizontal size={17} aria-hidden="true" />
      </IconActionButton>
    );
  }

  return (
    <>
      {children}
      {extractCiphertextCandidates(content).length > 0 ? (
        <>
          <IconActionButton label="RSA 解密" onClick={() => setRsaOpen(true)}>
            <LockKeyholeOpen size={17} aria-hidden="true" />
          </IconActionButton>
          <RsaDecryptDialog open={rsaOpen} content={content} onClose={() => setRsaOpen(false)} />
        </>
      ) : null}
      <IconActionButton
        label={reported ? '已举报' : `举报${target}`}
        disabled={disabled || reported}
        onClick={onReport}
      >
        <Flag size={17} aria-hidden="true" fill={reported ? 'currentColor' : 'none'} />
      </IconActionButton>
    </>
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
  readonly tone?: ActionTone;
  readonly activeStyle?: 'filled' | 'appreciated';
  readonly count?: string;
  readonly disabled?: boolean;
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
        pressed && tone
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
