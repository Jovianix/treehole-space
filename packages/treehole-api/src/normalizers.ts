import { model } from '@treehole/proto';
import Long from 'long';

export interface UserView {
  readonly setting?: model.Setting.$Properties | null;
  readonly account: string;
  readonly createdAt: string;
  readonly identityCount: number;
  readonly identities: readonly IdentityView[];
  readonly fishCount: number;
  readonly profileStats: UserProfileStatsView | null;
  readonly status: model.UserStatus;
  readonly role: model.UserRole;
}

export interface UserProfileStatsView {
  readonly likedCount: string;
  readonly threadCount: string;
  readonly appreciationCount: string;
}

export interface IdentityView {
  readonly id: string;
  readonly createdAt: string;
  readonly code: string;
  readonly status: model.IdentityStatus;
  readonly type: model.IdentityType;
  readonly isActive: boolean;
  readonly isSpecial: boolean;
  readonly remark: string;
}

export interface SiteConfigView {
  readonly userBgUrl: string;
}

export interface CategoryView {
  readonly hideInTimeline?: boolean;
  readonly id: string;
  readonly name: string;
  readonly rank: number;
}

export interface TagView {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly browsable: boolean;
}

export interface ThreadView {
  readonly raw?: model.Thread.$Properties;
  readonly canDelete?: boolean;
  readonly isReadOnly?: boolean;
  readonly isAlice?: boolean;
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly preview: string;
  readonly identityName: string;
  readonly createdAt: string;
  readonly categoryId: string;
  readonly categoryName: string;
  readonly tags: readonly TagView[];
  readonly viewCount: string;
  readonly likeCount: string;
  readonly hateCount: string;
  readonly replyCount: string;
  readonly appreciationCount: string;
  readonly lastReplyAt: string;
  readonly isTop: boolean;
  readonly isFav: boolean;
  readonly isLike: boolean;
  readonly isHate: boolean;
  readonly isAppreciated: boolean;
  readonly disableHate: boolean;
}

export interface PostView {
  readonly raw?: model.Post.$Properties;
  readonly canDelete?: boolean;
  readonly status?: model.PostStatus;
  readonly id: string;
  readonly threadId: string;
  readonly threadTitle: string;
  readonly floor: string;
  readonly content: string;
  readonly preview: string;
  readonly identityName: string;
  readonly createdAt: string;
  readonly likeCount: string;
  readonly hateCount: string;
  readonly appreciationCount: string;
  readonly isLike: boolean;
  readonly isHate: boolean;
  readonly isAppreciated: boolean;
  readonly disableHate: boolean;
  readonly replyTo: PostReplyView | null;
}

export interface PostReplyView {
  readonly id: string;
  readonly floor: string;
  readonly identityName: string;
  readonly preview: string;
}

export interface NotificationView {
  readonly raw?: model.Notification.$Properties;
  readonly source?: NotificationSourceView;
  readonly id: string;
  readonly type: model.NotificationType;
  readonly message: string;
  readonly count: string;
  readonly hasRead: boolean;
  readonly sourceId: string;
  readonly targetId: string;
  readonly lastUpdateAt: string;
  readonly updatedAt: string;
}

export type NotificationSourceView =
  | { readonly kind: 'thread'; readonly thread: ThreadView }
  | { readonly kind: 'post'; readonly post: PostView }
  | { readonly kind: 'system'; readonly message: SystemMessageView }
  | { readonly kind: 'unknown'; readonly typeUrl: string; readonly reason: string };

export interface SystemMessageView {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly createdAt: string;
  readonly fromThread: ThreadView | null;
  readonly fromPost: PostView | null;
}

export interface SubscribeView {
  readonly subscribeMention: boolean | null;
  readonly subscribePost: boolean | null;
}

export function normalizeSubscribe(value: model.Subscribe.$Properties): SubscribeView {
  return {
    subscribeMention: value.subscribeMention ? (value.subscribeMention.value ?? false) : null,
    subscribePost: value.subscribePost ? (value.subscribePost.value ?? false) : null,
  };
}

export interface IdentityQuotaView {
  readonly monthlyRemain: string;
  readonly remain: string;
}

export interface PunishmentView {
  readonly id: string;
  readonly type: number;
  readonly reason: string;
  readonly days: string;
  readonly banUser: boolean;
  readonly endAt: string;
  readonly categoryId: string;
  readonly categoryName: string;
  readonly fromThreadId: string;
  readonly fromPostId: string;
  readonly announcementThreadId: string;
}

export interface ThreadPageView {
  readonly thread: ThreadView;
  readonly posts: readonly PostView[];
  readonly total: string;
}

