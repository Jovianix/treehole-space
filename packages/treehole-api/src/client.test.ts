import { model } from '@treehole/proto';
import type { UnaryResult, UnaryTransport } from '@treehole/transport';
import Long from 'long';
import { describe, expect, it } from 'vitest';

import { TreeHoleClient, normalizeSjtuAccount, normalizeVerificationCode } from './client.js';

const successfulTransport: Omit<UnaryResult, 'data'> = {
  httpStatus: 200,
  grpcStatus: 0,
  trailers: Object.freeze({ 'grpc-status': '0' }),
};

describe('TreeHoleClient', () => {
  it('encodes Ping as an empty protobuf message', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        expect(method).toBe('/model.TreeHole/Ping');
        expect(requestBytes.byteLength).toBe(0);
        return { ...successfulTransport, data: new Uint8Array() };
      },
    };

    const result = await new TreeHoleClient(transport).ping();
    expect(result.transport.grpcStatus).toBe(0);
  });

  it('requests an email code with the Web login source and account prefix', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        expect(method).toBe('/model.TreeHole/GetOAuthConfig');
        const request = model.OAuthConfigRequest.decode(requestBytes);
        expect(request.channel).toBe(model.OAuthLoginChannel.LOGINWITHSJTUMAIL);
        expect(request.source).toBe(model.LoginSource.LOGINSOURCEWEB);
        expect(request.account).toBe('alice');

        return {
          ...successfulTransport,
          data: model.OAuthConfigResponse.encode({ scopes: [] }).finish(),
        };
      },
    };

    await new TreeHoleClient(transport).requestEmailCode('alice@sjtu.edu.cn');
  });

  it('exchanges a six-digit email code for a token', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        expect(method).toBe('/model.TreeHole/OAuthLogin');
        const request = model.OAuthLoginRequest.decode(requestBytes);
        expect(request.code).toBe('123456');
        expect(request.channel).toBe(model.OAuthLoginChannel.LOGINWITHSJTUMAIL);
        expect(request.source).toBe(model.LoginSource.LOGINSOURCEWEB);
        expect(request.webSource).toBe(model.WebSource.WEBSOURCEPRODSERVER);

        return {
          ...successfulTransport,
          data: model.OAuthLoginResponse.encode({ token: 'test-token' }).finish(),
        };
      },
    };

    const result = await new TreeHoleClient(transport).loginWithEmailCode('alice', '123456');
    expect(result.response.token).toBe('test-token');
  });

  it('injects the configured raw token into authenticated core requests', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes, options) {
        expect(method).toBe('/model.TreeHole/GetProfile');
        expect(requestBytes.byteLength).toBe(0);
        expect(options?.token).toBe('saved-session-token');
        return {
          ...successfulTransport,
          data: model.User.encode({ identities: [] }).finish(),
        };
      },
    };

    const result = await new TreeHoleClient(transport, {
      token: 'saved-session-token',
    }).getProfile();
    expect(result.response.identities).toHaveLength(0);
  });

  it('encodes the core directory and timeline request shapes', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        if (method === '/model.TreeHole/GetAllCategories') {
          expect(requestBytes.byteLength).toBe(0);
          return {
            ...successfulTransport,
            data: model.CategoriesResponse.encode({ categories: [] }).finish(),
          };
        }

        if (method === '/model.TreeHole/GetBrowsableTags') {
          expect(requestBytes.byteLength).toBe(0);
          return {
            ...successfulTransport,
            data: model.TagsResponse.encode({ tags: [] }).finish(),
          };
        }

        if (method === '/model.TreeHole/GetAllTags') {
          const request = model.TagsRequest.decode(requestBytes);
          expect(request.all).toBe(true);
          return {
            ...successfulTransport,
            data: model.TagsResponse.encode({ tags: [] }).finish(),
          };
        }

        if (method === '/model.TreeHole/GetLatestThreads') {
          const request = model.ThreadsQueryRequest.decode(requestBytes);
          expect(request.last.toString()).toBe('123456789012345');
          expect(request.size).toBe(20);
          expect(request.sort).toBe(model.Sort.SORTDESC);
          expect(request.categoryId.toString()).toBe('42');
          expect(request.tagIds.map((value) => value.toString())).toEqual(['7', '8']);
          return {
            ...successfulTransport,
            data: model.ThreadsResponse.encode({ threads: [] }).finish(),
          };
        }

        throw new Error(`unexpected method: ${method}`);
      },
    };
    const client = new TreeHoleClient(transport);

    await client.getAllCategories();
    await client.getBrowsableTags();
    await client.getAllTags({ all: true });
    await client.getLatestThreads({
      last: '123456789012345',
      size: 20,
      categoryId: '42',
      tagIds: ['7', '8'],
    });
  });

  it('encodes thread detail and posts pagination with lossless ids', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        if (method === '/model.TreeHole/GetThread') {
          const request = model.PostsQueryRequest.decode(requestBytes);
          expect(request.threadId.toString()).toBe('9007199254740993');
          return {
            ...successfulTransport,
            data: model.Thread.encode({ model: { id: Long.fromString('9') } }).finish(),
          };
        }

        expect(method).toBe('/model.TreeHole/GetThreadPostsEx');
        const request = model.PostsQueryRequestEx.decode(requestBytes);
        expect(request.threadId.toString()).toBe('9007199254740993');
        expect(request.top.toString()).toBe('0');
        expect(request.last.toString()).toBe('12');
        expect(request.size).toBe(15);
        expect(request.sort).toBe(model.Sort.SORTASC);
        expect(request.onlyAuthor).toBe(false);
        expect(request.direction).toBe(model.LoadDirection.LOADDIRECTIONDOWN);
        return {
          ...successfulTransport,
          data: model.PostsResponse.encode({ posts: [], total: Long.fromString('0') }).finish(),
        };
      },
    };
    const client = new TreeHoleClient(transport);

    await client.getThread('9007199254740993');
    await client.getThreadPostsEx({
      threadId: '9007199254740993',
      top: 0,
      last: '12',
      size: 15,
      sort: model.Sort.SORTASC,
      onlyAuthor: false,
      direction: model.LoadDirection.LOADDIRECTIONDOWN,
    });
  });

  it('sets the statistics flag only for a detail read', async () => {
    const requests: model.PostsQueryRequest[] = [];
    const client = new TreeHoleClient({
      async unary(_method, bytes) {
        requests.push(model.PostsQueryRequest.decode(bytes));
        return { ...successfulTransport, data: new Uint8Array() };
      },
    });
    await client.getThread('9');
    await client.getThread('9', { shouldStatistic: true });
    expect(Object.hasOwn(requests[0], 'shouldStatistic')).toBe(false);
    expect(requests[1].shouldStatistic).toBe(true);
  });

  it('accepts exact 64-bit bounds and rejects values that would wrap before transport', async () => {
    const submitted: string[] = [];
    const client = new TreeHoleClient({
      async unary(method, bytes) {
        const value = method.endsWith('/GetThread')
          ? model.PostsQueryRequest.decode(bytes).threadId
          : model.ThreadsQueryRequest.decode(bytes).last;
        submitted.push(value.toString());
        return { ...successfulTransport, data: new Uint8Array() };
      },
    });
    await client.getThread(Long.MAX_UNSIGNED_VALUE);
    await client.getLatestThreads({ last: -(1n << 63n) });
    await client.getLatestThreads({ last: Long.MAX_VALUE.toString() });
    for (const id of [
      '18446744073709551616',
      1n << 64n,
      Long.NEG_ONE,
      -1,
      Number.MAX_SAFE_INTEGER + 1,
    ]) {
      await expect(client.getThread(id)).rejects.toThrow('invalid uint64');
    }
    for (const last of [Long.MAX_UNSIGNED_VALUE, '9223372036854775808', -(1n << 63n) - 1n]) {
      await expect(client.getLatestThreads({ last })).rejects.toThrow('invalid int64');
    }
    expect(submitted).toEqual([
      '18446744073709551615',
      '-9223372036854775808',
      '9223372036854775807',
    ]);
  });

  it('encodes personal thread and post pagination requests', async () => {
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        if (
          method === '/model.TreeHole/GetUserThreads' ||
          method === '/model.TreeHole/GetUserFavThreads'
        ) {
          const request = model.ThreadsQueryRequest.decode(requestBytes);
          expect(request.last.toString()).toBe('1700000000000');
          expect(request.size).toBe(20);
          expect(request.sort).toBe(model.Sort.SORTDESC);
          return {
            ...successfulTransport,
            data: model.ThreadsResponse.encode({ threads: [] }).finish(),
          };
        }

        expect(method).toBe('/model.TreeHole/GetUserPosts');
        const request = model.PostsQueryRequest.decode(requestBytes);
        expect(request.last.toString()).toBe('9007199254740993');
        expect(request.size).toBe(20);
        expect(request.sort).toBe(model.Sort.SORTDESC);
        return {
          ...successfulTransport,
          data: model.PostsResponse.encode({ posts: [], total: 0 }).finish(),
        };
      },
    };
    const client = new TreeHoleClient(transport);

    await client.getUserThreads({ last: '1700000000000', size: 20 });
    await client.getUserFavThreads({ last: '1700000000000', size: 20 });
    await client.getUserPosts({
      last: '9007199254740993',
      size: 20,
      sort: model.Sort.SORTDESC,
    });
  });

  it('encodes notification pagination and read-only personal metadata requests', async () => {
    const emptyRequestMethods = new Set([
      '/model.TreeHole/GetUnreadNotificationCount',
      '/model.TreeHole/GetCreateIdentityQuota',
      '/model.TreeHole/GetPunishments',
      '/model.TreeHole/GetUserStats',
    ]);
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        if (method === '/model.TreeHole/GetAllNotifications') {
          const request = model.NotificationQueryRequest.decode(requestBytes);
          expect(request.last.toString()).toBe('1700000000000');
          expect(request.pageSize.toString()).toBe('10');
          expect(request.onlyUnread).toBe(true);
          return {
            ...successfulTransport,
            data: model.NotificationResponse.encode({ notifications: [] }).finish(),
          };
        }

        expect(emptyRequestMethods.has(method)).toBe(true);
        expect(requestBytes.byteLength).toBe(0);
        if (method === '/model.TreeHole/GetUnreadNotificationCount') {
          return { ...successfulTransport, data: model.CountReply.encode({ count: 0 }).finish() };
        }
        if (method === '/model.TreeHole/GetCreateIdentityQuota') {
          return {
            ...successfulTransport,
            data: model.QuotaResponse.encode({ remain: 0, monthlyRemain: 0 }).finish(),
          };
        }
        if (method === '/model.TreeHole/GetPunishments') {
          return {
            ...successfulTransport,
            data: model.PunishmentsResponse.encode({ punishments: [] }).finish(),
          };
        }
        return {
          ...successfulTransport,
          data: model.UserStatsResponse.encode({}).finish(),
        };
      },
    };
    const client = new TreeHoleClient(transport);

    await client.getAllNotifications({
      last: '1700000000000',
      pageSize: 10,
      onlyUnread: true,
    });
    await client.getUnreadNotificationCount();
    await client.getCreateIdentityQuota();
    await client.getPunishments();
    await client.getUserStats();
  });

  it('encodes interaction and identity mutation requests', async () => {
    const interactionId = '9007199254740993';
    const transport: UnaryTransport = {
      async unary(method, requestBytes) {
        if (method === '/model.TreeHole/RateThread' || method === '/model.TreeHole/RatePost') {
          const request = model.RateRequest.decode(requestBytes);
          expect(request.id.toString()).toBe(interactionId);
          expect(request.type).toBe(model.RateType.RATETYPEHATE);
          return {
            ...successfulTransport,
            data: method.endsWith('RateThread')
              ? model.Thread.encode({ model: { id: Long.fromString('1') } }).finish()
              : model.Post.encode({ model: { id: Long.fromString('2') } }).finish(),
          };
        }

        if (method === '/model.TreeHole/FavThread') {
          const request = model.FavRequest.decode(requestBytes);
          expect(request.id.toString()).toBe(interactionId);
          expect(request.isFav).toBe(false);
          return {
            ...successfulTransport,
            data: model.Thread.encode({ model: { id: Long.fromString('1') } }).finish(),
          };
        }

        if (
          method === '/model.TreeHole/AppreciateThread' ||
          method === '/model.TreeHole/AppreciatePost'
        ) {
          const request = model.AppreciateRequest.decode(requestBytes);
          expect(request.id.toString()).toBe(interactionId);
          expect(request.amount).toBe(1);
          return {
            ...successfulTransport,
            data: method.endsWith('AppreciateThread')
              ? model.Thread.encode({ model: { id: Long.fromString('1') } }).finish()
              : model.Post.encode({ model: { id: Long.fromString('2') } }).finish(),
          };
        }

        if (method === '/model.TreeHole/SetActiveIdentity') {
          const request = model.IDRequest.decode(requestBytes);
          expect(request.id.toString()).toBe(interactionId);
          return {
            ...successfulTransport,
            data: model.User.encode({ identities: [] }).finish(),
          };
        }

        if (method === '/model.TreeHole/CreateIdentity') {
          expect(requestBytes.byteLength).toBe(0);
          return {
            ...successfulTransport,
            data: model.User.encode({ identities: [] }).finish(),
          };
        }

        expect(method).toBe('/model.TreeHole/DisableIdentity');
        const request = model.Identity.decode(requestBytes);
        expect(request.model?.id?.toString()).toBe(interactionId);
        return {
          ...successfulTransport,
          data: model.User.encode({ identities: [] }).finish(),
        };
      },
    };
    const client = new TreeHoleClient(transport);

    await client.rateThread({ id: interactionId, type: model.RateType.RATETYPEHATE });
    await client.ratePost({ id: interactionId, type: model.RateType.RATETYPEHATE });
    await client.favThread({ id: interactionId, isFav: false });
    await client.appreciateThread({ id: interactionId, amount: 1 });
    await client.appreciatePost({ id: interactionId, amount: 1 });
    await client.setActiveIdentity(interactionId);
    await client.createIdentity();
    await client.disableIdentity(interactionId);
  });

  it('rejects an empty search keyword before making a request', async () => {
    const transport: UnaryTransport = {
      async unary() {
        throw new Error('transport should not be called');
      },
    };

    await expect(new TreeHoleClient(transport).searchThreads('   ')).rejects.toThrow(
      'search keyword must not be empty',
    );
  });
});

describe('email login input validation', () => {
  it('normalizes an SJTU email address to its account prefix', () => {
    expect(normalizeSjtuAccount(' alice@sjtu.edu.cn ')).toBe('alice');
  });

  it('rejects other email domains', () => {
    expect(() => normalizeSjtuAccount('alice@example.com')).toThrow();
  });

  it('requires a six-digit verification code', () => {
    expect(normalizeVerificationCode(' 123456 ')).toBe('123456');
    expect(() => normalizeVerificationCode('12345')).toThrow();
  });
});
