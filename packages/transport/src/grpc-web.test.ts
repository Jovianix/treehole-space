import { describe, expect, it, vi } from 'vitest';

import { GrpcWebTransport } from './index.js';

function frame(flags: number, payload: Uint8Array): Uint8Array {
  const result = new Uint8Array(5 + payload.length);
  result[0] = flags;
  new DataView(result.buffer).setUint32(1, payload.length);
  result.set(payload, 5);
  return result;
}

function responseBody(bytes: Uint8Array): ArrayBuffer {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  return buffer;
}

describe('GrpcWebTransport', () => {
  it('binds the platform fetch receiver for browser IDL methods', async () => {
    const originalFetch = globalThis.fetch;
    const contextSensitiveFetch = vi.fn(function (this: typeof globalThis) {
      if (this !== globalThis) {
        throw new TypeError('Illegal invocation');
      }

      const trailer = new TextEncoder().encode('grpc-status: 0\r\n');
      return Promise.resolve(new Response(responseBody(frame(0x80, trailer)), { status: 200 }));
    }) as typeof fetch;

    globalThis.fetch = contextSensitiveFetch;
    try {
      const result = await new GrpcWebTransport({ host: 'https://example.test' }).unary(
        '/model.TreeHole/Ping',
        new Uint8Array(),
      );

      expect(result.grpcStatus).toBe(0);
      expect(contextSensitiveFetch).toHaveBeenCalledOnce();
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('sends an empty Ping frame and parses a successful response', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async (input, init) => {
      expect(input).toBe('https://example.test/model.TreeHole/Ping');
      expect(init?.method).toBe('POST');
      expect(init?.headers).toMatchObject({
        accept: 'application/grpc-web+proto',
        'content-type': 'application/grpc-web+proto',
        'x-grpc-web': '1',
        'x-user-agent': 'grpc-web-javascript/0.1',
      });
      expect(Array.from(new Uint8Array(init?.body as ArrayBuffer))).toEqual([0, 0, 0, 0, 0]);

      const trailer = new TextEncoder().encode('grpc-status: 0\r\n');
      return new Response(responseBody(frame(0x80, trailer)), { status: 200 });
    });

    const result = await new GrpcWebTransport({
      host: 'https://example.test/',
      fetchImpl,
    }).unary('/model.TreeHole/Ping', new Uint8Array());

    expect(result.grpcStatus).toBe(0);
    expect(result.data.byteLength).toBe(0);
  });

  it.each(['0junk', '0.5', '-1', '', '0x0'])('rejects malformed grpc-status %j', async (status) => {
    const transport = new GrpcWebTransport({
      host: 'https://example.test',
      fetchImpl: async () => new Response(null, { headers: { 'grpc-status': status } }),
    });
    await expect(transport.unary('/model.TreeHole/Ping', new Uint8Array())).rejects.toThrow(
      'invalid grpc-status',
    );
  });

  it('lets trailer frames override grpc-status and grpc-message headers', async () => {
    const trailer = new TextEncoder().encode('grpc-status: 0\r\ngrpc-message: trailer-message\r\n');
    const transport = new GrpcWebTransport({
      host: 'https://example.test',
      fetchImpl: async () =>
        new Response(responseBody(frame(0x80, trailer)), {
          status: 200,
          headers: { 'grpc-status': '13', 'grpc-message': 'header-message' },
        }),
    });

    const result = await transport.unary('/model.TreeHole/Ping', new Uint8Array());
    expect(result.grpcStatus).toBe(0);
    expect(result.grpcMessage).toBe('trailer-message');
  });

  it('preserves HTTP status on a non-gRPC error page', async () => {
    const transport = new GrpcWebTransport({
      host: 'https://example.test',
      fetchImpl: async () =>
        new Response('<html>unavailable</html>', {
          status: 525,
          headers: { 'content-type': 'text/html' },
        }),
    });
    await expect(transport.unary('/model.TreeHole/Ping', new Uint8Array())).rejects.toMatchObject({
      httpStatus: 525,
      code: undefined,
    });
  });

  it('preserves gRPC errors sent in headers without a response body', async () => {
    const transport = new GrpcWebTransport({
      host: 'https://example.test',
      fetchImpl: async () => new Response(null, { status: 403, headers: { 'grpc-status': '7' } }),
    });
    await expect(transport.unary('/model.TreeHole/Ping', new Uint8Array())).rejects.toMatchObject({
      httpStatus: 403,
      code: 7,
    });
  });

  it('passes the raw authorization token and exposes grpc errors', async () => {
    const fetchImpl = vi.fn<typeof fetch>(async (_input, init) => {
      expect(init?.headers).toMatchObject({ authorization: 'raw-token' });
      const trailer = new TextEncoder().encode(
        'grpc-status: 3\r\ngrpc-message: missing%20metadata\r\n',
      );
      return new Response(responseBody(frame(0x80, trailer)), { status: 200 });
    });

    await expect(
      new GrpcWebTransport({ host: 'https://example.test', fetchImpl }).unary(
        'model.TreeHole/GetProfile',
        new Uint8Array(),
        { token: 'raw-token' },
      ),
    ).rejects.toMatchObject({
      code: 3,
      grpcMessage: 'missing metadata',
      message: 'missing metadata',
    });
  });
});
