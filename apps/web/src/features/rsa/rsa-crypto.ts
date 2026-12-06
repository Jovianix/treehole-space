import { JSEncrypt } from 'jsencrypt';

/**
 * RSA helpers bridged to jsencrypt so ciphertext stays compatible with
 * bejson.com/enc/rsa/ (RSAES-PKCS1-v1_5, PEM, Base64).
 */

export type RsaKeyBits = 1024 | 2048;

export interface RsaKeyPairPem {
  readonly publicKey: string;
  readonly privateKey: string;
}

export type EncryptResult =
  | { readonly ok: true; readonly ciphertext: string }
  | { readonly ok: false; readonly error: string };

export interface DecryptCandidateKey {
  readonly id: string;
  readonly label: string;
  readonly privateKey: string;
}

export interface DecryptMatch {
  readonly plaintext: string;
  readonly keyId: string;
  readonly keyLabel: string;
}

const PEM_BLOCK =
  /-----BEGIN (?:RSA )?(?:PUBLIC|PRIVATE) KEY-----[\s\S]*?-----END (?:RSA )?(?:PUBLIC|PRIVATE) KEY-----/g;
const BASE64_LINE = /^[A-Za-z0-9+/=]+$/;
const MIN_CIPHERTEXT_LENGTH = 120;

export function utf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

/** Wraps a bare base64 body in PEM headers; returns null for non-base64 input. */
function normalizePem(key: string, kind: 'PUBLIC' | 'PRIVATE'): string | null {
  const trimmed = key.trim();
  if (!trimmed) return null;
  if (/-----BEGIN (?:RSA )?(?:PUBLIC|PRIVATE) KEY-----/.test(trimmed)) {
    const block = trimmed.match(PEM_BLOCK)?.[0];
    return block ? block.trim() : null;
  }

  const body = trimmed.replace(/\s+/g, '');
  if (!BASE64_LINE.test(body)) return null;
  const label = kind === 'PUBLIC' ? 'PUBLIC KEY' : 'RSA PRIVATE KEY';
  const lines = body.match(/.{1,64}/g) ?? [];
  return `-----BEGIN ${label}-----\n${lines.join('\n')}\n-----END ${label}-----`;
}

function pemBytes(pem: string): Uint8Array | null {
  const body = pem.replace(/-----[^-]+-----/g, '').replace(/[^A-Za-z0-9+/=]/g, '');
  if (!body) return null;
  try {
    const binary = atob(body);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  } catch {
    return null;
  }
}

interface DerValue {
  readonly tag: number;
  readonly start: number;
  readonly end: number;
}

function readDer(bytes: Uint8Array, offset: number): DerValue | null {
  if (offset + 2 > bytes.length) return null;
  const tag = bytes[offset];
  let length = bytes[offset + 1];
  let header = 2;
  if (length & 0x80) {
    const count = length & 0x7f;
    if (count === 0 || count > 4 || offset + 2 + count > bytes.length) return null;
    length = 0;
    for (let index = 0; index < count; index += 1) {
      length = (length << 8) | bytes[offset + 2 + index];
    }
    header += count;
  }
  const start = offset + header;
  const end = start + length;
  if (end > bytes.length) return null;
  return { tag, start, end };
}

function byteBitLength(value: number): number {
  let bits = 0;
  let current = value;
  while (current > 0) {
    bits += 1;
    current >>= 1;
  }
  return bits;
}

/** Reads the modulus size from SPKI or PKCS#1 public keys. */
function modulusBitLength(pem: string): number | null {
  const bytes = pemBytes(pem);
  if (!bytes) return null;

  const outer = readDer(bytes, 0);
  if (!outer || outer.tag !== 0x30) return null;

  let offset = outer.start;
  const first = readDer(bytes, offset);
  if (!first) return null;

  if (first.tag === 0x30) {
    // SubjectPublicKeyInfo: SEQUENCE { AlgorithmIdentifier, BIT STRING }
    const bitString = readDer(bytes, first.end);
    if (!bitString || bitString.tag !== 0x03) return null;
    const sequence = readDer(bytes, bitString.start + 1);
    if (!sequence || sequence.tag !== 0x30) return null;
    offset = sequence.start;
  }

  const modulus = readDer(bytes, offset);
  if (!modulus || modulus.tag !== 0x02) return null;

  let start = modulus.start;
  while (start < modulus.end - 1 && bytes[start] === 0) start += 1;
  if (start >= modulus.end) return null;

  return (modulus.end - start - 1) * 8 + byteBitLength(bytes[start]);
}

