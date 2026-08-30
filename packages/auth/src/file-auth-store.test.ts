import { mkdtemp, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { FileAuthStore } from './file-auth-store.js';

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { recursive: true, force: true })),
  );
});

async function createStore(): Promise<FileAuthStore> {
  const directory = await mkdtemp(join(tmpdir(), 'treehole-auth-test-'));
  temporaryDirectories.push(directory);
  return new FileAuthStore(directory);
}

describe('FileAuthStore', () => {
  it('persists a session token in a private file', async () => {
    const store = await createStore();
    await store.saveSession({
      version: 1,
      host: 'https://example.test',
      token: 'secret-token',
      createdAt: '2026-08-30T00:00:00.000Z',
    });

    await expect(store.loadSession()).resolves.toMatchObject({ token: 'secret-token' });
    expect((await stat(store.sessionPath)).mode & 0o777).toBe(0o600);
  });

  it('stores and clears pending email authentication state', async () => {
    const store = await createStore();
    await store.savePendingEmailAuth({
      version: 1,
      host: 'https://example.test',
      account: 'alice',
      loginSource: 2,
      webSource: 2,
      requestedAt: '2026-08-30T00:00:00.000Z',
    });

    await expect(store.loadPendingEmailAuth()).resolves.toMatchObject({ account: 'alice' });
    await store.clearPendingEmailAuth();
    await expect(store.loadPendingEmailAuth()).resolves.toBeUndefined();
  });
});
