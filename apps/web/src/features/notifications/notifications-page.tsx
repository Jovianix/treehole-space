import { Bell, CheckCheck, Check, MessageCircle, Reply, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsMutating, useMutation } from '@tanstack/react-query';
import { model } from '@treehole/proto';
import type { NotificationView, SystemMessageView, TreeHoleClient } from '@treehole/api';

import {
  flattenNotificationPages,
  useNotifications,
  useUnreadNotificationCount,
} from '../../forum-data';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { InfiniteScrollTrigger } from '../../shared/ui/infinite-scroll';
import { cn } from '../../shared/lib/cn';
import { EmptyState, RequestError } from '../../shared/ui/async-state';
import { MarkdownContent } from '../../shared/markdown/markdown-content';
import { formatDateTime, formatRelativeTime } from '../../shared/date';
import { useMarkAllNotificationsRead, useMarkNotificationRead } from './notification-data';

const actionClass =
  'inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg text-[13px] text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50';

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
      await client.getThread(threadId, { shouldStatistic: false });
      return `/thread/${threadId}${floor && floor !== '0' ? `?floor=${floor}` : ''}`;
    },
    onSuccess: (url) => navigate(url),
  });
  const notifications = flattenNotificationPages(query.data);
  const busy = writing || opening.isPending;

  function markRead(notification: NotificationView) {
    markAll.reset();
    mark.mutate(notification.raw);
  }

  function openNotification(notification: NotificationView) {
    const source = notification.source;
    if (source.kind === 'system') setMessage(source.message);
    else if (source.kind === 'thread' && source.thread.id)
      opening.mutate({ threadId: source.thread.id });
    else if (source.kind === 'post' && source.post.threadId)
      opening.mutate({ threadId: source.post.threadId, floor: notification.targetId });
    if (!notification.hasRead) markRead(notification);
  }

  return (
    <section aria-label="通知" className="space-y-2.5 sm:space-y-3">
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-[15px] font-medium sm:gap-2">
          {[false, true].map((unreadOnly) => (
            <button
              key={String(unreadOnly)}
              type="button"
              aria-pressed={onlyUnread === unreadOnly}
              disabled={busy}
              onClick={() => setOnlyUnread(unreadOnly)}
              className="inline-flex h-9 items-center gap-1.5 border-b-2 border-transparent px-1.5 text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand aria-pressed:border-brand aria-pressed:text-brand sm:px-2.5"
            >
              {unreadOnly ? '未读' : '全部通知'}
              {unreadOnly && unread.data && unread.data !== '0' && (
                <span className="text-xs font-semibold tabular-nums text-brand">{unread.data}</span>
              )}
            </button>
          ))}
        </div>
        <div className="text-[13px]">
          <button
            type="button"
            disabled={busy || unread.data === '0'}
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
            className={cn(actionClass, 'px-1')}
          >
            <CheckCheck size={17} aria-hidden="true" />
            全部已读
          </button>
        </div>
      </header>

      {mark.isError && <RequestError error={mark.error} />}
      {markAll.isError && <RequestError error={markAll.error} />}
      {opening.isError && <RequestError error={opening.error} />}
      {unread.isError && <RequestError error={unread.error} />}
      {query.isError && <RequestError error={query.error} />}
      {query.isSuccess && notifications.length === 0 && (
        <EmptyState label={onlyUnread ? '暂无未读通知。' : '暂无通知。'} />
      )}

      {notifications.length > 0 && (
        <div>
          <ul
            className="m-0 list-none divide-y divide-line border-t border-line p-0"
            aria-busy={busy}
          >
            {notifications.map((notification) => (
              <NotificationRow
                key={notification.id}
                notification={notification}
                busy={busy}
                onOpen={() => openNotification(notification)}
                onMarkRead={() => markRead(notification)}
              />
            ))}
          </ul>
          <InfiniteScrollTrigger
            hasMore={query.isError || busy || query.isFetching ? undefined : query.hasNextPage}
            isLoading={query.isFetchingNextPage}
            showLoading={false}
            showEnd
            endLabel="没有更多通知"
            onLoadMore={() => void query.fetchNextPage()}
          />
        </div>
      )}
      {message && <SystemMessageDetails message={message} onClose={() => setMessage(null)} />}
    </section>
  );
}

