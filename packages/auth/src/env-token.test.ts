import { describe, expect, it } from 'vitest';

import { requireTreeHoleToken, readTreeHoleToken, TREEHOLE_TOKEN_ENV } from './env-token.js';

describe('environment token', () => {
  it('trims a token and treats empty values as missing', () => {
    expect(readTreeHoleToken({ [TREEHOLE_TOKEN_ENV]: '  secret-token  ' })).toBe('secret-token');
    expect(readTreeHoleToken({ [TREEHOLE_TOKEN_ENV]: '   ' })).toBeUndefined();
    expect(readTreeHoleToken({})).toBeUndefined();
  });

  it('requires a non-empty token for authenticated commands', () => {
    expect(requireTreeHoleToken({ [TREEHOLE_TOKEN_ENV]: 'secret-token' })).toBe('secret-token');
    expect(() => requireTreeHoleToken({})).toThrow(
      `missing ${TREEHOLE_TOKEN_ENV}; set it before running an authenticated command`,
    );
  });
});
