import { FileAuthStore } from '@treehole/auth';
import { model } from '@treehole/proto';
import { TreeHoleClient, normalizeSjtuAccount } from '@treehole/api';
import { GrpcWebError, GrpcWebTransport } from '@treehole/transport';
import { emitKeypressEvents } from 'node:readline';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_HOST = 'https://proxy.treehole.qaq.ac.cn';
const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

interface CliOptions {
  readonly command: string[];
  readonly host: string;
  readonly loginSource: model.LoginSource;
}

async function main(): Promise<void> {
  const options = parseArguments(process.argv.slice(2));
  const transport = new GrpcWebTransport({ host: options.host });
  const client = new TreeHoleClient(transport);
  const store = new FileAuthStore(
    process.env.TREEHOLE_SESSION_DIR?.trim() || resolve(PROJECT_ROOT, '.treehole'),
  );
  const command = options.command.join(' ');

  switch (command) {
    case 'ping':
      await runPing(client, options.host);
      return;
    case 'auth request-code':
      await requestEmailCode(client, store, options);
      return;
    case 'auth login':
      await loginWithEmailCode(store);
      return;
    case 'session status':
      await printSessionStatus(store);
      return;
    default:
      printUsage();
      process.exitCode = 2;
  }
}

async function runPing(client: TreeHoleClient, host: string): Promise<void> {
  const startedAt = performance.now();
  const result = await client.ping();
  printJson({
    operation: 'Ping',
    host,
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    elapsedMs: Math.round(performance.now() - startedAt),
  });
}

async function requestEmailCode(
  client: TreeHoleClient,
  store: FileAuthStore,
  options: CliOptions,
): Promise<void> {
  const account = normalizeSjtuAccount(await promptLine('SJTU email or account prefix: '));
  const webSource = model.WebSource.WEBSOURCEPRODSERVER;
  const result = await client.requestEmailCode(account, { loginSource: options.loginSource });

  await store.savePendingEmailAuth({
    version: 1,
    host: options.host,
    account,
    loginSource: options.loginSource,
    webSource,
    requestedAt: new Date().toISOString(),
  });

  printJson({
    operation: 'GetOAuthConfig',
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    verificationRequested: true,
    authorizeUrlReturned: result.response.authorizeUrl.length > 0,
    scopeCount: result.response.scopes.length,
    pendingStatePath: store.pendingPath,
  });
}

async function loginWithEmailCode(store: FileAuthStore): Promise<void> {
  const pending = await store.loadPendingEmailAuth();
  if (!pending) {
    throw new Error('no pending email authentication; run "auth request-code" first');
  }

  const code = await promptSecret('Six-digit verification code: ');
  const pendingClient = new TreeHoleClient(new GrpcWebTransport({ host: pending.host }));
  const result = await pendingClient.loginWithEmailCode(pending.account, code, {
    loginSource: pending.loginSource,
    webSource: pending.webSource,
  });

  await store.saveSession({
    version: 1,
    host: pending.host,
    token: result.response.token,
    createdAt: new Date().toISOString(),
  });
  await store.clearPendingEmailAuth();

  printJson({
    operation: 'OAuthLogin',
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    authenticated: true,
    sessionPath: store.sessionPath,
  });
}

async function printSessionStatus(store: FileAuthStore): Promise<void> {
  const session = await store.loadSession();
  printJson(
    session
      ? {
          authenticated: true,
          host: session.host,
          createdAt: session.createdAt,
          sessionPath: store.sessionPath,
        }
      : {
          authenticated: false,
          sessionPath: store.sessionPath,
        },
  );
}

function parseArguments(arguments_: string[]): CliOptions {
  const command: string[] = [];
  let host = process.env.TREEHOLE_HOST?.trim() || DEFAULT_HOST;
  let loginSource = model.LoginSource.LOGINSOURCEWEB;

  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === '--host') {
      host = requireOptionValue(arguments_, ++index, '--host');
    } else if (argument === '--login-source') {
      const source = requireOptionValue(arguments_, ++index, '--login-source');
      loginSource = parseLoginSource(source);
    } else {
      command.push(argument);
    }
  }

  return { command, host, loginSource };
}

function parseLoginSource(value: string): model.LoginSource {
  switch (value.toLowerCase()) {
    case 'web':
      return model.LoginSource.LOGINSOURCEWEB;
    case 'android':
      return model.LoginSource.LOGINSOURCEANDROID;
    case 'ios':
      return model.LoginSource.LOGINSOURCEIOS;
    default:
      throw new Error(`unsupported login source: ${value}`);
  }
}

function requireOptionValue(arguments_: string[], index: number, option: string): string {
  const value = arguments_[index];
  if (!value) {
    throw new Error(`${option} requires a value`);
  }
  return value;
}

async function promptLine(prompt: string): Promise<string> {
  const readline = createInterface({ input: stdin, output: stdout });
  try {
    return await readline.question(prompt);
  } finally {
    readline.close();
  }
}

async function promptSecret(prompt: string): Promise<string> {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
    return promptLine(prompt);
  }

  stdout.write(prompt);
  emitKeypressEvents(stdin);
  stdin.setRawMode(true);
  stdin.resume();

  return new Promise((resolve, reject) => {
    let value = '';

    const cleanup = () => {
      stdin.off('keypress', onKeypress);
      stdin.setRawMode(false);
      stdin.pause();
    };

    const onKeypress = (text: string, key: { name?: string; ctrl?: boolean }) => {
      if (key.ctrl && key.name === 'c') {
        cleanup();
        stdout.write('\n');
        reject(new Error('authentication cancelled'));
      } else if (key.name === 'return' || key.name === 'enter') {
        cleanup();
        stdout.write('\n');
        resolve(value);
      } else if (key.name === 'backspace') {
        value = value.slice(0, -1);
      } else if (/^\d$/.test(text) && value.length < 6) {
        value += text;
      }
    };

    stdin.on('keypress', onKeypress);
  });
}

function printJson(value: unknown): void {
  stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function printUsage(): void {
  stdout.write(`Usage:\n`);
  stdout.write(`  npm run probe -- ping [--host <url>]\n`);
  stdout.write(
    `  npm run probe -- auth request-code [--host <url>] [--login-source web|android|ios]\n`,
  );
  stdout.write(`  npm run probe -- auth login\n`);
  stdout.write(`  npm run probe -- session status\n`);
}

main().catch((error: unknown) => {
  if (error instanceof GrpcWebError) {
    printJson({
      error: 'grpc-web',
      httpStatus: error.httpStatus,
      grpcStatus: error.code,
      message: error.grpcMessage ?? error.message,
    });
  } else {
    printJson({
      error: 'client',
      message: error instanceof Error ? error.message : 'unknown error',
    });
  }
  process.exitCode = 1;
});
