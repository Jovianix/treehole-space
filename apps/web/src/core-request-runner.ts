import { TreeHoleClient } from '@treehole/api';
import { model } from '@treehole/proto';
import { GrpcWebTransport, type UnaryResult } from '@treehole/transport';

/** The small, read-only RPC set used by the first browser smoke-test page. */
export const CORE_REQUEST_NAMES = [
  'Ping',
  'GetSiteConfig',
  'GetProfile',
  'GetAllCategories',
  'GetAllTags',
  'GetBrowsableTags',
  'GetLatestThreads',
  'GetHottestThreads',
] as const;

export type CoreRequestName = (typeof CORE_REQUEST_NAMES)[number];

export interface RpcResultLike<T = unknown> {
  readonly response: T;
  readonly transport: UnaryResult;
}

export type CoreRequestClient = TreeHoleClient;

/**
 * Create an API client whose transport adds the browser-provided token to every
 * unary call. The token remains in memory only; this adapter never logs or
 * persists it.
 */
export function createCoreRequestClient(host: string, token: string): CoreRequestClient {
  const transport = new GrpcWebTransport({ host: normalizeHost(host) });

  // The API package owns protobuf encoding/decoding; the web shell only supplies
  // the transport and invokes its typed read-only methods.
  return new TreeHoleClient(transport, token ? { token } : {});
}

export function runCoreRequest(
  client: CoreRequestClient,
  name: CoreRequestName,
): Promise<RpcResultLike> {
  switch (name) {
    case 'Ping':
      return client.ping();
    case 'GetSiteConfig':
      return client.getSiteConfig();
    case 'GetProfile':
      return client.getProfile();
    case 'GetAllCategories':
      return client.getAllCategories();
    case 'GetAllTags':
      return client.getAllTags({ all: true });
    case 'GetBrowsableTags':
      return client.getBrowsableTags();
    case 'GetLatestThreads':
      return client.getLatestThreads({
        last: 0,
        size: 20,
        sort: model.Sort.SORTDESC,
      });
    case 'GetHottestThreads':
      return client.getHottestThreads({
        last: 0,
        size: 20,
        sort: model.Sort.SORTPOPULAR,
      });
    default:
      return assertNever(name);
  }
}

export function runThreadRequest(
  client: CoreRequestClient,
  threadId: string,
): Promise<RpcResultLike> {
  return client.getThread(normalizeThreadId(threadId));
}

export function runThreadPostsRequest(
  client: CoreRequestClient,
  threadId: string,
): Promise<RpcResultLike> {
  return client.getThreadPostsEx({
    threadId: normalizeThreadId(threadId),
    size: 20,
  });
}

function normalizeThreadId(threadId: string): string {
  const normalized = threadId.trim();
  if (!/^\d+$/.test(normalized)) {
    throw new Error('thread id must contain only digits');
  }
  return normalized;
}

function normalizeHost(host: string): string {
  const normalized = host.trim().replace(/\/+$/, '');
  if (!normalized) {
    throw new Error('host must not be empty');
  }
  return normalized;
}

function assertNever(value: never): never {
  throw new Error(`unsupported core request: ${String(value)}`);
}
