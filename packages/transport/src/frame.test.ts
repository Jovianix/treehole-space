import { describe, expect, it } from 'vitest';

import { decodeFrames, encodeDataFrame } from './frame.js';

describe('gRPC-Web frames', () => {
  it('encodes an empty data frame with a five-byte header', () => {
    expect(Array.from(encodeDataFrame(new Uint8Array()))).toEqual([0, 0, 0, 0, 0]);
  });

  it('decodes data and trailer frames', () => {
    const data = encodeDataFrame(new Uint8Array([1, 2, 3]));
    const trailerPayload = new TextEncoder().encode('grpc-status: 0\r\n');
    const trailer = new Uint8Array(5 + trailerPayload.length);
    trailer[0] = 0x80;
    new DataView(trailer.buffer).setUint32(1, trailerPayload.length);
    trailer.set(trailerPayload, 5);

    const frames = decodeFrames(new Uint8Array([...data, ...trailer]));
    expect(frames).toHaveLength(2);
    expect(Array.from(frames[0].payload)).toEqual([1, 2, 3]);
    expect(frames[0].isTrailer).toBe(false);
    expect(frames[1].isTrailer).toBe(true);
  });

  it('rejects truncated frames', () => {
    expect(() => decodeFrames(new Uint8Array([0, 0, 0]))).toThrow(
      'truncated gRPC-Web frame header',
    );
  });

  it('rejects compressed frames instead of decoding them as protobuf', () => {
    expect(() => decodeFrames(new Uint8Array([0x01, 0, 0, 0, 0]))).toThrow(
      'compressed gRPC-Web frames are not supported',
    );
  });
});
