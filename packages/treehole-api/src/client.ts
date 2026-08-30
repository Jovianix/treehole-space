import { model } from '@treehole/proto';
import type { UnaryResult, UnaryTransport } from '@treehole/transport';

const TREEHOLE_SERVICE = '/model.TreeHole';

export interface RpcResult<T> {
  readonly response: T;
  readonly transport: UnaryResult;
}

export interface EmailLoginOptions {
  loginSource?: model.LoginSource;
  webSource?: model.WebSource;
}

export class TreeHoleClient {
  constructor(private readonly transport: UnaryTransport) {}

  async ping(): Promise<RpcResult<model.EmptyRequest>> {
    const requestBytes = model.EmptyRequest.encode({}).finish();
    const transport = await this.transport.unary(`${TREEHOLE_SERVICE}/Ping`, requestBytes);
    const response = model.EmptyRequest.decode(transport.data);
    return { response, transport };
  }

  async requestEmailCode(
    accountInput: string,
    options: EmailLoginOptions = {},
  ): Promise<RpcResult<model.OAuthConfigResponse>> {
    const account = normalizeSjtuAccount(accountInput);
    const requestBytes = model.OAuthConfigRequest.encode({
      channel: model.OAuthLoginChannel.LOGINWITHSJTUMAIL,
      source: options.loginSource ?? model.LoginSource.LOGINSOURCEWEB,
      account,
    }).finish();
    const transport = await this.transport.unary(
      `${TREEHOLE_SERVICE}/GetOAuthConfig`,
      requestBytes,
    );
    const response = model.OAuthConfigResponse.decode(transport.data);
    return { response, transport };
  }

  async loginWithEmailCode(
    accountInput: string,
    verificationCode: string,
    options: EmailLoginOptions = {},
  ): Promise<RpcResult<model.OAuthLoginResponse>> {
    const account = normalizeSjtuAccount(accountInput);
    const code = normalizeVerificationCode(verificationCode);
    const requestBytes = model.OAuthLoginRequest.encode({
      code,
      channel: model.OAuthLoginChannel.LOGINWITHSJTUMAIL,
      source: options.loginSource ?? model.LoginSource.LOGINSOURCEWEB,
      webSource: options.webSource ?? model.WebSource.WEBSOURCEPRODSERVER,
      account,
    }).finish();
    const transport = await this.transport.unary(`${TREEHOLE_SERVICE}/OAuthLogin`, requestBytes);
    const response = model.OAuthLoginResponse.decode(transport.data);

    if (!response.token) {
      throw new Error('OAuthLogin succeeded without returning a token');
    }

    return { response, transport };
  }
}

export function normalizeSjtuAccount(input: string): string {
  const trimmed = input.trim();
  const domainMatch = trimmed.match(/^(.+)@sjtu\.edu\.cn$/i);
  const account = domainMatch?.[1] ?? trimmed;

  if (!account || account.includes('@') || /\s/.test(account)) {
    throw new Error('expected an SJTU email address or email account prefix');
  }

  return account;
}

export function normalizeVerificationCode(input: string): string {
  const code = input.trim();
  if (!/^\d{6}$/.test(code)) {
    throw new Error('verification code must contain exactly six digits');
  }
  return code;
}
