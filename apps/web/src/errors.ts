import { GrpcWebError } from '@treehole/transport';

export function isThreadNotFound(error: unknown): boolean {
  return error instanceof GrpcWebError && error.code === 2 && error.grpcMessage === '帖子不存在';
}

export function describeRequestError(error: unknown): string {
  if (error instanceof GrpcWebError) {
    const status =
      error.code !== undefined
        ? ` (gRPC ${error.code})`
        : error.httpStatus > 0
          ? ` (HTTP ${error.httpStatus})`
          : '';
    return `${error.grpcMessage ?? error.message}${status}`;
  }
  return error instanceof Error ? error.message : 'request failed';
}
