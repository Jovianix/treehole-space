import { describe, expect, it } from 'vitest';

import {
  decryptWithPrivateKey,
  derivePublicKey,
  encryptWithPublicKey,
  extractCiphertextCandidates,
  extractPublicKeys,
  generateKeyPair,
  publicKeyMaxBytes,
  tryDecryptText,
  utf8ByteLength,
} from './rsa-crypto';

const pair = generateKeyPair(1024);
const otherPair = generateKeyPair(1024);

describe('generateKeyPair', () => {
  it('produces PEM public and private keys', () => {
    expect(pair.publicKey.startsWith('-----BEGIN PUBLIC KEY-----')).toBe(true);
    expect(pair.publicKey.trimEnd().endsWith('-----END PUBLIC KEY-----')).toBe(true);
    expect(pair.privateKey.startsWith('-----BEGIN RSA PRIVATE KEY-----')).toBe(true);
    expect(pair.privateKey.trimEnd().endsWith('-----END RSA PRIVATE KEY-----')).toBe(true);
  });

  it('reports the PKCS#1 v1.5 payload limit for the modulus', () => {
    expect(publicKeyMaxBytes(pair.publicKey)).toBe(117);
  });

  it('derives the public key from a private PEM', () => {
    expect(derivePublicKey(pair.privateKey)).toBe(pair.publicKey.trim());
  });
});

describe('encryptWithPublicKey / decryptWithPrivateKey', () => {
  it('round-trips ASCII text', () => {
    const result = encryptWithPublicKey(pair.publicKey, 'hello treehole');
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.ciphertext).toMatch(/^[A-Za-z0-9+/=]+$/);
    expect(decryptWithPrivateKey(pair.privateKey, result.ciphertext)).toBe('hello treehole');
  });

  it('round-trips multi-byte UTF-8 text', () => {
    const plaintext = '晚安，树洞。🌙';
    const result = encryptWithPublicKey(pair.publicKey, plaintext);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(decryptWithPrivateKey(pair.privateKey, result.ciphertext)).toBe(plaintext);
  });

  it('accepts a bare base64 public key body', () => {
    const body = pair.publicKey.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
    const result = encryptWithPublicKey(body, 'bare key');
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(decryptWithPrivateKey(pair.privateKey, result.ciphertext)).toBe('bare key');
  });

  it('rejects plaintext over the byte limit', () => {
    const result = encryptWithPublicKey(pair.publicKey, 'a'.repeat(118));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.error).toContain('118 字节');
    expect(result.error).toContain('117');
  });

  it('counts Chinese characters as three UTF-8 bytes each', () => {
    expect(utf8ByteLength('树洞')).toBe(6);
    // 39 CJK characters = 117 bytes, the exact 1024-bit limit.
    const atLimit = encryptWithPublicKey(pair.publicKey, '树'.repeat(39));
    expect(atLimit.ok).toBe(true);
    if (!atLimit.ok) return;
    expect(decryptWithPrivateKey(pair.privateKey, atLimit.ciphertext)).toBe('树'.repeat(39));

    const overLimit = encryptWithPublicKey(pair.publicKey, '树'.repeat(40));
    expect(overLimit.ok).toBe(false);
    if (overLimit.ok) return;
    expect(overLimit.error).toContain('120 字节');
  });

  it('rejects empty plaintext and invalid keys', () => {
    expect(encryptWithPublicKey(pair.publicKey, '').ok).toBe(false);
    expect(encryptWithPublicKey('not a key', 'text').ok).toBe(false);
  });

  it('returns null when the private key does not match', () => {
    const result = encryptWithPublicKey(pair.publicKey, 'secret');
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(decryptWithPrivateKey(otherPair.privateKey, result.ciphertext)).toBeNull();
    expect(decryptWithPrivateKey('', result.ciphertext)).toBeNull();
  });
});

describe('extractPublicKeys', () => {
  it('finds PEM public keys and ignores private keys', () => {
    const text = `签名如下\n${pair.publicKey}\n\n${pair.privateKey}\n`;
    expect(extractPublicKeys(text)).toEqual([pair.publicKey.trim()]);
  });

  it('deduplicates repeated public keys', () => {
    const text = `${pair.publicKey}\n${pair.publicKey}`;
    expect(extractPublicKeys(text)).toHaveLength(1);
  });

  it('returns nothing for ordinary prose', () => {
    expect(extractPublicKeys('没有公钥的帖子。')).toEqual([]);
  });
});

describe('extractCiphertextCandidates', () => {
  it('finds long inline base64 runs', () => {
    const encrypted = encryptWithPublicKey(pair.publicKey, 'inline');
    expect(encrypted.ok).toBe(true);
    if (!encrypted.ok) return;

    expect(extractCiphertextCandidates(`密文：${encrypted.ciphertext} 完`)).toEqual([
      encrypted.ciphertext,
    ]);
  });

  it('joins newline-wrapped ciphertext blocks', () => {
    const encrypted = encryptWithPublicKey(pair.publicKey, 'wrapped');
    expect(encrypted.ok).toBe(true);
    if (!encrypted.ok) return;

    const wrapped = (encrypted.ciphertext.match(/.{1,64}/g) ?? []).join('\n');
    expect(extractCiphertextCandidates(wrapped)).toEqual([encrypted.ciphertext]);
  });

  it('does not treat PEM bodies as ciphertext', () => {
    expect(extractCiphertextCandidates(`${pair.publicKey}\n${pair.privateKey}`)).toEqual([]);
  });

  it('ignores short base64 fragments', () => {
    expect(extractCiphertextCandidates('aGVsbG8gd29ybGQ=')).toEqual([]);
  });
});

describe('tryDecryptText', () => {
  it('matches the right key among several local keys', () => {
    const encrypted = encryptWithPublicKey(pair.publicKey, '多钥匙测试');
    expect(encrypted.ok).toBe(true);
    if (!encrypted.ok) return;

    const match = tryDecryptText(`内容\n${encrypted.ciphertext}`, [
      { id: 'other', label: '别的钥匙', privateKey: otherPair.privateKey },
      { id: 'target', label: '目标钥匙', privateKey: pair.privateKey },
    ]);

    expect(match).toEqual({
      plaintext: '多钥匙测试',
      keyId: 'target',
      keyLabel: '目标钥匙',
    });
  });

  it('returns null when no local key fits', () => {
    const encrypted = encryptWithPublicKey(pair.publicKey, 'unmatched');
    expect(encrypted.ok).toBe(true);
    if (!encrypted.ok) return;

    expect(
      tryDecryptText(encrypted.ciphertext, [
        { id: 'other', label: '别的钥匙', privateKey: otherPair.privateKey },
      ]),
    ).toBeNull();
  });

  it('returns null when there is no ciphertext', () => {
    expect(tryDecryptText('普通文本', [{ id: 'a', label: 'A', privateKey: pair.privateKey }])).toBe(
      null,
    );
  });
});
