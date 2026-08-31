import { model } from '@treehole/proto';
import Long from 'long';

export interface UserView {
  readonly account: string;
  readonly identityCount: number;
  readonly status: model.UserStatus;
  readonly role: model.UserRole;
}

export interface SiteConfigView {
  readonly userBgUrl: string;
}

export interface CategoryView {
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
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly preview: string;
  readonly categoryId: string;
  readonly categoryName: string;
  readonly tags: readonly TagView[];
  readonly viewCount: string;
  readonly likeCount: string;
  readonly replyCount: string;
  readonly lastReplyAt: string;
  readonly isTop: boolean;
  readonly isFav: boolean;
  readonly isLike: boolean;
  readonly isHate: boolean;
}

export interface PostView {
  readonly id: string;
  readonly threadId: string;
  readonly floor: string;
  readonly content: string;
  readonly preview: string;
  readonly likeCount: string;
  readonly hateCount: string;
  readonly isLike: boolean;
  readonly isHate: boolean;
}

export interface ThreadPageView {
  readonly thread: ThreadView;
  readonly posts: readonly PostView[];
  readonly total: string;
}

export function normalizeUser(user: model.User.$Properties): UserView {
  return {
    account: user.account ?? '',
    identityCount: user.identities?.length ?? 0,
    status: user.status ?? model.UserStatus.USERSTATUSNORMAL,
    role: user.role ?? model.UserRole.USERROLENORMAL,
  };
}

export function normalizeSiteConfig(config: model.SiteConfig.$Properties): SiteConfigView {
  return {
    userBgUrl: config.userBgUrl ?? '',
  };
}

export function normalizeCategory(category: model.Category.$Properties): CategoryView {
  return {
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
    id: int64ToString(thread.model?.id),
    title: thread.title ?? '',
    content: thread.content ?? '',
    preview: thread.preview ?? '',
    categoryId: int64ToString(thread.categoryId),
    categoryName: thread.category?.name ?? '',
    tags: (thread.tags ?? []).map(normalizeTag),
    viewCount: int64ToString(thread.viewCount),
    likeCount: int64ToString(thread.likeCount),
    replyCount: int64ToString(thread.replyCount),
    lastReplyAt: int64ToString(thread.lastReplyAt),
    isTop: thread.isTop ?? false,
    isFav: thread.isFav ?? false,
    isLike: thread.isLike ?? false,
    isHate: thread.isHate ?? false,
  };
}

export function normalizePost(post: model.Post.$Properties): PostView {
  return {
    id: int64ToString(post.model?.id),
    threadId: int64ToString(post.threadId),
    floor: int64ToString(post.floor),
    content: post.content ?? '',
    preview: post.preview ?? '',
    likeCount: int64ToString(post.likeCount),
    hateCount: int64ToString(post.hateCount),
    isLike: post.isLike ?? false,
    isHate: post.isHate ?? false,
  };
}

export function int64ToString(value: number | Long | null | undefined): string {
  return value === null || value === undefined ? '0' : String(value);
}
