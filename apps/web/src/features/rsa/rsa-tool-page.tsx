import { useState } from 'react';
import { KeyRound, Plus, Upload } from 'lucide-react';

import { cn } from '../../shared/lib/cn';
import { formatDateOnly } from '../../shared/date';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { Button } from '../../shared/ui/button';
import { formControlClass } from '../../shared/ui/form-controls';
import { useToast } from '../../shared/ui/toast';
import { useCopyText } from './rsa-clipboard';
import {
  extractCiphertextCandidates,
  encryptWithPublicKey,
  publicKeyMaxBytes,
  tryDecryptText,
  utf8ByteLength,
  type DecryptMatch,
  type EncryptResult,
  type RsaKeyBits,
} from './rsa-crypto';
import { rsaKeyStore, useRsaKeys, type RsaKeyPair } from './rsa-store';

const TABS = [
  ['keys', '密钥管理'],
  ['encrypt', '加密'],
  ['decrypt', '解密'],
] as const;

type Tab = (typeof TABS)[number][0];

export function RsaToolPage() {
  const [tab, setTab] = useState<Tab>('keys');

  return (
    <section className="space-y-5">
      <header>
        <h2 className="m-0 flex items-center gap-2 text-[22px] font-semibold tracking-tight text-ink">
          <KeyRound size={19} aria-hidden="true" className="text-ink-muted" />
          RSA 加密工具
        </h2>
        <p className="mt-1 text-[13px] leading-6 text-ink-muted">
          与 bejson.com/enc/rsa/ 互通（PKCS#1 v1.5 · PEM · Base64）。
        </p>
      </header>

      <div
        role="tablist"
        aria-label="RSA 工具"
        className="flex h-9 items-center gap-0.5 rounded-lg bg-surface-muted p-0.5"
      >
        {TABS.map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            className={cn(
              'h-8 flex-1 rounded-md text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
              tab === value
                ? 'bg-surface text-ink shadow-sm dark:bg-line dark:shadow-none'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'keys' ? <KeyManagement /> : null}
      {tab === 'encrypt' ? <EncryptPanel /> : null}
      {tab === 'decrypt' ? <DecryptPanel /> : null}
    </section>
  );
}

function KeyManagement() {
  const keys = useRsaKeys();
  const confirm = useConfirm();
  const copy = useCopyText();
  const toast = useToast();
  const [bits, setBits] = useState<RsaKeyBits>(2048);
  const [generating, setGenerating] = useState(false);
  const [importOpen, setImportOpen] = useState(false);

  return (
    <div className="space-y-4">
      <p className="m-0 rounded-lg bg-surface-muted/60 px-3 py-2 text-[11.5px] leading-5 text-ink-muted">
        私钥仅存于当前浏览器本地，清理缓存会丢失。重要钥匙请自行备份。
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={bits}
          onChange={(event) => setBits(Number(event.target.value) as RsaKeyBits)}
          aria-label="密钥位数"
          className={cn(formControlClass, 'h-9 w-auto py-0 font-mono text-xs')}
        >
          <option value={2048}>2048 位</option>
          <option value={1024}>1024 位</option>
        </select>
        <Button
          type="button"
          variant="primary"
          size="sm"
          disabled={generating}
          onClick={() => {
            if (generating) return;
            setGenerating(true);
            // Let the loading state paint before the synchronous key generation.
            window.setTimeout(() => {
              rsaKeyStore.generate(bits);
              setGenerating(false);
              toast('已生成新的密钥对。');
            }, 30);
          }}
        >
          <Plus size={15} aria-hidden="true" />
          {generating ? '生成中…' : '生成新密钥对'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          aria-expanded={importOpen}
          onClick={() => setImportOpen((value) => !value)}
        >
          <Upload size={15} aria-hidden="true" />
          导入已有密钥
        </Button>
      </div>

      {importOpen ? <ImportForm onDone={() => setImportOpen(false)} /> : null}

      {keys.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-ink-muted">
          还没有本地密钥。生成一对新密钥，或导入以前在 bejson 生成的旧钥匙。
        </p>
      ) : (
        <ul className="m-0 list-none border-t border-line p-0">
          {keys.map((key) => (
            <KeyItem
              key={key.id}
              item={key}
              onCopy={copy}
              onDelete={async () => {
                const ok = await confirm({
                  title: `删除密钥「${key.label}」？`,
                  description: '私钥将从当前浏览器移除，且无法恢复。',
                  confirmLabel: '删除',
                  tone: 'danger',
                });
                if (ok) {
                  rsaKeyStore.remove(key.id);
                  toast('密钥已删除。');
                }
              }}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function KeyItem({
  item,
  onCopy,
  onDelete,
}: {
  readonly item: RsaKeyPair;
  readonly onCopy: (text: string, label?: string) => Promise<boolean>;
  readonly onDelete: () => void;
}) {
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(item.label);

  return (
    <li className="border-b border-line py-3.5">
      <div className="flex items-baseline justify-between gap-3">
        {renaming ? (
          <form
            className="flex min-w-0 flex-1 items-center gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              rsaKeyStore.rename(item.id, draft);
              setRenaming(false);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              aria-label="密钥备注"
              className={cn(formControlClass, 'h-8 py-0 text-xs')}
            />
            <Button type="submit" size="sm" variant="primary" disabled={!draft.trim()}>
              保存
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setRenaming(false)}>
              取消
            </Button>
          </form>
        ) : (
          <p className="m-0 min-w-0 truncate text-[14px] font-medium text-ink">{item.label}</p>
        )}
        <time className="shrink-0 font-mono text-[11px] tabular-nums text-ink-subtle">
          {formatDateOnly(item.createdAt)}
        </time>
      </div>
      <pre className="m-0 mt-1.5 line-clamp-2 overflow-hidden whitespace-pre-wrap break-all font-mono text-[11.5px] leading-5 text-ink-subtle">
        {item.publicKey}
      </pre>
      <div className="mt-1 flex flex-wrap items-center gap-1">
        <Button size="sm" variant="ghost" onClick={() => void onCopy(item.publicKey, '公钥')}>
          复制公钥
        </Button>
        {item.privateKey ? (
          <Button size="sm" variant="ghost" onClick={() => void onCopy(item.privateKey, '私钥')}>
            复制私钥
          </Button>
        ) : (
          <span className="px-1.5 text-[11.5px] text-ink-subtle">仅公钥</span>
        )}
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setDraft(item.label);
            setRenaming(true);
          }}
        >
          改备注
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="text-danger hover:text-danger"
          onClick={onDelete}
        >
          删除
        </Button>
      </div>
    </li>
  );
}

function ImportForm({ onDone }: { readonly onDone: () => void }) {
  const toast = useToast();
  const [label, setLabel] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [error, setError] = useState('');

  return (
    <form
      className="space-y-3 rounded-lg border border-line p-3"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          rsaKeyStore.importKey({ label, publicKey, privateKey });
          toast('密钥已导入。');
          setLabel('');
          setPublicKey('');
          setPrivateKey('');
          setError('');
          onDone();
        } catch (importError) {
          setError(importError instanceof Error ? importError.message : '导入失败。');
        }
      }}
    >
      <label className="block text-xs font-medium text-ink-muted">
        备注（可选）
        <input
          value={label}
          onChange={(event) => setLabel(event.target.value)}
          placeholder="例如：旧站密钥"
          className={cn(formControlClass, 'mt-1 h-9 py-0 text-xs')}
        />
      </label>
      <label className="block text-xs font-medium text-ink-muted">
        公钥（可留空，从私钥推导）
        <textarea
          value={publicKey}
          onChange={(event) => setPublicKey(event.target.value)}
          rows={3}
          placeholder="-----BEGIN PUBLIC KEY-----"
          className={cn(formControlClass, 'mt-1 min-h-20 font-mono text-[12px]')}
        />
      </label>
      <label className="block text-xs font-medium text-ink-muted">
        私钥
        <textarea
          value={privateKey}
          onChange={(event) => setPrivateKey(event.target.value)}
          rows={4}
          placeholder="-----BEGIN RSA PRIVATE KEY-----"
          className={cn(formControlClass, 'mt-1 min-h-24 font-mono text-[12px]')}
        />
      </label>
      {error ? (
        <p role="alert" className="m-0 text-xs leading-5 text-danger">
          {error}
        </p>
      ) : null}
      <div className="flex justify-end gap-2">
        <Button type="button" size="sm" variant="ghost" onClick={onDone}>
          取消
        </Button>
        <Button
          type="submit"
          size="sm"
          variant="primary"
          disabled={!publicKey.trim() && !privateKey.trim()}
        >
          导入
        </Button>
      </div>
    </form>
  );
}

function EncryptPanel() {
  const keys = useRsaKeys();
  const copy = useCopyText();
  const [source, setSource] = useState<'local' | 'pasted'>(keys.length > 0 ? 'local' : 'pasted');
  const [selectedId, setSelectedId] = useState(keys[0]?.id ?? '');
  const [pastedKey, setPastedKey] = useState('');
  const [plaintext, setPlaintext] = useState('');
  const [result, setResult] = useState<EncryptResult | null>(null);

  const selected = keys.find((key) => key.id === selectedId) ?? keys[0];
  const publicKey = source === 'local' ? (selected?.publicKey ?? '') : pastedKey;
  const maxBytes = publicKey ? publicKeyMaxBytes(publicKey) : null;
  const bytes = utf8ByteLength(plaintext);
  const encrypted = result?.ok ? result.ciphertext : '';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <select
          value={source}
          onChange={(event) => setSource(event.target.value as 'local' | 'pasted')}
          aria-label="公钥来源"
          className={cn(formControlClass, 'h-9 w-auto py-0 text-xs')}
        >
          <option value="local" disabled={keys.length === 0}>
            使用本地密钥
          </option>
          <option value="pasted">粘贴公钥</option>
        </select>
        {source === 'local' ? (
          <select
            value={selected?.id ?? ''}
            onChange={(event) => setSelectedId(event.target.value)}
            aria-label="选择本地密钥"
            className={cn(formControlClass, 'h-9 min-w-0 flex-1 py-0 text-xs')}
          >
            {keys.map((key) => (
              <option key={key.id} value={key.id}>
                {key.label}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {source === 'pasted' ? (
        <label className="block text-xs font-medium text-ink-muted">
          公钥
          <textarea
            value={pastedKey}
            onChange={(event) => {
              setPastedKey(event.target.value);
              setResult(null);
            }}
            rows={4}
            placeholder="-----BEGIN PUBLIC KEY-----"
            className={cn(formControlClass, 'mt-1 min-h-24 font-mono text-[12px]')}
          />
        </label>
      ) : null}

      <label className="block text-xs font-medium text-ink-muted">
        明文
        <textarea
          value={plaintext}
          onChange={(event) => {
            setPlaintext(event.target.value);
            setResult(null);
          }}
          rows={4}
          className={cn(formControlClass, 'mt-1 min-h-24 font-mono text-[13px]')}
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
        <Button
          type="button"
          size="sm"
          variant="primary"
          disabled={!publicKey.trim() || !plaintext}
          onClick={() => {
            const outcome = encryptWithPublicKey(publicKey, plaintext);
            setResult(outcome);
            if (outcome.ok) void copy(outcome.ciphertext, '密文');
          }}
        >
          加密并复制
        </Button>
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
          <Button size="sm" variant="secondary" onClick={() => void copy(encrypted, '密文')}>
            再次复制密文
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function DecryptPanel() {
  const keys = useRsaKeys();
  const copy = useCopyText();
  const [ciphertext, setCiphertext] = useState('');
  const [autoMatch, setAutoMatch] = useState<DecryptMatch | 'none' | null>(null);
  const [tempKey, setTempKey] = useState('');
  const [tempResult, setTempResult] = useState<string | null>(null);
  const [tempError, setTempError] = useState('');

  const candidates = extractCiphertextCandidates(ciphertext);

  return (
    <div className="space-y-4">
      <label className="block text-xs font-medium text-ink-muted">
        密文
        <textarea
          value={ciphertext}
          onChange={(event) => {
            setCiphertext(event.target.value);
            setAutoMatch(null);
            setTempResult(null);
            setTempError('');
          }}
          rows={5}
          placeholder="粘贴 Base64 密文"
          className={cn(formControlClass, 'mt-1 min-h-28 font-mono text-[12px]')}
        />
      </label>
      <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-ink-subtle">
        <span className="font-mono tabular-nums">检测到 {candidates.length} 段候选密文</span>
        <Button
          type="button"
          size="sm"
          variant="primary"
          disabled={candidates.length === 0}
          onClick={() => setAutoMatch(tryDecryptText(ciphertext, keys) ?? 'none')}
        >
          用本地私钥尝试
        </Button>
      </div>

      {autoMatch && autoMatch !== 'none' ? (
        <div className="space-y-2">
          <p className="m-0 text-[13px] text-ink-muted">
            已用「<span className="font-medium text-ink">{autoMatch.keyLabel}</span>」解密。
          </p>
          <pre className="m-0 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-surface-muted/70 p-3 font-mono text-[13px] leading-6 text-ink">
            {autoMatch.plaintext}
          </pre>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => void copy(autoMatch.plaintext, '明文')}
          >
            复制明文
          </Button>
        </div>
      ) : null}
      {autoMatch === 'none' ? (
        <p className="m-0 text-xs text-ink-muted">本地私钥没有解开这段密文，可试试下方临时私钥。</p>
      ) : null}

      <div className="space-y-2 border-t border-line pt-4">
        <label className="block text-xs font-medium text-ink-muted">
          临时私钥
          <textarea
            value={tempKey}
            onChange={(event) => {
              setTempKey(event.target.value);
              setTempResult(null);
              setTempError('');
            }}
            rows={4}
            placeholder="-----BEGIN RSA PRIVATE KEY-----"
            className={cn(formControlClass, 'mt-1 min-h-24 font-mono text-[12px]')}
          />
        </label>
        {tempError ? (
          <p role="alert" className="m-0 text-xs text-danger">
            {tempError}
          </p>
        ) : null}
        {tempResult !== null ? (
          <div className="space-y-2">
            <pre className="m-0 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-surface-muted/70 p-3 font-mono text-[13px] leading-6 text-ink">
              {tempResult}
            </pre>
            <Button size="sm" variant="secondary" onClick={() => void copy(tempResult, '明文')}>
              复制明文
            </Button>
          </div>
        ) : null}
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={!tempKey.trim() || candidates.length === 0}
          onClick={() => {
            const match = tryDecryptText(ciphertext, [
              { id: 'temp', label: '临时私钥', privateKey: tempKey },
            ]);
            if (match) {
              setTempResult(match.plaintext);
              setTempError('');
            } else {
              setTempResult(null);
              setTempError('该私钥无法解出可读明文，请检查密文与钥匙是否配对。');
            }
          }}
        >
          用临时私钥解密
        </Button>
      </div>
    </div>
  );
}
