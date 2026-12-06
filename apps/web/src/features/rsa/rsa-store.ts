import { useSyncExternalStore } from 'react';

import {
  derivePublicKey,
  generateKeyPair,
  type RsaKeyBits,
  type RsaKeyPairPem,
} from './rsa-crypto';

export const RSA_STORAGE_KEY = 'treehole_rsa_keys_v1';

export interface RsaKeyPair extends RsaKeyPairPem {
  readonly id: string;
  readonly label: string;
  readonly createdAt: string;
}

export interface RsaStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface ImportRsaKeyInput {
  readonly label?: string;
  readonly publicKey?: string;
  readonly privateKey?: string;
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function isRsaKeyPair(value: unknown): value is RsaKeyPair {
  if (!value || typeof value !== 'object') return false;
  const key = value as Record<string, unknown>;
  return (
    typeof key.id === 'string' &&
    typeof key.label === 'string' &&
    typeof key.publicKey === 'string' &&
    typeof key.privateKey === 'string' &&
    typeof key.createdAt === 'string'
  );
}

export function parseStoredKeys(raw: string | null): RsaKeyPair[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isRsaKeyPair) : [];
  } catch {
    return [];
  }
}

export interface RsaKeyStore {
  getKeys(): readonly RsaKeyPair[];
  subscribe(listener: () => void): () => void;
  reload(): void;
  generate(bits?: RsaKeyBits, label?: string): RsaKeyPair;
  importKey(input: ImportRsaKeyInput): RsaKeyPair;
  rename(id: string, label: string): void;
  remove(id: string): void;
}

export function createRsaKeyStore(storage: RsaStorageLike): RsaKeyStore {
  let keys: RsaKeyPair[] = parseStoredKeys(storage.getItem(RSA_STORAGE_KEY));
  const listeners = new Set<() => void>();

  const emit = () => {
    for (const listener of listeners) listener();
  };

  const setKeys = (next: RsaKeyPair[]) => {
    keys = next;
    try {
      storage.setItem(RSA_STORAGE_KEY, JSON.stringify(keys));
    } catch {
      // Keep the in-memory keys usable when storage is full or blocked.
    }
    emit();
  };

  const nextLabel = (label: string | undefined) => label?.trim() || `密钥 ${keys.length + 1}`;

  return {
    getKeys: () => keys,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    reload: () => {
      keys = parseStoredKeys(storage.getItem(RSA_STORAGE_KEY));
      emit();
    },
    generate: (bits = 2048, label) => {
      const pem = generateKeyPair(bits);
      const key: RsaKeyPair = {
        id: createId(),
        label: nextLabel(label),
        publicKey: pem.publicKey,
        privateKey: pem.privateKey,
        createdAt: new Date().toISOString(),
      };
      setKeys([key, ...keys]);
      return key;
    },
    importKey: ({ label, publicKey = '', privateKey = '' }) => {
      const resolvedPrivate = privateKey.trim();
      const resolvedPublic = publicKey.trim() || derivePublicKey(resolvedPrivate);
      if (!resolvedPublic) {
        throw new Error('请粘贴可用的 RSA 公钥或私钥。');
      }
      const key: RsaKeyPair = {
        id: createId(),
        label: nextLabel(label),
        publicKey: resolvedPublic,
        privateKey: resolvedPrivate,
        createdAt: new Date().toISOString(),
      };
      setKeys([key, ...keys]);
      return key;
    },
    rename: (id, label) => {
      const trimmed = label.trim();
      if (!trimmed) return;
      setKeys(keys.map((key) => (key.id === id ? { ...key, label: trimmed } : key)));
    },
    remove: (id) => {
      setKeys(keys.filter((key) => key.id !== id));
    },
  };
}

function browserStorage(): RsaStorageLike | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function memoryStorage(): RsaStorageLike {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
  };
}

export const rsaKeyStore = createRsaKeyStore(browserStorage() ?? memoryStorage());

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === RSA_STORAGE_KEY) rsaKeyStore.reload();
  });
}

export function useRsaKeys(): readonly RsaKeyPair[] {
  return useSyncExternalStore(rsaKeyStore.subscribe, rsaKeyStore.getKeys, rsaKeyStore.getKeys);
}