function notificationSummary({ source, count, targetId, message }: NotificationView) {
  const replies = Number(count) > 1 ? ` · ${count} 条新回复` : '';
  switch (source.kind) {
    case 'thread': {
      const { thread } = source;
      return {
        title: thread.title || `主题 #${thread.id}`,
        preview: thread.preview || thread.content,
        label: `订阅更新${replies}`,
        icon: MessageCircle,
      };
    }
    case 'post': {
      const { post } = source;
      const target = targetId !== '0' ? ` · 查看第 ${targetId} 楼` : '';
      return {
        title: post.threadTitle || `主题 #${post.threadId}`,
        preview:
          post.status === model.PostStatus.POSTSTATUSKILLED
            ? `你的第 ${post.floor} 楼已被删除。`
            : `你在 ${post.floor} 楼写道：${post.preview || post.content}`,
        label: `有人回复了你${replies}${target}`,
        icon: Reply,
      };
    }
    case 'system':
      return {
        title: source.message.title || '系统消息',
        preview: message || source.message.body,
        label: '系统消息',
        icon: Bell,
      };
    case 'unknown':
      return { title: '未知通知', preview: message || source.reason, label: '通知', icon: Bell };
  }
}

function NotificationRow({
  notification,
  busy,
  onOpen,
  onMarkRead,
}: {
  readonly notification: NotificationView;
  readonly busy: boolean;
  readonly onOpen: () => void;
  readonly onMarkRead: () => void;
}) {
  const { title, preview, label, icon: Icon } = notificationSummary(notification);
  const { hasRead, updatedAt } = notification;
  return (
    <li className="relative py-3 hover:bg-surface-muted/40">
      {notification.source.kind !== 'unknown' && (
        <button
          type="button"
          aria-label={`打开通知：${title}，${label}`}
          disabled={busy}
          onClick={onOpen}
          className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
        />
      )}
      <div className="flex items-baseline justify-between gap-3">
        <h3
          className={cn(
            'm-0 flex min-w-0 items-baseline gap-2 text-[15.5px] leading-6 tracking-[-0.01em] lg:text-base',
            hasRead ? 'font-medium text-ink-muted' : 'font-semibold text-ink',
          )}
        >
          <span className="min-w-0 line-clamp-2 break-words">{title}</span>
          {!hasRead && (
            <span className="size-[7px] shrink-0 -translate-y-0.5 rounded-full bg-brand">
              <span className="sr-only">未读</span>
            </span>
          )}
        </h3>
        <time
          className="shrink-0 text-xs tabular-nums text-ink-subtle"
          dateTime={updatedAt || undefined}
          title={formatDateTime(updatedAt)}
        >
          {formatRelativeTime(updatedAt)}
        </time>
      </div>
      {preview && (
        <p
          className={cn(
            'mt-0.5 line-clamp-2 whitespace-pre-wrap break-words text-[13px] leading-5',
            hasRead ? 'text-ink-subtle' : 'text-ink-muted',
          )}
        >
          {preview}
        </p>
      )}
      <div className="mt-1.5 flex items-center gap-1.5 text-xs leading-5 text-ink-muted">
        <Icon size={14} aria-hidden="true" className={hasRead ? 'text-ink-subtle' : 'text-brand'} />
        <span>{label}</span>
        {!hasRead && (
          <button
            type="button"
            aria-label="标为已读"
            title="标为已读"
            disabled={busy}
            onClick={onMarkRead}
            className={cn(
              actionClass,
              'relative z-20 -my-2 -mr-1.5 ml-auto w-9 text-ink-subtle hover:bg-surface',
            )}
          >
            <Check size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}

function SystemMessageDetails({
  message,
  onClose,
}: {
  readonly message: SystemMessageView;
  readonly onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const panel = dialog.current!;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.showModal();
    return () => {
      panel.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="system-message-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[85dvh] w-[min(28rem,calc(100%-2rem))] overflow-hidden rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/40"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2
            id="system-message-title"
            className="m-0 min-w-0 break-words text-[15px] font-semibold"
          >
            {message.title || '系统消息'}
          </h2>
          <button
            type="button"
            className={cn(actionClass, 'w-9')}
            aria-label="关闭系统消息"
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </header>
        <div className="space-y-3 overflow-y-auto overscroll-contain p-4">
          <p className="m-0 text-xs tabular-nums text-ink-subtle">
            {formatDateTime(message.createdAt)}
          </p>
          <MarkdownContent content={message.body} />
          {message.fromThread && (
            <div className="border-t border-line pt-3 text-[13px] leading-6 text-ink-muted">
              <p>
                来源主题 #{message.fromThread.id} · {message.fromThread.title}
              </p>
              <p className="line-clamp-2">{message.fromThread.preview}</p>
            </div>
          )}
          {message.fromPost && (
            <div className="border-t border-line pt-3 text-[13px] leading-6 text-ink-muted">
              <p>
                来源回复：主题 #{message.fromPost.threadId} · 第 {message.fromPost.floor} 楼
              </p>
              <p className="line-clamp-2">
                {message.fromPost.status === model.PostStatus.POSTSTATUSKILLED
                  ? '此楼已被删除。'
                  : message.fromPost.preview}
              </p>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
