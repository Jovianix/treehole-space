import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { KeyRound, X } from 'lucide-react';
import { Link } from 'react-router-dom';

import { cn } from '../../shared/lib/cn';
import { useIsDesktop } from '../../shared/lib/use-media-query';
import { BottomSheet } from '../../shared/ui/bottom-sheet';
import { Button } from '../../shared/ui/button';
import { formControlClass } from '../../shared/ui/form-controls';
import { useCopyText } from '../../shared/ui/use-copy-text';
import {
  decryptWithPrivateKey,
  encryptWithPublicKey,
  extractCiphertextCandidates,
  extractPublicKeys,
  publicKeyMaxBytes,
  tryDecryptText,
  utf8ByteLength,
  type DecryptMatch,
  type EncryptResult,
} from './rsa-crypto';
import { useRsaKeys } from './rsa-store';

export function ResponsiveDialog({
  open,
  title,
  onClose,
  children,
}: {
  readonly open: boolean;
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}) {
  const isDesktop = useIsDesktop();

  useEffect(() => {
    if (!open || !isDesktop) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open, isDesktop, onClose]);

  if (!open) return null;
  if (!isDesktop) {
    return (
      <BottomSheet open title={title} onClose={onClose}>
        {children}
      </BottomSheet>
    );
  }

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="关闭"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/40"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative flex max-h-[85dvh] w-full max-w-md animate-[sheet-in_140ms_ease-out] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_64px_-24px_rgba(0,0,0,0.45)]"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h2 className="m-0 text-[15px] font-semibold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="inline-flex size-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function RsaEncryptDialog({
  open,
  publicKey,
  onClose,
}: {
  readonly open: boolean;
  readonly publicKey: string;
  readonly onClose: () => void;
}) {
  const copy = useCopyText();
  const [plaintext, setPlaintext] = useState('');
  const [result, setResult] = useState<EncryptResult | null>(null);
  const bytes = utf8ByteLength(plaintext);
  const maxBytes = publicKeyMaxBytes(publicKey);

  useEffect(() => {
    if (!open) return;
    setPlaintext('');
    setResult(null);
  }, [open, publicKey]);

  const encrypted = result?.ok ? result.ciphertext : '';

  return (
    <ResponsiveDialog open={open} title="RSA 加密" onClose={onClose}>
      <div className="space-y-4">
        <p className="m-0 text-[13px] leading-6 text-ink-muted">
          使用此公钥加密，结果与 bejson 的 RSA 工具（PKCS#1 v1.5）互通。
        </p>
        <label className="block text-xs font-medium text-ink-muted">
          明文
          <textarea
            value={plaintext}
            onChange={(event) => {
              setPlaintext(event.target.value);
              setResult(null);
            }}
            rows={4}
            placeholder="输入要加密的文字"
            className={cn(formControlClass, 'mt-1.5 min-h-24 font-mono text-[13px]')}
          />
        </label>
        <div className="flex items-center justify-between gap-3 text-[11.5px] tabular-nums">
          <span
            className={cn(
              'font-mono',
              maxBytes !== null && bytes > maxBytes ? 'text-danger' : 'text-ink-subtle',
            )}
          >
            {bytes}
            {maxBytes !== null ? ` / ${maxBytes}` : ''} 字节
          </span>
          {maxBytes !== null && bytes > maxBytes ? (
            <span className="text-danger">超出上限，请缩短明文</span>
          ) : null}
        </div>
        {result && !result.ok ? (
          <p role="alert" className="m-0 text-xs leading-5 text-danger">
            {result.error}
          </p>
        ) : null}
        {encrypted ? (
          <div className="space-y-2">
            <p className="m-0 text-xs font-medium text-ink-muted">密文</p>
            <textarea
              readOnly
              value={encrypted}
              rows={5}
              className={cn(formControlClass, 'min-h-20 font-mono text-[12px]')}
              onFocus={(event) => event.currentTarget.select()}
            />
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void copy(encrypted, '密文')}
            >
              再次复制密文
            </Button>
          </div>
        ) : null}
        <div className="flex justify-end gap-2 pt-1">
          <Button type="button" variant="secondary" onClick={onClose}>
            关闭
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={!plaintext}
            onClick={() => {
              const outcome = encryptWithPublicKey(publicKey, plaintext);
              setResult(outcome);
              if (outcome.ok) void copy(outcome.ciphertext, '密文');
            }}
          >
            加密并复制
          </Button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}

export function RsaDecryptDialog({
  open,
  content,
  onClose,
}: {
  readonly open: boolean;
  readonly content: string;
  readonly onClose: () => void;
}) {
  const keys = useRsaKeys();
  const copy = useCopyText();
  const [match, setMatch] = useState<DecryptMatch | null | 'none'>(null);
  const [tempKey, setTempKey] = useState('');
  const [tempResult, setTempResult] = useState<string | null>(null);
  const [tempError, setTempError] = useState('');

  useEffect(() => {
    if (!open) return;
    setMatch(tryDecryptText(content, keys) ?? 'none');
    setTempKey('');
    setTempResult(null);
    setTempError('');
  }, [open, content, keys]);

  const matched = match && match !== 'none' ? match : null;

  const attemptTempKey = () => {
    const candidate = extractCiphertextCandidates(content).find(
      (value) => decryptWithPrivateKey(tempKey, value) !== null,
    );
    if (!candidate) {
      setTempResult(null);
      setTempError('该私钥无法解出可读明文，请检查密文与钥匙是否配对。');
      return;
    }
    const plaintext = decryptWithPrivateKey(tempKey, candidate);
    setTempError('');
    setTempResult(plaintext);
  };

  return (
    <ResponsiveDialog open={open} title="RSA 解密" onClose={onClose}>
      <div className="space-y-4">
        {matched ? (
          <>
            <p className="m-0 text-[13px] text-ink-muted">
              已用本地私钥「
              <span className="font-medium text-ink">{matched.keyLabel}</span>
              」解密。
            </p>
            <pre className="m-0 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-surface-muted/70 p-3 font-mono text-[13px] leading-6 text-ink">
              {matched.plaintext}
            </pre>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => void copy(matched.plaintext, '明文')}
            >
              复制明文
            </Button>
          </>
        ) : (
          <>
            <p className="m-0 text-[13px] leading-6 text-ink-muted">
              {keys.some((key) => key.privateKey)
                ? '本地私钥没有解开这段密文。可粘贴对应的临时私钥再试。'
                : '本地还没有私钥。可粘贴临时私钥解密，或先去 '}
              {!keys.some((key) => key.privateKey) ? (
                <Link to="/tools/rsa" className="text-brand hover:text-brand-strong">
                  RSA 工具
                </Link>
              ) : null}
              {!keys.some((key) => key.privateKey) ? ' 保存常用密钥。' : null}
            </p>
            <label className="block text-xs font-medium text-ink-muted">
              临时私钥
              <textarea
                value={tempKey}
                onChange={(event) => {
                  setTempKey(event.target.value);
                  setTempError('');
                  setTempResult(null);
                }}
                rows={4}
                placeholder="-----BEGIN RSA PRIVATE KEY-----"
                className={cn(formControlClass, 'mt-1.5 min-h-24 font-mono text-[12px]')}
              />
            </label>
            {tempError ? (
              <p role="alert" className="m-0 text-xs leading-5 text-danger">
                {tempError}
              </p>
            ) : null}
            {tempResult !== null ? (
              <div className="space-y-2">
                <p className="m-0 text-xs font-medium text-ink-muted">解密结果</p>
                <pre className="m-0 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-surface-muted/70 p-3 font-mono text-[13px] leading-6 text-ink">
                  {tempResult}
                </pre>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={() => void copy(tempResult, '明文')}
                >
                  复制明文
                </Button>
              </div>
            ) : null}
            <div className="flex justify-end gap-2 pt-1">
              <Button type="button" variant="secondary" onClick={onClose}>
                关闭
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={!tempKey.trim()}
                onClick={attemptTempKey}
              >
                用临时私钥解密
              </Button>
            </div>
          </>
        )}
      </div>
    </ResponsiveDialog>
  );
}

/** Compact affordance shown below post bodies that embed a public key. */
export function RsaPublicKeyBar({ rawContent }: { readonly rawContent: string }) {
  const [open, setOpen] = useState(false);
  const publicKeys = extractPublicKeys(rawContent);

  if (publicKeys.length === 0) return null;

  return (
    <>
      <div className="mt-3 flex flex-wrap items-center gap-2 rounded-md bg-surface-muted/60 px-2.5 py-1.5 text-[11.5px] text-ink-muted">
        <KeyRound size={13} aria-hidden="true" className="shrink-0 text-ink-subtle" />
        <span className="min-w-0 truncate">检测到 RSA 公钥</span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="ml-auto shrink-0 rounded px-1.5 py-0.5 font-medium text-brand transition-colors hover:text-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          用此公钥加密
        </button>
      </div>
      <RsaEncryptDialog open={open} publicKey={publicKeys[0]} onClose={() => setOpen(false)} />
    </>
  );
}