export function normalizeUser(user: model.User.$Properties): UserView {
  const identities = (user.identities ?? []).map(normalizeIdentity);
  return {
    setting: user.setting ?? null,
    account: user.account ?? '',
    createdAt: timestampToIso(user.model?.createdAt),
    identityCount: identities.length,
    identities,
    fishCount: user.fish?.fishCount ?? 0,
    profileStats: user.stat
      ? {
          likedCount: int64ToString(user.stat.likedCount),
          threadCount: int64ToString(user.stat.threadCount),
          appreciationCount: int64ToString(user.stat.appreciationCount),
        }
      : null,
    status: user.status ?? model.UserStatus.USERSTATUSNORMAL,
    role: user.role ?? model.UserRole.USERROLENORMAL,
  };
}

export function normalizeIdentity(identity: model.Identity.$Properties): IdentityView {
  return {
    id: int64ToString(identity.model?.id),
    createdAt: timestampToIso(identity.model?.createdAt),
    code: identity.code ?? '',
    status: identity.status ?? model.IdentityStatus.IDENTITYSTATUSNORMAL,
    type: identity.type ?? model.IdentityType.IDENTITYTYPENORMAL,
    isActive: identity.isActive ?? false,
    isSpecial: identity.isSpecial ?? false,
    remark: identity.remark ?? '',
  };
}

export function normalizeSiteConfig(config: model.SiteConfig.$Properties): SiteConfigView {
  return {
    userBgUrl: config.userBgUrl ?? '',
  };
}

export function normalizeCategory(category: model.Category.$Properties): CategoryView {
  return {
    hideInTimeline: category.hideInTimeline?.value ?? false,
    id: int64ToString(category.model?.id),
    name: category.name ?? '',
    rank: category.rank ?? 0,
  };
}

export function normalizeTag(tag: model.Tag.$Properties): TagView {
  return {
    id: int64ToString(tag.model?.id),
    name: tag.name ?? '',
    color: int64ToString(tag.color),
    browsable: tag.browsable?.value ?? false,
  };
}

export function normalizeThread(thread: model.Thread.$Properties): ThreadView {
  return {
    raw: thread,
    canDelete: thread.canDelete ?? false,
    isReadOnly: thread.isReadOnly ?? false,
    isAlice: thread.isAlice?.value ?? false,
    id: int64ToString(thread.model?.id),
    title: thread.title ?? '',
    content: thread.content ?? '',
    preview: thread.preview ?? '',
    identityName: thread.identity?.code || thread.identityCode || '',
    createdAt: timestampToIso(thread.model?.createdAt),
    categoryId: int64ToString(thread.categoryId),
    categoryName: thread.category?.name ?? '',
    tags: (thread.tags ?? []).map(normalizeTag),
    viewCount: int64ToString(thread.viewCount),
    likeCount: int64ToString(thread.likeCount),
    hateCount: int64ToString(thread.hateCount),
    replyCount: int64ToString(thread.replyCount),
    appreciationCount: int64ToString(thread.appreciationCount),
    lastReplyAt: int64ToString(thread.lastReplyAt),
    isTop: thread.isTop ?? false,
    isFav: thread.isFav ?? false,
    isLike: thread.isLike ?? false,
    isHate: thread.isHate ?? false,
    isAppreciated: thread.isAppreciated ?? false,
    disableHate: thread.disableHate?.value ?? false,
  };
}

export function normalizePost(post: model.Post.$Properties): PostView {
  const replyTo = normalizePostReply(post);

  return {
    raw: post,
    canDelete: post.canDelete ?? false,
    status: post.status ?? model.PostStatus.POSTSTATUSNORMAL,
    id: int64ToString(post.model?.id),
    threadId: int64ToString(post.threadId),
    threadTitle: post.thread?.title ?? '',
    floor: int64ToString(post.floor),
    content: post.content ?? '',
    preview: post.preview ?? '',
    identityName: post.identity?.code || post.identityCode || '',
    createdAt: timestampToIso(post.model?.createdAt),
    likeCount: int64ToString(post.likeCount),
    hateCount: int64ToString(post.hateCount),
    appreciationCount: int64ToString(post.appreciationCount),
    isLike: post.isLike ?? false,
    isHate: post.isHate ?? false,
    isAppreciated: post.isAppreciated ?? false,
    disableHate: post.disableHate?.value ?? false,
    replyTo,
  };
}

function normalizePostReply(post: model.Post.$Properties): PostReplyView | null {
  const replyToPost = post.replyToPost;
  const id = int64ToString(replyToPost?.model?.id ?? post.replyToPostId?.value);
  const floor = int64ToString(replyToPost?.floor ?? post.replyToFloor?.value);
  const identityName =
    replyToPost?.identity?.code ||
    replyToPost?.identityCode ||
    post.replyToIdentityCode?.value ||
    '';
  const preview =
    replyToPost?.status === model.PostStatus.POSTSTATUSKILLED
      ? '此楼已被删除。'
      : replyToPost?.preview || replyToPost?.content || '';
  const hasReplyTarget = replyToPost !== null && replyToPost !== undefined;

  if (!hasReplyTarget && id === '0' && floor === '0' && identityName === '') {
    return null;
  }

  return {
    id,
    floor,
    identityName,
    preview,
  };
}

