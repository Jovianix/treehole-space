import { model } from '@treehole/proto';
import Long from 'long';
import { describe, expect, it } from 'vitest';

import { normalizeSiteConfig, normalizeThread, normalizeUser } from './normalizers.js';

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
      account: 'alice',
      identities: [{}, {}],
      status: model.UserStatus.USERSTATUSNORMAL,
      role: model.UserRole.USERROLENORMAL,
    });

    expect(normalizeUser(user)).toEqual({
      account: 'alice',
      identityCount: 2,
      status: model.UserStatus.USERSTATUSNORMAL,
      role: model.UserRole.USERROLENORMAL,
    });
  });
});
