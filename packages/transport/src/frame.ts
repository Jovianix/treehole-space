import { GrpcWebProtocolError } from './errors.js';

const FRAME_HEADER_SIZE = 5;
const COMPRESSED_FLAG = 0x01;
const TRAILER_FLAG = 0x80;
const MAX_UINT32 = 0xffffffff;

export interface GrpcWebFrame {
  readonly flags: number;
  readonly payload: Uint8Array;
  readonly isTrailer: boolean;
}

export function encodeDataFrame(payload: Uint8Array): Uint8Array<ArrayBuffer> {
  if (payload.byteLength > MAX_UINT32) {
    throw new GrpcWebProtocolError('gRPC-Web payload is larger than uint32');
  }

  const frame = new Uint8Array(FRAME_HEADER_SIZE + payload.byteLength);
  const view = new DataView(frame.buffer, frame.byteOffset, frame.byteLength);
  view.setUint8(0, 0);
  view.setUint32(1, payload.byteLength, false);
  frame.set(payload, FRAME_HEADER_SIZE);
  return frame;
}

export function decodeFrames(bytes: Uint8Array): GrpcWebFrame[] {
  const frames: GrpcWebFrame[] = [];
  let offset = 0;

  while (offset < bytes.byteLength) {
    if (bytes.byteLength - offset < FRAME_HEADER_SIZE) {
      throw new GrpcWebProtocolError('truncated gRPC-Web frame header');
    }

    const view = new DataView(bytes.buffer, bytes.byteOffset + offset, FRAME_HEADER_SIZE);
    const flags = view.getUint8(0);
    const payloadLength = view.getUint32(1, false);
    const payloadStart = offset + FRAME_HEADER_SIZE;
    const payloadEnd = payloadStart + payloadLength;

    if (payloadEnd > bytes.byteLength) {
      throw new GrpcWebProtocolError('truncated gRPC-Web frame payload');
    }

    if ((flags & COMPRESSED_FLAG) !== 0) {
      throw new GrpcWebProtocolError('compressed gRPC-Web frames are not supported');
    }

    frames.push({
      flags,
      payload: bytes.slice(payloadStart, payloadEnd),
      isTrailer: (flags & TRAILER_FLAG) !== 0,
    });
    offset = payloadEnd;
  }

  return frames;
}

export function concatBytes(chunks: readonly Uint8Array[]): Uint8Array {
  const totalLength = chunks.reduce((total, chunk) => total + chunk.byteLength, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;

  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return result;
}
