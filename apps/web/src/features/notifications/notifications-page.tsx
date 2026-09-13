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
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold text-ink">通知</h2>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-ink-muted">未读通知：{unread.data ?? '…'}</span>
        <Button
          type="button"
          size="sm"
          disabled={busy || query.isFetching || unread.isFetching}
          onClick={() => {
            void query.refetch();
            void unread.refetch();
          }}
        >
          刷新通知与未读数
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={busy}
          onClick={() => {
            if (window.confirm('将所有通知标为已读？')) {
              mark.reset();
              markAll.mutate();
            }
          }}
        >
          全部已读
        </Button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyUnread}
            disabled={busy}
            onChange={(event) => setOnlyUnread(event.target.checked)}
          />
          仅显示未读
        </label>
      </div>
      {writing ? <LoadingState label="更新已读状态并读取结果中…" /> : null}
      {opening.isPending ? <LoadingState label="读取通知指向的主题中…" /> : null}
      {mark.isSuccess || markAll.isSuccess ? (
        <p role="status" className="text-sm text-ink-muted">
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
            className="space-y-3 rounded-xl border border-line bg-surface p-4"
          >
            <h3 className="font-semibold text-ink">
              {notificationLabel(notification)}
              {notification.hasRead ? '（已读）' : '（未读）'}
            </h3>
            <NotificationPreview notification={notification} />
            <p className="text-xs text-ink-muted">
              {formatDateTime(notification.updatedAt)} · {notification.count} 条
            </p>
            <div className="flex flex-wrap gap-2">
              {notification.source && notification.source.kind !== 'unknown' ? (
                <Button
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={() => openNotification(notification)}
                >
                  打开并标为已读
                </Button>
              ) : null}
              <Button
                type="button"
                size="sm"
                disabled={busy || notification.hasRead || !notification.raw}
                onClick={() => {
                  if (notification.raw) {
                    markAll.reset();
                    mark.mutate(notification.raw);
                  }
                }}
              >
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
      <div className="text-sm text-ink-muted">
        <p>
          主题 #{source.thread.id} · {source.thread.title}
        </p>
        <p className="line-clamp-3 whitespace-pre-wrap">
          {source.thread.preview || source.thread.content}
        </p>
      </div>
    );
  if (source?.kind === 'post')
    return (
      <div className="text-sm text-ink-muted">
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
    <p className="text-sm text-ink-muted">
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
      className="space-y-3 rounded-xl border border-line bg-surface p-4"
    >
      <h3 className="text-lg font-semibold text-ink">{message.title || '系统消息'}</h3>
      <p className="text-xs text-ink-muted">{formatDateTime(message.createdAt)}</p>
      <MarkdownContent content={message.body} />
      {message.fromThread ? (
        <div className="text-sm text-ink-muted">
          <p>
            来源主题 #{message.fromThread.id} · {message.fromThread.title}
          </p>
          <p className="line-clamp-3">{message.fromThread.preview}</p>
        </div>
      ) : null}
      {message.fromPost ? (
        <div className="text-sm text-ink-muted">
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
      <Button type="button" size="sm" onClick={onClose}>
        关闭消息
      </Button>
    </section>
  );
}
