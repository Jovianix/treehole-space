import { model } from '@treehole/proto';
import Long from 'long';
import { describe, expect, it } from 'vitest';

import {
  normalizeIdentityQuota,
  normalizeNotification,
  normalizePost,
  normalizeThread,
  normalizeUser,
} from './normalizers.js';

describe('protobuf normalizers', () => {
  it('leaves absent and zero thread and post identifiers unusable without changing zero counts', () => {
    for (const model of [undefined, { id: Long.UZERO }]) {
      expect(normalizeThread({ model })).toMatchObject({ id: '', likeCount: '0' });
      expect(normalizePost({ model })).toMatchObject({ id: '', threadId: '', likeCount: '0' });
    }
  });

  it('converts 64-bit thread fields to stable strings', () => {
    const thread = model.Thread.create({
      model: {
        id: Long.fromString('9007199254740993'),
        createdAt: { seconds: Long.fromString('1700000000') },
      },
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
      identityName: '',
      createdAt: '2023-11-14T22:13:20.000Z',
      tags: [{ id: '9', name: 'test' }],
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
      model: {
        id: Long.fromString('9007199254740994'),
        createdAt: { seconds: Long.fromString('1700000000') },
      },
      threadId: Long.fromString('88'),
      thread: { title: 'Thread title' },
      identity: { code: 'reply-identity' },
      replyToPostId: { value: Long.fromString('77') },
      replyToIdentityCode: { value: 'target-identity' },
      replyToFloor: { value: Long.fromString('1') },
      replyToPost: {
        model: { id: Long.fromString('77') },
        floor: 1,
        identity: { code: 'target-identity' },
        preview: 'target preview',
      },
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
      identityName: 'reply-identity',
      createdAt: '2023-11-14T22:13:20.000Z',
      replyTo: {
        id: '77',
        floor: '1',
        identityName: 'target-identity',
        preview: 'target preview',
      },
    });
    expect(normalizeNotification(notification)).toMatchObject({
      id: '9007199254740995',
      type: model.NotificationType.POSTREPLIED,
      targetId: '92',
      lastUpdateAt: '1700000000000',
      updatedAt: '1970-01-01T00:28:20.000Z',
      hasRead: true,
    });
  });

  it('recognizes nanosecond notification cursors when formatting time', () => {
    const notification = model.Notification.create({
      lastUpdateAt: Long.fromString('1700000000000000000'),
    });

    expect(normalizeNotification(notification).updatedAt).toBe('2023-11-14T22:13:20.000Z');
  });

  it('degrades an unrepresentable notification timestamp instead of throwing', () => {
    expect(
      normalizeNotification({ lastUpdateAt: 1e30 } as model.Notification.$Properties).updatedAt,
    ).toBe('');
  });

  it('normalizes identity quota as lossless strings', () => {
    expect(
      normalizeIdentityQuota(
        model.QuotaResponse.create({
          monthlyRemain: Long.fromString('9007199254740993'),
          remain: Long.fromString('4'),
        }),
      ),
    ).toEqual({ monthlyRemain: '9007199254740993', remain: '4' });
  });
});