export function generateKeyPair(bits: RsaKeyBits = 2048): RsaKeyPairPem {
  const crypt = new JSEncrypt({ default_key_size: String(bits) });
  return {
    publicKey: crypt.getPublicKey(),
    privateKey: crypt.getPrivateKey(),
  };
}

/** Maximum PKCS#1 v1.5 payload for a PEM public key (bytes). */
export function publicKeyMaxBytes(publicKeyPem: string): number | null {
  const pem = normalizePem(publicKeyPem, 'PUBLIC');
  if (!pem) return null;
  const bits = modulusBitLength(pem);
  // k is the modulus length in octets, rounded up when the top byte is short.
  return bits ? Math.ceil(bits / 8) - 11 : null;
}

export function encryptWithPublicKey(publicKeyPem: string, plaintext: string): EncryptResult {
  const pem = normalizePem(publicKeyPem, 'PUBLIC');
  if (!pem) return { ok: false, error: '未识别到有效的 RSA 公钥。' };

  const bits = modulusBitLength(pem);
  if (!bits) return { ok: false, error: '无法解析公钥位数，请确认是 RSA PEM 公钥。' };

  const keySize = Math.ceil(bits / 8) * 8;
  const maxBytes = Math.ceil(bits / 8) - 11;
  const length = utf8ByteLength(plaintext);
  if (length === 0) return { ok: false, error: '请输入要加密的明文。' };
  if (length > maxBytes) {
    return {
      ok: false,
      error: `明文 ${length} 字节，超过 ${keySize} 位密钥上限 ${maxBytes} 字节。`,
    };
  }

  try {
    const crypt = new JSEncrypt();
    crypt.setPublicKey(pem);
    const ciphertext = crypt.encrypt(plaintext);
    if (!ciphertext) return { ok: false, error: '加密失败，请检查公钥格式。' };
    return { ok: true, ciphertext };
  } catch {
    return { ok: false, error: '加密失败，请检查公钥格式。' };
  }
}

/** Returns the plaintext, or null when the key/ciphertext pair does not match. */
export function decryptWithPrivateKey(privateKeyPem: string, ciphertext: string): string | null {
  const pem = normalizePem(privateKeyPem, 'PRIVATE');
  const clean = ciphertext.replace(/\s+/g, '');
  if (!pem || !clean) return null;

  try {
    const crypt = new JSEncrypt();
    crypt.setPrivateKey(pem);
    const plaintext = crypt.decrypt(clean);
    return typeof plaintext === 'string' ? plaintext : null;
  } catch {
    return null;
  }
}

/** Derives the SPKI public key when an imported PEM holds the private part. */
export function derivePublicKey(privateKeyPem: string): string | null {
  const pem = normalizePem(privateKeyPem, 'PRIVATE');
  if (!pem) return null;

  try {
    const crypt = new JSEncrypt();
    crypt.setPrivateKey(pem);
    const publicKey = crypt.getPublicKey();
    return publicKey.includes('BEGIN PUBLIC KEY') ? publicKey : null;
  } catch {
    return null;
  }
}

export function extractPublicKeys(text: string): string[] {
  const blocks = text.match(PEM_BLOCK) ?? [];
  const publicKeys = blocks.filter((block) => block.includes('PUBLIC KEY'));
  return [...new Set(publicKeys.map((block) => block.trim()))];
}

/**
 * Finds base64 payloads that could be RSA ciphertext: contiguous base64 lines
 * (wrapped ciphertext) or long inline runs. PEM blocks are ignored.
 */
export function extractCiphertextCandidates(text: string): string[] {
  const source = text.replace(PEM_BLOCK, '\n');
  const candidates: string[] = [];
  let block: string[] = [];

  const flush = () => {
    if (block.length > 0) {
      const joined = block.join('');
      if (joined.length >= MIN_CIPHERTEXT_LENGTH) candidates.push(joined);
      block = [];
    }
  };

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (BASE64_LINE.test(line) && line.length >= 40) {
      block.push(line);
      continue;
    }

    flush();
    if (!line) continue;
    for (const run of line.match(/[A-Za-z0-9+/=]{120,}/g) ?? []) {
      candidates.push(run);
    }
  }
  flush();

  return [...new Set(candidates)];
}

export function tryDecryptText(
  text: string,
  keys: readonly DecryptCandidateKey[],
): DecryptMatch | null {
  const candidates = extractCiphertextCandidates(text);
  if (candidates.length === 0) return null;

  for (const candidate of candidates) {
    for (const key of keys) {
      if (!key.privateKey) continue;
      const plaintext = decryptWithPrivateKey(key.privateKey, candidate);
      if (plaintext !== null) {
        return { plaintext, keyId: key.id, keyLabel: key.label };
      }
    }
  }
  return null;
}
