export class GrpcWebError extends Error {
  readonly code: number | undefined;
  readonly grpcMessage: string | undefined;
  readonly httpStatus: number;
  readonly trailers: Readonly<Record<string, string>>;

  constructor(
    message: string,
    options: {
      code?: number;
      grpcMessage?: string;
      httpStatus: number;
      trailers?: Record<string, string>;
    },
  ) {
    super(message);
    this.name = 'GrpcWebError';
    this.code = options.code;
    this.grpcMessage = options.grpcMessage;
    this.httpStatus = options.httpStatus;
    this.trailers = Object.freeze({ ...(options.trailers ?? {}) });
  }
}

export class GrpcWebProtocolError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'GrpcWebProtocolError';
  }
}
