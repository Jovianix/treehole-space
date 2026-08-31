import { useState } from 'react';

import { normalizeSjtuAccount, TreeHoleClient } from '@treehole/api';
import { GrpcWebTransport } from '@treehole/transport';

import { describeRequestError } from './errors';
import { useSessionStore } from './session-store';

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
    <main>
      <h1>Treehole</h1>
      <p>浏览器内存会话。刷新页面后需要重新登录或重新输入令牌。</p>

      {step === 'account' ? (
        <form onSubmit={requestCode}>
          <h2>邮箱登录</h2>
          <p>
            <label>
              服务地址
              <input
                name="host"
                type="url"
                value={host}
                onChange={(event) => setHost(event.target.value)}
                autoComplete="url"
                required
              />
            </label>
          </p>
          <p>
            <label>
              SJTU 邮箱或账号前缀
              <input
                name="account"
                type="text"
                value={accountInput}
                onChange={(event) => setAccountInput(event.target.value)}
                autoComplete="username"
                required
              />
            </label>
          </p>
          <button type="submit" disabled={busy}>
            {busy ? '请求中…' : '发送验证码'}
          </button>
        </form>
      ) : (
        <form onSubmit={login}>
          <h2>输入验证码</h2>
          <p>验证码已发送到账号 {accountPrefix} 对应的邮箱。</p>
          <p>
            <label>
              六位验证码
              <input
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
            </label>
          </p>
          <button type="submit" disabled={busy || verificationCode.trim().length !== 6}>
            {busy ? '登录中…' : '登录'}
          </button>{' '}
          <button
            type="button"
            onClick={() => {
              setStep('account');
              setVerificationCode('');
              setMessage('');
              setError('');
            }}
            disabled={busy}
          >
            返回
          </button>
        </form>
      )}

      <details>
        <summary>使用已有会话令牌测试</summary>
        <form onSubmit={useToken}>
          <p>
            <label>
              服务地址
              <input
                name="token-host"
                type="url"
                value={host}
                onChange={(event) => setHost(event.target.value)}
                autoComplete="url"
                required
              />
            </label>
          </p>
          <p>
            <label>
              会话令牌
              <input
                name="session-token"
                type="password"
                value={directToken}
                onChange={(event) => setDirectToken(event.target.value)}
                autoComplete="off"
                required
              />
            </label>
          </p>
          <button type="submit">使用令牌进入</button>
        </form>
      </details>

      {message ? <p role="status">{message}</p> : null}
      {error ? <p role="alert">{error}</p> : null}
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
