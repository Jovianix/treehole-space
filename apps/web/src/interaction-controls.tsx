import { useIsMutating } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { PostView, ThreadView, TreeHoleClient } from '@treehole/api';
import { Beer, Bookmark, ThumbsDown, ThumbsUp } from 'lucide-react';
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

/**
 * Detail-view actions keep each interaction's count next to its icon so the
 * value and the operation remain one control.
 */
export function ThreadInteractionControls({
  client,
  thread,
  disabled = false,
}: {
  readonly client: TreeHoleClient;
  readonly thread: ThreadView;
  readonly disabled?: boolean;
}) {
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const [rsaOpen, setRsaOpen] = useState(false);
  async function copyText(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast(label + '已复制。');
    } catch {
      toast('复制失败，请检查浏览器剪贴板权限。');
    }
  }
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
    <div className="flex flex-wrap items-center justify-end gap-2">
      <section aria-label="主题互动" className="flex items-center gap-1">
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
          label={thread.isFav ? '取消收藏' : '收藏'}
          pressed={thread.isFav}
          tone="favorite"
          disabled={unavailable}
          onClick={() => favorite.mutate({ threadId: thread.id, isFav: !thread.isFav })}
        >
          <Bookmark size={17} aria-hidden="true" fill={thread.isFav ? 'currentColor' : 'none'} />
        </IconActionButton>
        <IconActionButton
          label={thread.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'}
          pressed={thread.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={thread.appreciationCount}
          disabled={unavailable || thread.isAppreciated || noFish}
          onClick={async () => {
            const ok = await confirm({
              title: '感谢楼主',
              description: '将花费 1 个小鱼干，确定继续吗？',
              confirmLabel: '确定感谢',
            });
            if (ok) appreciation.mutate({ threadId: thread.id });
          }}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
      </section>
      <ActionMenu label="主题更多操作">
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={!thread.content || thread.status === model.ThreadStatus.THREADSTATUSHIDE}
          onClick={() => void copyText('正文', thread.content)}
        >
          复制正文
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={!thread.id}
          onClick={() => void copyText('链接', buildThreadUrl(thread.id))}
        >
          复制链接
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
  disabled = false,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly post: PostView;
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
    <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
      <section aria-label={`第 ${post.floor || '未知'} 楼互动`} className="flex items-center gap-1">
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
          label={post.isAppreciated ? '已感谢' : '感谢（1 小鱼干）'}
          pressed={post.isAppreciated}
          tone="appreciate"
          activeStyle="appreciated"
          count={post.appreciationCount}
          disabled={unavailable || post.isAppreciated || noFish}
          onClick={async () => {
            const ok = await confirm({
              title: '感谢层主',
              description: '将花费 1 个小鱼干，确定继续吗？',
              confirmLabel: '确定感谢',
            });
            if (ok) appreciation.mutate({ postId: post.id });
          }}
        >
          <Beer size={17} aria-hidden="true" fill="none" />
        </IconActionButton>
      </section>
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
        count === undefined ? 'size-8' : 'gap-1 px-1.5',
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