export function normalizeNotification(
  notification: model.Notification.$Properties,
): NotificationView {
  return {
    raw: notification,
    source: normalizeNotificationSource(notification),
    id: int64ToString(notification.model?.id),
    type: notification.type ?? model.NotificationType.THREADREPLIED,
    message: notification.message ?? '',
    count: int64ToString(notification.count),
    hasRead: notification.hasRead ?? false,
    sourceId: int64ToString(notification.sourceId?.value),
    targetId: int64ToString(notification.targetId?.value),
    lastUpdateAt: int64ToString(notification.lastUpdateAt),
    updatedAt: epochTimeToIso(notification.lastUpdateAt),
  };
}

function normalizeNotificationSource(
  notification: model.Notification.$Properties,
): NotificationSourceView {
  const source = notification.source;
  const typeUrl = source?.typeUrl ?? '';
  const messageType = typeUrl.split('/').at(-1);
  if (!source?.value) return { kind: 'unknown', typeUrl, reason: '通知没有来源内容。' };
  try {
    switch (notification.type ?? model.NotificationType.THREADREPLIED) {
      case model.NotificationType.THREADREPLIED:
        if (messageType === 'model.Thread')
          return { kind: 'thread', thread: normalizeThread(model.Thread.decode(source.value)) };
        break;
      case model.NotificationType.POSTREPLIED:
        if (messageType === 'model.Post')
          return { kind: 'post', post: normalizePost(model.Post.decode(source.value)) };
        break;
      case model.NotificationType.SYSTEM:
        if (messageType === 'model.SystemMessage') {
          const message = model.SystemMessage.decode(source.value);
          return {
            kind: 'system',
            message: {
              id: int64ToString(message.model?.id),
              title: message.title,
              body: message.body,
              createdAt: timestampToIso(message.model?.createdAt),
              fromThread: message.fromThread ? normalizeThread(message.fromThread) : null,
              fromPost: message.fromPost ? normalizePost(message.fromPost) : null,
            },
          };
        }
        break;
    }
    return { kind: 'unknown', typeUrl, reason: '暂不支持此通知来源类型。' };
  } catch {
    return { kind: 'unknown', typeUrl, reason: '通知来源内容无法解析。' };
  }
}

export function normalizeIdentityQuota(quota: model.QuotaResponse.$Properties): IdentityQuotaView {
  return {
    monthlyRemain: int64ToString(quota.monthlyRemain),
    remain: int64ToString(quota.remain),
  };
}

export function normalizePunishment(punishment: model.Punishment.$Properties): PunishmentView {
  return {
    id: int64ToString(punishment.model?.id),
    type: punishment.type ?? 0,
    reason: punishment.reason ?? '',
    days: int64ToString(punishment.days),
    banUser: punishment.banUser ?? false,
    endAt: timestampToIso(punishment.endAt),
    categoryId: int64ToString(punishment.categoryId?.value),
    categoryName: punishment.category?.name ?? '',
    fromThreadId: int64ToString(punishment.fromThreadId?.value),
    fromPostId: int64ToString(punishment.fromPostId?.value),
    announcementThreadId: int64ToString(punishment.announcementThreadId),
  };
}

export function int64ToString(value: number | Long | null | undefined): string {
  return value === null || value === undefined ? '0' : String(value);
}

export function timestampToIso(value: model.Timestamp.$Properties | null | undefined): string {
  if (value?.seconds === null || value?.seconds === undefined) {
    return '';
  }

  const seconds = Number(String(value.seconds));
  if (!Number.isSafeInteger(seconds)) {
    return '';
  }

  const milliseconds = seconds * 1_000 + Math.trunc((value.nanos ?? 0) / 1_000_000);
  const date = new Date(milliseconds);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

export function epochTimeToIso(value: number | Long | string | null | undefined): string {
  if (value === null || value === undefined) {
    return '';
  }

  let raw: bigint;
  try {
    raw = BigInt(String(value));
  } catch {
    return '';
  }

  const magnitude = raw < 0n ? -raw : raw;
  const milliseconds =
    magnitude >= 100_000_000_000_000_000n
      ? raw / 1_000_000n
      : magnitude >= 100_000_000_000_000n
        ? raw / 1_000n
        : magnitude >= 100_000_000_000n
          ? raw
          : raw * 1_000n;
  const numericMilliseconds = Number(milliseconds);
  if (!Number.isSafeInteger(numericMilliseconds)) {
    return '';
  }

  const date = new Date(numericMilliseconds);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}
