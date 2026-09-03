import { useState } from 'react';
import { ArrowLeft, KeyRound, LogIn, Mail, Send, Server } from 'lucide-react';

import { normalizeSjtuAccount, TreeHoleClient } from '@treehole/api';
import { GrpcWebTransport } from '@treehole/transport';

import { describeRequestError } from './errors';
import { useSessionStore } from './session-store';
import { Button } from './shared/ui/button';

interface AuthPanelProps {
  readonly defaultHost: string;
}

type AuthStep = 'account' | 'code';

export function AuthPanel({ defaultHost }: AuthPanelProps) {
  const setSession = useSessionStore((state) => state.setSession);
  const [host, setHost] = useState(defaultHost);
  const [accountInput, setAccountInput] = useState('');
  const [accountPrefix, setAccountPrefix] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState<AuthStep>('account');
  const [directToken, setDirectToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const requestCode = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const normalizedHost = normalizeHost(host);
      const account = normalizeSjtuAccount(accountInput);
      const client = new TreeHoleClient(new GrpcWebTransport({ host: normalizedHost }));
      const result = await client.requestEmailCode(account);
      setHost(normalizedHost);
      setAccountPrefix(account);
      setStep('code');
      setMessage(
        `验证码请求成功（HTTP ${result.transport.httpStatus}，gRPC ${result.transport.grpcStatus}）。`,
      );
    } catch (requestError) {
      setError(describeRequestError(requestError));
    } finally {
      setBusy(false);
    }
  };

  const login = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const normalizedHost = normalizeHost(host);
      const code = verificationCode.trim();
      const client = new TreeHoleClient(new GrpcWebTransport({ host: normalizedHost }));
      const result = await client.loginWithEmailCode(accountPrefix, code);
      setSession({ host: normalizedHost, token: result.response.token });
    } catch (requestError) {
      setError(describeRequestError(requestError));
    } finally {
      setBusy(false);
    }
  };

  const useToken = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    try {
      setSession({ host: normalizeHost(host), token: directToken.trim() });
    } catch (requestError) {
      setError(describeRequestError(requestError));
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/20">
            <Mail size={28} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink">亦可赛艇</h1>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            浏览器内存会话。刷新页面后需要重新登录或重新输入令牌。
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
          {step === 'account' ? (
            <form className="space-y-5" onSubmit={requestCode}>
              <div>
                <h2 className="text-lg font-semibold text-ink">邮箱登录</h2>
                <p className="mt-1 text-sm text-ink-muted">使用站点绑定的 SJTU 邮箱获取验证码。</p>
              </div>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                服务地址
                <span className="relative">
                  <Server
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                    size={16}
                    aria-hidden="true"
                  />
                  <input
                    className="min-h-11 w-full rounded-lg border border-line bg-canvas pl-10 pr-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                    name="host"
                    type="url"
                    value={host}
                    onChange={(event) => setHost(event.target.value)}
                    autoComplete="url"
                    required
                  />
                </span>
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                SJTU 邮箱或账号前缀
                <span className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                    size={16}
                    aria-hidden="true"
                  />
                  <input
                    className="min-h-11 w-full rounded-lg border border-line bg-canvas pl-10 pr-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                    name="account"
                    type="text"
                    value={accountInput}
                    onChange={(event) => setAccountInput(event.target.value)}
                    autoComplete="username"
                    required
                  />
                </span>
              </label>
              <Button type="submit" variant="primary" disabled={busy} className="w-full">
                <Send size={16} aria-hidden="true" />
                {busy ? '请求中…' : '发送验证码'}
              </Button>
            </form>
          ) : (
            <form className="space-y-5" onSubmit={login}>
              <div>
                <h2 className="text-lg font-semibold text-ink">输入验证码</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  验证码已发送到账号 {accountPrefix} 对应的邮箱。
                </p>
              </div>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                六位验证码
                <span className="relative">
                  <KeyRound
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                    size={16}
                    aria-hidden="true"
                  />
                  <input
                    className="min-h-11 w-full rounded-lg border border-line bg-canvas pl-10 pr-3 text-sm tracking-[0.35em] text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                    name="verification-code"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={verificationCode}
                    onChange={(event) => setVerificationCode(event.target.value)}
                    autoComplete="one-time-code"
                    required
                  />
                </span>
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={busy || verificationCode.trim().length !== 6}
                  className="flex-1"
                >
                  <LogIn size={16} aria-hidden="true" />
                  {busy ? '登录中…' : '登录'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setStep('account');
                    setVerificationCode('');
                    setMessage('');
                    setError('');
                  }}
                  disabled={busy}
                  className="sm:w-auto"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  返回
                </Button>
              </div>
            </form>
          )}

          <details className="mt-6 border-t border-line pt-5">
            <summary className="cursor-pointer text-sm font-medium text-ink-muted">
              使用已有会话令牌测试
            </summary>
            <form className="mt-4 space-y-4" onSubmit={useToken}>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                服务地址
                <input
                  className="min-h-10 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  name="token-host"
                  type="url"
                  value={host}
                  onChange={(event) => setHost(event.target.value)}
                  autoComplete="url"
                  required
                />
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
                会话令牌
                <input
                  className="min-h-10 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  name="session-token"
                  type="password"
                  value={directToken}
                  onChange={(event) => setDirectToken(event.target.value)}
                  autoComplete="off"
                  required
                />
              </label>
              <Button type="submit" size="sm">
                使用令牌进入
              </Button>
            </form>
          </details>
        </div>

        {message ? (
          <p
            role="status"
            className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-success dark:border-green-900 dark:bg-green-950/40"
          >
            {message}
          </p>
        ) : null}
        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger dark:border-red-900 dark:bg-red-950/40"
          >
            {error}
          </p>
        ) : null}
      </div>
    </main>
  );
}

function normalizeHost(value: string): string {
  const host = value.trim().replace(/\/+$/, '');
  if (!host) {
    throw new Error('服务地址不能为空');
  }
  return host;
}
