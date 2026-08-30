import { model } from '@treehole/proto';
import type { UnaryResult, UnaryTransport } from '@treehole/transport';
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
