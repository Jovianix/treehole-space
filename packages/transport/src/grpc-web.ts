import { GrpcWebError, GrpcWebProtocolError } from './errors.js';
import { concatBytes, decodeFrames, encodeDataFrame } from './frame.js';

const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_CONTENT_TYPE = 'application/grpc-web+proto';
const DEFAULT_USER_AGENT = 'grpc-web-javascript/0.1';

export interface GrpcWebTransportOptions {
  host: string;
  fetchImpl?: typeof fetch;
  defaultTimeoutMs?: number;
}

export interface UnaryCallOptions {
  token?: string;
  timeoutMs?: number;
  signal?: AbortSignal;
  metadata?: Readonly<Record<string, string>>;
}

export interface UnaryResult {
  readonly data: Uint8Array;
  readonly httpStatus: number;
  readonly grpcStatus: number;
  readonly grpcMessage?: string;
  readonly trailers: Readonly<Record<string, string>>;
}

export interface UnaryTransport {
  unary(method: string, requestBytes: Uint8Array, options?: UnaryCallOptions): Promise<UnaryResult>;
}

export class GrpcWebTransport implements UnaryTransport {
  private readonly host: string;
  private readonly fetchImpl: typeof fetch;
  private readonly defaultTimeoutMs: number;

  constructor(options: GrpcWebTransportOptions) {
    this.host = normalizeHost(options.host);
    const fetchImpl = options.fetchImpl ?? globalThis.fetch;
    if (typeof fetchImpl !== 'function') {
      throw new Error('gRPC-Web transport requires a fetch implementation');
    }
    // Browser Window.fetch is an IDL method and rejects calls whose receiver
    // is not Window. Bind both the platform default and injected implementations
    // once so later property calls cannot lose their expected context.
    this.fetchImpl = fetchImpl.bind(globalThis);
    this.defaultTimeoutMs = options.defaultTimeoutMs ?? DEFAULT_TIMEOUT_MS;
  }

  async unary(
    method: string,
    requestBytes: Uint8Array,
    options: UnaryCallOptions = {},
  ): Promise<UnaryResult> {
    const controller = new AbortController();
    const timeoutMs = options.timeoutMs ?? this.defaultTimeoutMs;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const removeAbortListener = forwardAbort(options.signal, controller);

    try {
      const requestBody = encodeDataFrame(requestBytes).buffer;
      const response = await this.fetchImpl(`${this.host}${normalizeMethod(method)}`, {
        method: 'POST',
        headers: {
          accept: DEFAULT_CONTENT_TYPE,
          'content-type': DEFAULT_CONTENT_TYPE,
          'x-grpc-web': '1',
          'x-user-agent': DEFAULT_USER_AGENT,
          ...(options.token ? { authorization: options.token } : {}),
          ...(options.metadata ?? {}),
        },
        body: requestBody,
        signal: controller.signal,
      });

      const mediaType = response.headers
        .get('content-type')
        ?.split(';', 1)[0]
        ?.trim()
        .toLowerCase();
      if (
        !response.ok &&
        mediaType !== DEFAULT_CONTENT_TYPE &&
        mediaType !== 'application/grpc-web'
      ) {
        if (response.headers.has('grpc-status')) {
          return parseUnaryResponse(response.status, response.headers, new Uint8Array());
        }
        throw new GrpcWebError(`HTTP ${response.status}`, { httpStatus: response.status });
      }
      const responseBytes = new Uint8Array(await response.arrayBuffer());
      return parseUnaryResponse(response.status, response.headers, responseBytes);
    } catch (error) {
      if (error instanceof GrpcWebError || error instanceof GrpcWebProtocolError) {
        throw error;
      }

      if (isAbortError(error)) {
        throw new GrpcWebError('gRPC-Web request timed out or was cancelled', {
          httpStatus: 0,
        });
      }

      const message = error instanceof Error ? error.message : 'unknown network error';
      throw new GrpcWebError(`gRPC-Web request failed: ${message}`, { httpStatus: 0 });
    } finally {
      clearTimeout(timeoutId);
      removeAbortListener();
    }
  }
}

function parseUnaryResponse(
  httpStatus: number,
  headers: Headers,
  responseBytes: Uint8Array,
): UnaryResult {
  const frames = decodeFrames(responseBytes);
  const dataChunks: Uint8Array[] = [];
  const trailers: Record<string, string> = {};

  for (const frame of frames) {
    if (frame.isTrailer) {
      Object.assign(trailers, parseTrailerBlock(frame.payload));
    } else {
      dataChunks.push(frame.payload);
    }
  }

  for (const [name, value] of headers.entries()) {
    const normalizedName = name.toLowerCase();
    if (normalizedName !== 'grpc-status' && normalizedName !== 'grpc-message') continue;
    // Trailers are authoritative; headers only fill in what the trailer block omitted.
    if (trailers[normalizedName] === undefined) trailers[normalizedName] = value;
  }

  const statusText = trailers['grpc-status'];
  if (statusText === undefined) {
    throw new GrpcWebError('gRPC-Web response did not include grpc-status', {
      httpStatus,
      trailers,
    });
  }

  const grpcStatus = Number(statusText);
  if (!/^\d+$/.test(statusText) || !Number.isSafeInteger(grpcStatus)) {
    throw new GrpcWebProtocolError(`invalid grpc-status: ${statusText}`);
  }

  const grpcMessage = decodeGrpcMessage(trailers['grpc-message']);
  const result: UnaryResult = {
    data: concatBytes(dataChunks),
    httpStatus,
    grpcStatus,
    ...(grpcMessage ? { grpcMessage } : {}),
    trailers: Object.freeze({ ...trailers }),
  };

  if (!responseIsSuccessful(httpStatus, grpcStatus)) {
    throw new GrpcWebError(grpcMessage ?? `gRPC status ${grpcStatus}`, {
      code: grpcStatus,
      grpcMessage,
      httpStatus,
      trailers,
    });
  }

  return result;
}

function parseTrailerBlock(payload: Uint8Array): Record<string, string> {
  const text = new TextDecoder().decode(payload);
  const trailers: Record<string, string> = {};

  for (const line of text.split(/\r?\n/)) {
    const separator = line.indexOf(':');
    if (separator <= 0) {
      continue;
    }

    const name = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (name) {
      trailers[name] = value;
    }
  }

  return trailers;
}

function decodeGrpcMessage(value: string | undefined): string | undefined {
  if (value === undefined || value === '') {
    return undefined;
  }

  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function responseIsSuccessful(httpStatus: number, grpcStatus: number): boolean {
  return httpStatus >= 200 && httpStatus < 300 && grpcStatus === 0;
}

function normalizeHost(host: string): string {
  const normalized = host.trim().replace(/\/+$/, '');
  if (!normalized) {
    throw new Error('gRPC-Web host must not be empty');
  }
  return normalized;
}

function normalizeMethod(method: string): string {
  const normalized = method.startsWith('/') ? method : `/${method}`;
  if (!normalized.startsWith('/model.TreeHole/')) {
    throw new Error(`unsupported TreeHole method path: ${method}`);
  }
  return normalized;
}

function forwardAbort(signal: AbortSignal | undefined, controller: AbortController): () => void {
  if (!signal) {
    return () => undefined;
  }

  if (signal.aborted) {
    controller.abort(signal.reason);
    return () => undefined;
  }

  const onAbort = () => controller.abort(signal.reason);
  signal.addEventListener('abort', onAbort, { once: true });
  return () => signal.removeEventListener('abort', onAbort);
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}
