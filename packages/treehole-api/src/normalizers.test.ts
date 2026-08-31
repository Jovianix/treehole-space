import { model } from '@treehole/proto';
import Long from 'long';
import { describe, expect, it } from 'vitest';

import {
  normalizeIdentityQuota,
  normalizeNotification,
  normalizePost,
  normalizePunishment,
  normalizeSiteConfig,
  normalizeThread,
  normalizeUser,
  normalizeUserStats,
} from './normalizers.js';

describe('protobuf normalizers', () => {
  it('keeps the site configuration page-facing fields stable', () => {
    expect(
      normalizeSiteConfig(model.SiteConfig.create({ userBgUrl: 'https://example.test/bg' })),
    ).toEqual({
      userBgUrl: 'https://example.test/bg',
    });
  });

  it('converts 64-bit thread fields to stable strings', () => {
    const thread = model.Thread.create({
      model: { id: Long.fromString('9007199254740993') },
      categoryId: Long.fromString('42'),
      viewCount: Long.fromString('100'),
      likeCount: Long.fromString('7'),
      replyCount: Long.fromString('3'),
      lastReplyAt: Long.fromString('1700000000000'),
      tags: [
        {
          model: { id: Long.fromString('9') },
          name: 'test',
          color: Long.fromString('12'),
          browsable: { value: true },
        },
      ],
      category: { name: 'General' },
    });

    expect(normalizeThread(thread)).toMatchObject({
      id: '9007199254740993',
      categoryId: '42',
      viewCount: '100',
      likeCount: '7',
      replyCount: '3',
      lastReplyAt: '1700000000000',
      categoryName: 'General',
      tags: [{ id: '9', color: '12', browsable: true }],
    });
  });

  it('keeps profile data limited to the page-facing fields', () => {
    const user = model.User.create({
      model: { createdAt: { seconds: Long.fromString('1700000000') } },
      account: 'alice',
      identities: [
        {
          model: { id: Long.fromString('9007199254740993') },
          code: 'identity-code',
          isActive: true,
        },
        {},
      ],
      stat: {
        likedCount: Long.fromString('12'),
        threadCount: Long.fromString('3'),
        appreciationCount: Long.fromString('4'),
      },
      status: model.UserStatus.USERSTATUSNORMAL,
      role: model.UserRole.USERROLENORMAL,
    });

    expect(normalizeUser(user)).toMatchObject({
      account: 'alice',
      createdAt: '2023-11-14T22:13:20.000Z',
      identityCount: 2,
      identities: [
        { id: '9007199254740993', code: 'identity-code', isActive: true },
        { id: '0', code: '', isActive: false },
      ],
      profileStats: {
        likedCount: '12',
        threadCount: '3',
        appreciationCount: '4',
      },
      status: model.UserStatus.USERSTATUSNORMAL,
      role: model.UserRole.USERROLENORMAL,
    });
  });

  it('normalizes user posts and notifications without losing identifiers', () => {
    const post = model.Post.create({
      model: { id: Long.fromString('9007199254740994') },
      threadId: Long.fromString('88'),
      thread: { title: 'Thread title' },
    });
    const notification = model.Notification.create({
      model: { id: Long.fromString('9007199254740995') },
      type: model.NotificationType.POSTREPLIED,
      sourceId: { value: Long.fromString('91') },
      targetId: { value: Long.fromString('92') },
      lastUpdateAt: Long.fromString('1700000000000'),
      hasRead: true,
    });

    expect(normalizePost(post)).toMatchObject({
      id: '9007199254740994',
      threadId: '88',
      threadTitle: 'Thread title',
    });
    expect(normalizeNotification(notification)).toMatchObject({
      id: '9007199254740995',
      type: model.NotificationType.POSTREPLIED,
      sourceId: '91',
      targetId: '92',
      lastUpdateAt: '1700000000000',
      updatedAt: '2023-11-14T22:13:20.000Z',
      hasRead: true,
    });
  });

  it('recognizes nanosecond notification cursors when formatting time', () => {
    const notification = model.Notification.create({
      lastUpdateAt: Long.fromString('1700000000000000000'),
    });

    expect(normalizeNotification(notification).updatedAt).toBe('2023-11-14T22:13:20.000Z');
  });

  it('normalizes quota and user statistics as lossless strings', () => {
    expect(
      normalizeIdentityQuota(
        model.QuotaResponse.create({
          monthlyRemain: Long.fromString('9007199254740993'),
          remain: Long.fromString('4'),
        }),
      ),
    ).toEqual({ monthlyRemain: '9007199254740993', remain: '4' });

    expect(
      normalizeUserStats(
        model.UserStatsResponse.create({
          threadCount: Long.fromString('1'),
          postCount: Long.fromString('2'),
          gotLikeCount: Long.fromString('3'),
          gotHateCount: Long.fromString('4'),
          sentLikeCount: Long.fromString('5'),
          sentHateCount: Long.fromString('6'),
        }),
      ),
    ).toEqual({
      threadCount: '1',
      postCount: '2',
      gotLikeCount: '3',
      gotHateCount: '4',
      sentLikeCount: '5',
      sentHateCount: '6',
    });
  });

  it('normalizes punishment references and expiry information', () => {
    const punishment = model.Punishment.create({
      model: { id: Long.fromString('17') },
      endAt: { seconds: Long.fromString('1700000000') },
      reason: 'reason',
      days: Long.fromString('3'),
      categoryId: { value: Long.fromString('8') },
      fromThreadId: { value: Long.fromString('9') },
      fromPostId: { value: Long.fromString('10') },
      announcementThreadId: Long.fromString('11'),
    });

    expect(normalizePunishment(punishment)).toMatchObject({
      id: '17',
      reason: 'reason',
      days: '3',
      endAt: '2023-11-14T22:13:20.000Z',
      categoryId: '8',
      fromThreadId: '9',
      fromPostId: '10',
      announcementThreadId: '11',
    });
  });
});
