import { useState } from 'react';
import {
  Check,
  Copy,
  HardDrive,
  KeyRound,
  LockKeyhole,
  LockKeyholeOpen,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

import { cn } from '../../shared/lib/cn';
import { formatDateOnly } from '../../shared/date';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { Button } from '../../shared/ui/button';
import { formControlClass } from '../../shared/ui/form-controls';
import { useToast } from '../../shared/ui/toast';
import { composeActionClass } from '../compose/compose-link';
import { ComposerSelect } from '../compose/composer-picker';
import { useCopyText } from '../../shared/ui/use-copy-text';
import {
  extractCiphertextCandidates,
  encryptWithPublicKey,
  publicKeyMaxBytes,
  tryDecryptText,
  utf8ByteLength,
  type RsaKeyBits,
} from './rsa-crypto';
import { ResponsiveDialog } from './rsa-dialogs';
import { rsaKeyStore, useRsaKeys, type RsaKeyPair } from './rsa-store';

const TABS = [
  ['keys', '密钥管理'],
  ['encrypt', '加密'],
  ['decrypt', '解密'],
] as const;

type Tab = (typeof TABS)[number][0];
type KeyAction = 'generate' | 'import';

const actionClass =
  'inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-2 text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-50';
const primaryClass = cn(
  composeActionClass,
  'px-3 sm:px-4 disabled:opacity-50 disabled:cursor-not-allowed',
);
const inputClass = cn(formControlClass, 'rounded-lg px-3');
const codeClass = cn(
  inputClass,
  'block resize-y font-mono! text-[13px]! leading-5! max-lg:text-base!',
);
const labelClass = 'flex items-center justify-between gap-2 text-sm font-semibold text-ink';

export function RsaToolPage() {
  const [tab, setTab] = useState<Tab>('keys');
  const [action, setAction] = useState<KeyAction | null>(null);
  const keys = useRsaKeys();

  return (
    <section aria-label="RSA 工具" className="space-y-3">
      <header className="flex items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="RSA 工具"
          className="flex items-center gap-1 text-[15px] font-medium sm:gap-2"
        >
          {TABS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => setTab(value)}
              className="h-9 whitespace-nowrap border-b-2 border-transparent px-1.5 text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand aria-selected:border-brand aria-selected:text-brand sm:px-2.5"
            >
              {label}
            </button>
          ))}
        </div>
        {tab === 'keys' && (
          <div className="flex items-center gap-1 text-[13.5px] font-medium sm:gap-2">
            <button
              type="button"
              className={cn(actionClass, 'max-sm:w-9')}
              aria-label="导入密钥"
              title="导入密钥"
              onClick={() => setAction('import')}
            >
              <Upload size={16} aria-hidden="true" />
              <span className="hidden sm:inline">导入</span>
            </button>
            <button
              type="button"
              className={cn(primaryClass, 'max-sm:gap-1 max-sm:px-2.5')}
              aria-label="生成密钥"
              onClick={() => setAction('generate')}
            >
              <Plus size={17} aria-hidden="true" />
              <span>
                生成<span className="hidden sm:inline">密钥</span>
              </span>
            </button>
          </div>
        )}
      </header>

      <div role="tabpanel" className="border-t border-line">
        {tab === 'keys' ? (
          <KeyManagement keys={keys} />
        ) : (
          <CipherPanel key={tab} mode={tab} keys={keys} />
        )}
      </div>
      {action && <KeyForm action={action} onClose={() => setAction(null)} />}
    </section>
  );
}

