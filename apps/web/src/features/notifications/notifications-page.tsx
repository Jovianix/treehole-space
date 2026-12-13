import { Bell, CheckCheck, Check, RefreshCw, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsMutating, useMutation } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { NotificationView, SystemMessageView, TreeHoleClient } from '@treehole/api';

import {
  flattenNotificationPages,
  useNotifications,
  useUnreadNotificationCount,
} from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { ToggleField } from '../../shared/ui/form-controls';
import { cn } from '../../shared/lib/cn';
import {
  EmptyState,
  LoadMoreButton,
  LoadingState,
  RequestError,
} from '../../shared/ui/async-state';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import { formatDateTime, formatRelativeTime } from '../../shared/date';
import { useMarkAllNotificationsRead, useMarkNotificationRead } from './notification-data';

export function NotificationsPage({ client }: { readonly client: TreeHoleClient }) {
  const navigate = useNavigate();
  const confirm = useConfirm();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [message, setMessage] = useState<SystemMessageView | null>(null);
  const query = useNotifications(client, onlyUnread);
  const unread = useUnreadNotificationCount(client);
  const mark = useMarkNotificationRead(client);
  const markAll = useMarkAllNotificationsRead(client);
  const writing = useIsMutating({ mutationKey: ['notification-read'] }) > 0;
  const opening = useMutation({
    mutationFn: async ({ threadId, floor }: { threadId: string; floor?: string }) => {
      await client.getThread(threadId);
      return `/thread/${threadId}${floor && floor !== '0' ? `?floor=${floor}` : ''}`;
    },
    onSuccess: (url) => navigate(url),
  });
  const notifications = flattenNotificationPages(query.data);
  const busy = writing || opening.isPending;

  const openNotification = (notification: NotificationView) => {
    if (busy) return;
    const source = notification.source;
    if (source.kind === 'system') setMessage(source.message);
    else if (source.kind === 'thread' && source.thread.id)
      opening.mutate({ threadId: source.thread.id });
    else if (source.kind === 'post' && source.post.threadId)
      opening.mutate({ threadId: source.post.threadId, floor: notification.targetId });
    markAll.reset();
    mark.mutate(notification.raw);
  };

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <div>
          <h2 className="m-0 hidden text-[22px] font-semibold tracking-tight text-ink lg:block">
            通知
          </h2>
          <p className="mt-1 text-[13px] text-ink-muted lg:mt-1">你的回复、关注和社区消息</p>
        </div>
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-subtle">
          {unread.data ?? '…'} 条未读
        </span>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line pb-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="刷新通知与未读数"
            disabled={busy || query.isFetching || unread.isFetching}
            onClick={() => {
              void query.refetch();
              void unread.refetch();
            }}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
          >
            <RefreshCw size={13} aria-hidden="true" />
            刷新
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              const ok = await confirm({
                title: '全部标为已读？',
                description: '所有未读通知都会变为已读。',
                confirmLabel: '全部已读',
              });
              if (ok) {
                mark.reset();
                markAll.mutate();
              }
            }}
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
          >
            <CheckCheck size={13} aria-hidden="true" />
            全部已读
          </button>
        </div>
        <ToggleField
          label="仅显示未读"
          checked={onlyUnread}
          disabled={busy}
          onChange={setOnlyUnread}
        />
      </div>

      {writing ? <LoadingState label="更新已读状态并读取结果中…" /> : null}
      {opening.isPending ? <LoadingState label="读取通知指向的主题中…" /> : null}
      {mark.isSuccess || markAll.isSuccess ? (
        <p role="status" className="m-0 text-xs leading-5 text-ink-muted">
          已读操作成功。
          {query.isError || unread.isError
            ? '部分读回失败，可刷新确认。'
            : '列表和未读数已重新读取。'}
        </p>
      ) : null}
      {mark.isError ? <RequestError error={mark.error} /> : null}
      {markAll.isError ? <RequestError error={markAll.error} /> : null}
      {opening.isError ? <RequestError error={opening.error} /> : null}
      {unread.isError ? <RequestError error={unread.error} /> : null}
      {message ? <SystemMessageDetails message={message} onClose={() => setMessage(null)} /> : null}
      {query.isPending ? <LoadingState label="加载通知中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && notifications.length === 0 ? (
        <EmptyState label="暂无通知。" />
      ) : null}

      <ul className="m-0 list-none divide-y divide-line border-y border-line p-0">
        {notifications.map((notification) => (
          <li
            key={notification.id}
            className="relative py-3.5 transition-colors hover:bg-surface-muted/40"
          >
            {notification.source.kind !== 'unknown' ? (
              <button
                type="button"
                aria-label={`打开通知：${notificationLabel(notification)}`}
                disabled={busy}
                onClick={() => openNotification(notification)}
                className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand disabled:cursor-not-allowed"
              />
            ) : null}
            <div className="pointer-events-none flex items-start gap-3">
              <span
                className={cn(
                  'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md',
                  notification.hasRead
                    ? 'bg-surface-muted text-ink-subtle'
                    : 'bg-brand-soft text-brand',
                )}
              >
                {notification.type === model.NotificationType.SYSTEM ? (
                  <Bell size={15} aria-hidden="true" />
                ) : (
                  <MessageCircle size={15} aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <header className="flex items-baseline justify-between gap-3">
                  <h3 className="m-0 min-w-0 truncate text-[14px] font-semibold text-ink">
                    {notificationLabel(notification)}
                  </h3>
                  <time
                    className="shrink-0 text-[11.5px] tabular-nums text-ink-subtle"
                    dateTime={notification.updatedAt || undefined}
                    title={formatDateTime(notification.updatedAt)}
                  >
                    {formatRelativeTime(notification.updatedAt)}
                  </time>
                </header>
                <p className="mt-0.5 font-mono text-[11.5px] tabular-nums text-ink-subtle">
                  {notification.count} 条
                </p>
                <div className="mt-1">
                  <NotificationPreview notification={notification} />
                </div>
              </div>
              {!notification.hasRead ? (
                <button
                  type="button"
                  aria-label="标为已读"
                  title="标为已读"
                  disabled={busy}
                  onClick={() => {
                    markAll.reset();
                    mark.mutate(notification.raw);
                  }}
                  className="pointer-events-auto relative z-20 -mr-1 mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
                >
                  <Check size={15} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <LoadMoreButton
        hasNextPage={query.hasNextPage && !busy}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={!busy && notifications.length > 0}
        label="加载更多通知"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

function notificationLabel(notification: NotificationView): string {
  if (notification.source.kind === 'unknown') return '未知通知';
  if (notification.type === model.NotificationType.POSTREPLIED) return '你的回帖被回复';
  if (notification.type === model.NotificationType.SYSTEM) return '系统消息';
  return '你关注的主题帖有新跟帖';
}

function NotificationPreview({ notification }: { readonly notification: NotificationView }) {
  const source = notification.source;
  if (source.kind === 'thread')
    return (
      <div className="text-[13px] leading-6 text-ink-muted">
        <p className="m-0">
          主题 #{source.thread.id} · {source.thread.title}
        </p>
        <p className="mt-0.5 line-clamp-2 whitespace-pre-wrap break-words">
          {source.thread.preview || source.thread.content}
        </p>
      </div>
    );
  if (source.kind === 'post')
    return (
      <div className="text-[13px] leading-6 text-ink-muted">
        <p className="m-0">
          主题 #{source.post.threadId} · 你的第 {source.post.floor} 楼
          {notification.targetId !== '0' ? ` · 前往第 ${notification.targetId} 楼` : ''}
        </p>
        <p className="mt-0.5 line-clamp-2 whitespace-pre-wrap">
          {source.post.status === model.PostStatus.POSTSTATUSKILLED
            ? '此楼已被删除。'
            : source.post.preview || source.post.content}
        </p>
      </div>
    );
  return (
    <p className="m-0 text-[13px] leading-6 text-ink-muted">
      {notification.message || (source.kind === 'unknown' ? source.reason : '没有通知摘要。')}
    </p>
  );
}

function SystemMessageDetails({
  message,
  onClose,
}: {
  readonly message: SystemMessageView;
  readonly onClose: () => void;
}) {
  return (
    <section
      aria-label="系统消息详情"
      className="space-y-3 rounded-xl border border-line bg-surface p-4"
    >
      <header className="flex items-start justify-between gap-3">
        <h3 className="m-0 min-w-0 text-[15px] font-semibold text-ink">
          {message.title || '系统消息'}
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="!size-7 !p-0"
          aria-label="关闭系统消息"
          onClick={onClose}
        >
          <X size={16} aria-hidden="true" />
        </Button>
      </header>
      <p className="m-0 text-[11.5px] tabular-nums text-ink-subtle">
        {formatDateTime(message.createdAt)}
      </p>
      <MarkdownContent content={message.body} />
      {message.fromThread ? (
        <div className="text-[13px] leading-6 text-ink-muted">
          <p className="m-0">
            来源主题 #{message.fromThread.id} · {message.fromThread.title}
          </p>
          <p className="line-clamp-2">{message.fromThread.preview}</p>
        </div>
      ) : null}
      {message.fromPost ? (
        <div className="text-[13px] leading-6 text-ink-muted">
          <p className="m-0">
            来源回复：主题 #{message.fromPost.threadId} · 第 {message.fromPost.floor} 楼
          </p>
          <p className="line-clamp-2">
            {message.fromPost.status === model.PostStatus.POSTSTATUSKILLED
              ? '此楼已被删除。'
              : message.fromPost.preview}
          </p>
        </div>
      ) : null}
      <Button type="button" variant="ghost" size="sm" onClick={onClose}>
        关闭消息
      </Button>
    </section>
  );
}
