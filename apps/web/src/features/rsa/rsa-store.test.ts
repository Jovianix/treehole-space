import { describe, expect, it, vi } from 'vitest';

import { generateKeyPair } from './rsa-crypto';
import {
  RSA_STORAGE_KEY,
  createRsaKeyStore,
  parseStoredKeys,
  type RsaStorageLike,
} from './rsa-store';

function memoryStorage(initial: Record<string, string> = {}): RsaStorageLike & {
  readonly values: Map<string, string>;
} {
  const values = new Map<string, string>(Object.entries(initial));
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
  };
}

describe('parseStoredKeys', () => {
  it('returns an empty list for missing or broken data', () => {
    expect(parseStoredKeys(null)).toEqual([]);
    expect(parseStoredKeys('not json')).toEqual([]);
    expect(parseStoredKeys('{"id":"x"}')).toEqual([]);
  });

  it('filters out malformed entries', () => {
    const valid = {
      id: 'a',
      label: 'A',
      publicKey: 'pub',
      privateKey: 'priv',
      createdAt: '2026-01-01T00:00:00.000Z',
    };
    const raw = JSON.stringify([valid, { id: 'b' }, null, 42]);
    expect(parseStoredKeys(raw)).toEqual([valid]);
  });
});

describe('createRsaKeyStore', () => {
  it('imports a private key and derives its public key', () => {
    const storage = memoryStorage();
    const store = createRsaKeyStore(storage);
    const pem = generateKeyPair(1024);

    const imported = store.importKey({ label: '旧钥匙', privateKey: pem.privateKey });

    expect(imported.label).toBe('旧钥匙');
    expect(imported.publicKey).toBe(pem.publicKey.trim());
    expect(imported.privateKey).toBe(pem.privateKey.trim());
    expect(store.getKeys()).toHaveLength(1);
    expect(JSON.parse(storage.getItem(RSA_STORAGE_KEY) ?? '[]')).toHaveLength(1);
  });

  it('keeps an imported public-only key without a private part', () => {
    const store = createRsaKeyStore(memoryStorage());
    const pem = generateKeyPair(1024);

    const imported = store.importKey({ publicKey: pem.publicKey });

    expect(imported.publicKey).toBe(pem.publicKey.trim());
    expect(imported.privateKey).toBe('');
  });

  it('rejects imports without a usable key', () => {
    const store = createRsaKeyStore(memoryStorage());
    expect(() => store.importKey({})).toThrow('请粘贴可用的 RSA 公钥或私钥。');
    expect(store.getKeys()).toEqual([]);
  });

  it('generates keys with sequential default labels', () => {
    const store = createRsaKeyStore(memoryStorage());

    const first = store.generate(1024);
    const second = store.generate(1024);

    expect(first.label).toBe('密钥 1');
    expect(second.label).toBe('密钥 2');
    expect(store.getKeys().map((key) => key.id)).toEqual([second.id, first.id]);
  });

  it('renames and removes keys', () => {
    const store = createRsaKeyStore(memoryStorage());
    const key = store.importKey({ privateKey: generateKeyPair(1024).privateKey });

    store.rename(key.id, '  日记钥匙 ');
    expect(store.getKeys()[0]?.label).toBe('日记钥匙');

    store.rename(key.id, '   ');
    expect(store.getKeys()[0]?.label).toBe('日记钥匙');

    store.remove(key.id);
    expect(store.getKeys()).toEqual([]);
  });

  it('notifies subscribers on changes and reloads from storage', () => {
    const storage = memoryStorage();
    const store = createRsaKeyStore(storage);
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    const key = store.importKey({ publicKey: generateKeyPair(1024).publicKey });
    expect(listener).toHaveBeenCalledTimes(1);

    storage.setItem(RSA_STORAGE_KEY, '[]');
    store.reload();
    expect(store.getKeys()).toEqual([]);
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    store.remove(key.id);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('loads previously stored keys on creation', () => {
    const pem = generateKeyPair(1024);
    const raw = JSON.stringify([
      {
        id: 'stored',
        label: '已保存',
        publicKey: pem.publicKey.trim(),
        privateKey: pem.privateKey.trim(),
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ]);
    const store = createRsaKeyStore(memoryStorage({ [RSA_STORAGE_KEY]: raw }));

    expect(store.getKeys().map((key) => key.label)).toEqual(['已保存']);
  });

  it('keeps in-memory keys when storage writes fail', () => {
    const storage: RsaStorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error('quota exceeded');
      },
    };
    const store = createRsaKeyStore(storage);

    const key = store.importKey({ publicKey: generateKeyPair(1024).publicKey });

    expect(store.getKeys()).toHaveLength(1);
    expect(store.getKeys()[0]?.id).toBe(key.id);
  });
});