function KeyManagement({ keys }: { readonly keys: readonly RsaKeyPair[] }) {
  return (
    <>
      {keys.length ? (
        <ul className="m-0 list-none divide-y divide-line p-0">
          {keys.map((item) => (
            <KeyItem key={item.id} item={item} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center px-3 py-12 text-center sm:py-16">
          <span className="mb-3 inline-flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <KeyRound size={23} aria-hidden="true" />
          </span>
          <h2 className="m-0 text-base font-semibold text-ink">暂无本地密钥</h2>
          <p className="mt-1 text-[13px] leading-5 text-ink-muted">
            生成一对新密钥，或导入已有的公钥或私钥。
          </p>
        </div>
      )}
      <p className="flex items-start gap-2 border-t border-line py-3 text-xs leading-5 text-ink-subtle">
        <HardDrive size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
        密钥仅保存在当前浏览器。清除站点数据前，请备份私钥。
      </p>
    </>
  );
}

function KeyItem({ item }: { readonly item: RsaKeyPair }) {
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(item.label);
  const confirm = useConfirm();
  const toast = useToast();
  const copy = useCopyText();
  const publicBody = item.publicKey.replace(/-----[^-]+-----|\s/g, '');

  return (
    <li className="py-3">
      {renaming ? (
        <form
          className="flex items-center gap-1 text-sm"
          onSubmit={(event) => {
            event.preventDefault();
            rsaKeyStore.rename(item.id, draft);
            setRenaming(false);
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setRenaming(false);
          }}
        >
          <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="密钥备注"
            className={cn(inputClass, 'mr-1 h-9 py-0')}
          />
          <button
            type="submit"
            title="保存"
            aria-label="保存"
            className={cn(actionClass, 'w-9 text-brand')}
            disabled={!draft.trim()}
          >
            <Check size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            title="取消"
            aria-label="取消"
            className={cn(actionClass, 'w-9')}
            onClick={() => setRenaming(false)}
          >
            <X size={17} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <div className="flex items-baseline justify-between gap-3">
          <h3
            className="m-0 min-w-0 truncate text-[15.5px] font-semibold leading-6 text-ink lg:text-base"
            title={item.label}
          >
            {item.label}
          </h3>
          <time className="shrink-0 text-xs tabular-nums text-ink-subtle" dateTime={item.createdAt}>
            {formatDateOnly(item.createdAt)}
          </time>
        </div>
      )}
      <p className="mt-1 flex max-w-[62ch] font-mono text-xs leading-5 text-ink-subtle">
        <span className="truncate">{publicBody.slice(0, -24)}</span>
        <span className="shrink-0">{publicBody.slice(-24)}</span>
      </p>
      <div className="mt-1.5 flex items-center justify-between gap-1 text-[13px]">
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-ink-muted">
          <KeyRound size={14} aria-hidden="true" className="text-ink-subtle" />
          {item.privateKey ? '密钥对' : '仅公钥'}
        </span>
        <div className="-mr-2 flex items-center">
          <button
            type="button"
            className={actionClass}
            onClick={() => void copy(item.publicKey, '公钥')}
          >
            <Copy size={15} aria-hidden="true" className="max-[360px]:hidden" />
            复制公钥
          </button>
          {item.privateKey && (
            <button
              type="button"
              className={actionClass}
              onClick={() => void copy(item.privateKey, '私钥')}
            >
              <Copy size={15} aria-hidden="true" className="max-[360px]:hidden" />
              复制私钥
            </button>
          )}
          {!renaming && (
            <button
              type="button"
              className={cn(actionClass, 'w-9')}
              title="改备注"
              aria-label="改备注"
              onClick={() => {
                setDraft(item.label);
                setRenaming(true);
              }}
            >
              <Pencil size={15} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className={cn(actionClass, 'w-9 text-danger hover:bg-danger/10 hover:text-danger')}
            title="删除密钥"
            aria-label="删除密钥"
            onClick={async () => {
              const ok = await confirm({
                title: `删除密钥「${item.label}」？`,
                description: '密钥将从当前浏览器移除，且无法恢复。',
                confirmLabel: '删除',
                tone: 'dangerSolid',
              });
              if (ok) {
                rsaKeyStore.remove(item.id);
                toast('密钥已删除。');
              }
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}

function KeyForm({
  action,
  onClose,
}: {
  readonly action: KeyAction;
  readonly onClose: () => void;
}) {
  const generating = action === 'generate';
  const toast = useToast();
  const [bits, setBits] = useState<RsaKeyBits>(2048);
  const [label, setLabel] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [privateKey, setPrivateKey] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  function save() {
    if (generating) {
      setPending(true);
      // Let the button paint before synchronous key generation.
      window.setTimeout(() => {
        rsaKeyStore.generate(bits, label);
        onClose();
        toast('已生成新的密钥对。');
      }, 30);
      return;
    }
    try {
      rsaKeyStore.importKey({ label, publicKey, privateKey });
      onClose();
      toast('密钥已导入。');
    } catch (importError) {
      setError(importError instanceof Error ? importError.message : '导入失败。');
    }
  }

  return (
    <ResponsiveDialog open title={generating ? '生成密钥' : '导入密钥'} onClose={onClose}>
      <form
        className="space-y-4 text-sm max-lg:px-2"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <label className="block">
          <span className={labelClass}>备注</span>
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="可选"
            className={cn(inputClass, 'mt-1.5 h-10 py-0')}
          />
        </label>
        {generating ? (
          <fieldset className="flex items-center gap-2">
            <legend className="float-left mr-auto font-semibold text-ink">密钥位数</legend>
            {([2048, 1024] as const).map((size) => (
              <label key={size} className="cursor-pointer">
                <input
                  type="radio"
                  name="bits"
                  className="peer sr-only"
                  checked={bits === size}
                  onChange={() => setBits(size)}
                />
                <span className="inline-flex h-9 items-center rounded-lg border border-line px-3 text-[13px] text-ink-muted peer-checked:border-brand peer-checked:bg-brand-soft peer-checked:text-brand-strong peer-focus-visible:ring-2 peer-focus-visible:ring-brand/30">
                  {size} 位
                </span>
              </label>
            ))}
          </fieldset>
        ) : (
          <>
            <KeyInput label="公钥" value={publicKey} onChange={setPublicKey} />
            <KeyInput label="私钥" value={privateKey} onChange={setPrivateKey} />
            <p className="text-xs leading-5 text-ink-muted">
              只填私钥时会自动生成对应公钥。也可以只导入公钥，用于加密。
            </p>
          </>
        )}
        {error && (
          <p role="alert" className="text-[13px] text-danger">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            取消
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={pending || (!generating && !publicKey.trim() && !privateKey.trim())}
          >
            {generating ? (pending ? '生成中…' : '生成') : '导入'}
          </Button>
        </div>
      </form>
    </ResponsiveDialog>
  );
}

function KeyInput({
  label,
  value,
  onChange,
}: {
  readonly label: '公钥' | '私钥';
  readonly value: string;
  readonly onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <textarea
        spellCheck={false}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder={
          label === '公钥' ? '-----BEGIN PUBLIC KEY-----' : '-----BEGIN RSA PRIVATE KEY-----'
        }
        className={cn(codeClass, 'mt-1.5')}
      />
    </label>
  );
}

function CipherPanel({
  mode,
  keys,
}: {
  readonly mode: 'encrypt' | 'decrypt';
  readonly keys: readonly RsaKeyPair[];
}) {
  const encrypt = mode === 'encrypt';
  const available = encrypt ? keys : keys.filter((key) => key.privateKey);
  const [useLocal, setUseLocal] = useState(available.length > 0);
  const [selectedId, setSelectedId] = useState(keys[0]?.id ?? '');
  const [pastedKey, setPastedKey] = useState('');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<{ text: string; keyLabel?: string } | null>(null);
  const [error, setError] = useState('');
  const copy = useCopyText();

  const local = useLocal && available.length > 0;
  const selected = keys.find((key) => key.id === selectedId) ?? keys[0];
  const publicKey = local ? selected?.publicKey : pastedKey.trim();
  const bytes = utf8ByteLength(input);
  const limit = encrypt && publicKey ? publicKeyMaxBytes(publicKey) : null;
  const tooLong = limit !== null && bytes > limit;
  const count = encrypt ? 0 : extractCiphertextCandidates(input).length;
  const keyLabel = encrypt ? '公钥' : '私钥';
  const resultLabel = encrypt ? '密文' : '明文';

  function resetOutput() {
    setOutput(null);
    setError('');
  }

  function run() {
    if (encrypt) {
      const result = encryptWithPublicKey(publicKey, input);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setOutput({ text: result.ciphertext });
      void copy(result.ciphertext, '密文');
      return;
    }
    const match = tryDecryptText(
      input,
      local ? available : [{ id: 'temp', label: '临时私钥', privateKey: pastedKey }],
    );
    if (match) {
      setOutput({ text: match.plaintext, keyLabel: match.keyLabel });
    } else {
      setError(
        local ? '没有匹配的本地私钥，请尝试粘贴临时私钥。' : '解密失败，请检查私钥和密文是否匹配。',
      );
    }
  }

  return (
    <div className="space-y-5 pt-4 text-[13.5px]">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <span className={labelClass}>{keyLabel}</span>
          <div
            role="group"
            aria-label={`${keyLabel}来源`}
            className="flex items-center gap-4 text-[13px]"
          >
            {([true, false] as const).map((isLocal) => (
              <button
                type="button"
                key={String(isLocal)}
                aria-pressed={local === isLocal}
                disabled={isLocal && !available.length}
                className="h-8 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-brand aria-pressed:text-brand disabled:opacity-50"
                onClick={() => {
                  if (isLocal === local) return;
                  setUseLocal(isLocal);
                  resetOutput();
                }}
              >
                {isLocal ? '本地密钥' : encrypt ? '粘贴公钥' : '临时私钥'}
              </button>
            ))}
          </div>
        </div>
        {!local ? (
          <textarea
            aria-label={encrypt ? '公钥' : '临时私钥'}
            className={codeClass}
            spellCheck={false}
            rows={4}
            value={pastedKey}
            placeholder={encrypt ? '粘贴 PEM 或 Base64 公钥' : '粘贴私钥，仅用于本次解密'}
            onChange={(event) => {
              setPastedKey(event.target.value);
              resetOutput();
            }}
          />
        ) : encrypt ? (
          <ComposerSelect
            label="本地公钥"
            placeholder="选择本地密钥"
            value={selected.id}
            options={keys.map(({ id, label }) => ({ id, name: label }))}
            onChange={(id) => {
              setSelectedId(id);
              resetOutput();
            }}
            className={cn(inputClass, 'h-10 py-0')}
          />
        ) : (
          <p className="flex items-center gap-2 text-[13px] text-ink-muted">
            <KeyRound size={15} aria-hidden="true" />
            自动匹配本地的 {available.length} 把私钥
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className={labelClass}>
          <label htmlFor="rsa-input">{encrypt ? '明文' : '密文'}</label>
          <span
            className={cn(
              'text-xs font-normal tabular-nums',
              tooLong ? 'text-danger' : 'text-ink-subtle',
            )}
          >
            {encrypt
              ? `${bytes}${limit === null ? '' : ` / ${limit}`} 字节`
              : `检测到 ${count} 段候选密文`}
          </span>
        </div>
        <textarea
          id="rsa-input"
          value={input}
          placeholder={encrypt ? '输入要加密的文字' : '粘贴 Base64 密文'}
          rows={6}
          spellCheck={false}
          className={encrypt ? cn(inputClass, 'block resize-y leading-6!') : codeClass}
          onChange={(event) => {
            setInput(event.target.value);
            resetOutput();
          }}
        />
        {tooLong && (
          <p role="alert" className="text-[13px] text-danger">
            明文超出上限，请缩短内容。
          </p>
        )}
        {error && (
          <p role="alert" className="text-[13px] text-danger">
            {error}
          </p>
        )}
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-xs leading-5 text-ink-subtle">PKCS#1 v1.5 · Base64</span>
          <button
            type="button"
            className={primaryClass}
            disabled={
              encrypt ? !publicKey || !input || tooLong : !count || (!local && !pastedKey.trim())
            }
            onClick={run}
          >
            {encrypt ? (
              <LockKeyhole size={16} aria-hidden="true" />
            ) : (
              <LockKeyholeOpen size={16} aria-hidden="true" />
            )}
            {encrypt ? '加密并复制' : '解密'}
          </button>
        </div>
      </div>

      {output && (
        <section className="space-y-2 border-t border-line pt-3" aria-label={resultLabel}>
          <div className="flex items-center justify-between gap-2">
            <h3 className="min-w-0 truncate text-sm font-semibold text-ink">
              {resultLabel}
              {output.keyLabel && (
                <span className="ml-2 text-xs font-normal text-ink-muted">
                  使用「{output.keyLabel}」解密
                </span>
              )}
            </h3>
            <button
              type="button"
              className={cn(actionClass, '-mr-2')}
              onClick={() => void copy(output.text, resultLabel)}
            >
              <Copy size={15} aria-hidden="true" />
              复制{resultLabel}
            </button>
          </div>
          <textarea
            readOnly
            aria-label={resultLabel}
            value={output.text}
            rows={5}
            className={cn(encrypt ? codeClass : inputClass, 'block bg-surface-muted')}
            onFocus={(event) => event.currentTarget.select()}
          />
        </section>
      )}
    </div>
  );
}
