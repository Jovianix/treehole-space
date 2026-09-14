import { Bell, CheckCheck, Check, RefreshCw, ArrowUpRight, MessageCircle, X } from 'lucide-react';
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
import { ToggleField } from '../../shared/ui/form-controls';
import { cn } from '../../shared/lib/cn';
import {
  EmptyState,
  LoadMoreButton,
  LoadingState,
  RequestError,
} from '../../shared/ui/async-state';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import { formatDateTime } from '../../shared/date';
import { useMarkAllNotificationsRead, useMarkNotificationRead } from './notification-data';

export function NotificationsPage({ client }: { readonly client: TreeHoleClient }) {
  const navigate = useNavigate();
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
    retry: false,
    onSuccess: (url) => navigate(url),
  });
  const notifications = flattenNotificationPages(query.data);
  const busy = writing || opening.isPending;

  const openNotification = (notification: NotificationView) => {
    if (busy) return;
    const source = notification.source;
    if (source?.kind === 'system') setMessage(source.message);
    else if (source?.kind === 'thread') opening.mutate({ threadId: source.thread.id });
    else if (source?.kind === 'post')
      opening.mutate({ threadId: source.post.threadId, floor: notification.targetId });
    if (notification.raw) {
      markAll.reset();
      mark.mutate(notification.raw);
    }
  };

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink">通知</h2>
          <p className="mt-2 text-sm text-ink-muted">你的回复、关注和社区消息</p>
        </div>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-medium text-brand">
          {unread.data ?? '…'} 条未读
        </span>
      </header>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line pb-3">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-label="刷新通知与未读数"
            disabled={busy || query.isFetching || unread.isFetching}
            onClick={() => {
              void query.refetch();
              void unread.refetch();
            }}
          >
            <RefreshCw size={14} aria-hidden="true" />
            刷新
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={busy}
            onClick={() => {
              if (window.confirm('将所有通知标为已读？')) {
                mark.reset();
                markAll.mutate();
              }
            }}
          >
            <CheckCheck size={15} aria-hidden="true" />
            全部已读
          </Button>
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
        <p role="status" className="text-sm leading-6 text-ink-muted">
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
      <ul className="space-y-3">
        {notifications.map((notification) => (
          <li
            key={notification.id}
            className={cn(
              'space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5',
              !notification.hasRead && 'border-l-2 border-l-brand',
            )}
          >
            <header className="flex items-start gap-3">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xl',
                  notification.hasRead
                    ? 'bg-surface-muted text-ink-muted'
                    : 'bg-brand-soft text-brand',
                )}
              >
                {notification.type === model.NotificationType.SYSTEM ? (
                  <Bell size={17} aria-hidden="true" />
                ) : (
                  <MessageCircle size={17} aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold leading-6 text-ink">
                  {notificationLabel(notification)}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {formatDateTime(notification.updatedAt)} · {notification.count} 条
                </p>
              </div>
              <span className="shrink-0 text-xs leading-6 text-ink-muted">
                {notification.hasRead ? '已读' : '未读'}
              </span>
            </header>
            <NotificationPreview notification={notification} />
            <div className="flex flex-wrap justify-end gap-1 border-t border-line pt-2">
              {notification.source && notification.source.kind !== 'unknown' ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={busy}
                  onClick={() => openNotification(notification)}
                >
                  打开并标为已读
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
              ) : null}
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={busy || notification.hasRead || !notification.raw}
                onClick={() => {
                  if (notification.raw) {
                    markAll.reset();
                    mark.mutate(notification.raw);
                  }
                }}
              >
                <Check size={14} aria-hidden="true" />
                标为已读
              </Button>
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
  if (!notification.source || notification.source.kind === 'unknown') return '未知通知';
  if (notification.type === model.NotificationType.POSTREPLIED) return '你的回帖被回复';
  if (notification.type === model.NotificationType.SYSTEM) return '系统消息';
  return '你关注的主题帖有新跟帖';
}

function NotificationPreview({ notification }: { readonly notification: NotificationView }) {
  const source = notification.source;
  if (source?.kind === 'thread')
    return (
      <div className="text-sm leading-6 text-ink-muted">
        <p>
          主题 #{source.thread.id} · {source.thread.title}
        </p>
        <p className="mt-1 line-clamp-3 whitespace-pre-wrap break-words">
          {source.thread.preview || source.thread.content}
        </p>
      </div>
    );
  if (source?.kind === 'post')
    return (
      <div className="text-sm leading-6 text-ink-muted">
        <p>
          主题 #{source.post.threadId} · 你的第 {source.post.floor} 楼
          {notification.targetId !== '0' ? ` · 前往第 ${notification.targetId} 楼` : ''}
        </p>
        <p className="line-clamp-3 whitespace-pre-wrap">
          {source.post.status === model.PostStatus.POSTSTATUSKILLED
            ? '此楼已被删除。'
            : source.post.preview || source.post.content}
        </p>
      </div>
    );
  return (
    <p className="text-sm leading-6 text-ink-muted">
      {notification.message || (source?.kind === 'unknown' ? source.reason : '没有通知摘要。')}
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
      className="space-y-4 rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6"
    >
      <header className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-lg font-semibold text-ink">{message.title || '系统消息'}</h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="!size-8 !p-0"
          aria-label="关闭系统消息"
          onClick={onClose}
        >
          <X size={17} aria-hidden="true" />
        </Button>
      </header>
      <p className="text-xs text-ink-muted">{formatDateTime(message.createdAt)}</p>
      <MarkdownContent content={message.body} />
      {message.fromThread ? (
        <div className="text-sm leading-6 text-ink-muted">
          <p>
            来源主题 #{message.fromThread.id} · {message.fromThread.title}
          </p>
          <p className="line-clamp-3">{message.fromThread.preview}</p>
        </div>
      ) : null}
      {message.fromPost ? (
        <div className="text-sm leading-6 text-ink-muted">
          <p>
            来源回复：主题 #{message.fromPost.threadId} · 第 {message.fromPost.floor} 楼
          </p>
          <p className="line-clamp-3">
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
