import { model } from '@treehole/proto';
import type { UnaryResult } from '@treehole/transport';
import type { IdentityQuotaView, IdentityView, RpcResult, TreeHoleClient } from '@treehole/api';
import { describe, expect, it } from 'vitest';

import {
  assertIdentityCanBeDisabled,
  assertIdentityCanBeActivated,
  assertIdentityCreationAvailable,
  executeCreateIdentity,
  executeDisableIdentity,
  executePostRate,
  executeThreadRate,
  rateButtonTarget,
} from './forum-mutations';

const successfulTransport: UnaryResult = {
  data: new Uint8Array(),
  httpStatus: 200,
  grpcStatus: 0,
  trailers: {},
};

describe('forum mutation rules', () => {
  it('clears a thread LIKE before sending a direct HATE request', async () => {
    const calls: model.RateType[] = [];
    const client = {
      rateThread: async ({ type }: { type: model.RateType }) => {
        calls.push(type);
        return result(model.Thread.create({ isHate: type === model.RateType.RATETYPEHATE }));
      },
    } as unknown as TreeHoleClient;

    await executeThreadRate(client, {
      threadId: '11',
      current: { isLike: true, isHate: false },
      button: model.RateType.RATETYPEHATE,
    });

    expect(calls).toEqual([model.RateType.RATETYPENORMAL, model.RateType.RATETYPEHATE]);
  });

  it('uses NORMAL to cancel the active rating when clicking the same button', async () => {
    const calls: model.RateType[] = [];
    const client = {
      rateThread: async ({ type }: { type: model.RateType }) => {
        calls.push(type);
        return result(model.Thread.create({}));
      },
    } as unknown as TreeHoleClient;

    await executeThreadRate(client, {
      threadId: '11',
      current: { isLike: true, isHate: false },
      button: model.RateType.RATETYPELIKE,
    });

    expect(calls).toEqual([model.RateType.RATETYPENORMAL]);
    expect(rateButtonTarget({ isLike: false, isHate: false }, model.RateType.RATETYPEHATE)).toBe(
      model.RateType.RATETYPEHATE,
    );
  });

  it('applies the same clear-then-target rule to posts', async () => {
    const calls: model.RateType[] = [];
    const client = {
      ratePost: async ({ type }: { type: model.RateType }) => {
        calls.push(type);
        return result(model.Post.create({}));
      },
    } as unknown as TreeHoleClient;

    await executePostRate(client, {
      postId: '22',
      current: { isLike: false, isHate: true },
      button: model.RateType.RATETYPELIKE,
    });

    expect(calls).toEqual([model.RateType.RATETYPENORMAL, model.RateType.RATETYPELIKE]);
  });

  it('requires both identity capacity and monthly quota', () => {
    expect(() => assertIdentityCreationAvailable(quota('0', '2'))).toThrow('身份容量');
    expect(() => assertIdentityCreationAvailable(quota('2', '0'))).toThrow('本月');
    expect(() => assertIdentityCreationAvailable(quota('2', '3'))).not.toThrow();
  });

  it('checks the quota before calling CreateIdentity', async () => {
    let called = false;
    const client = {
      createIdentity: async () => {
        called = true;
        return result(model.User.create({}));
      },
    } as unknown as TreeHoleClient;

    await expect(executeCreateIdentity(client, quota('1', '1'))).resolves.toBeDefined();
    expect(called).toBe(true);
    expect(() => executeCreateIdentity(client, quota('0', '1'))).toThrow('身份容量');
  });

  it('protects active, special, and non-normal identities from disable', () => {
    expect(() => assertIdentityCanBeDisabled(identity({ isActive: true }))).toThrow('活跃');
    expect(() => assertIdentityCanBeDisabled(identity({ isSpecial: true }))).toThrow('特殊');
    expect(() =>
      assertIdentityCanBeDisabled(identity({ status: model.IdentityStatus.IDENTITYSTATUSBANNED })),
    ).toThrow('正常');
    expect(() => assertIdentityCanBeDisabled(identity({}))).not.toThrow();
  });

  it('only switches to a valid inactive normal identity', () => {
    expect(() => assertIdentityCanBeActivated(identity({ isActive: true }))).toThrow('已经是');
    expect(() =>
      assertIdentityCanBeActivated(
        identity({ status: model.IdentityStatus.IDENTITYSTATUSDELETED }),
      ),
    ).toThrow('正常');
    expect(() => assertIdentityCanBeActivated(identity({ id: '9001' }))).not.toThrow();
  });

  it('passes the validated identity to the disable RPC', async () => {
    let disabledId = '';
    const client = {
      disableIdentity: async (identityId: string) => {
        disabledId = identityId;
        return result(model.User.create({}));
      },
    } as unknown as TreeHoleClient;

    await executeDisableIdentity(client, identity({ id: '9001' }));
    expect(disabledId).toBe('9001');
  });
});

function result<T>(response: T): RpcResult<T> {
  return { response, transport: successfulTransport };
}

function quota(remain: string, monthlyRemain: string): IdentityQuotaView {
  return { remain, monthlyRemain };
}

function identity(overrides: Partial<IdentityView>): IdentityView {
  return {
    id: '1',
    createdAt: '',
    code: '',
    status: model.IdentityStatus.IDENTITYSTATUSNORMAL,
    type: model.IdentityType.IDENTITYTYPENORMAL,
    isActive: false,
    isSpecial: false,
    remark: '',
    ...overrides,
  };
}
