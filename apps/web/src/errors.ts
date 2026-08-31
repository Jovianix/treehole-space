import { GrpcWebError } from '@treehole/transport';

export function describeRequestError(error: unknown): string {
  if (error instanceof GrpcWebError) {
    const status = error.code === undefined ? '' : ` (gRPC ${error.code})`;
    return `${error.grpcMessage ?? 'gRPC-Web request failed'}${status}`;
  }
  return error instanceof Error ? error.message : 'request failed';
}
