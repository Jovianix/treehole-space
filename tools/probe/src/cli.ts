import { FileAuthStore } from '@treehole/auth';
import { model } from '@treehole/proto';
import { TreeHoleClient, normalizeSjtuAccount, type Int64Input } from '@treehole/api';
import { GrpcWebError, GrpcWebTransport } from '@treehole/transport';
import { emitKeypressEvents } from 'node:readline';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  runAppreciationRepeatSmoke as runAppreciationRepeatChecks,
  runIdentityMutationSmoke as runIdentityMutationChecks,
  runInteractionSmoke as runInteractionSmokeChecks,
  runRatingTransitionSmoke as runRatingTransitionChecks,
  type InteractionSmokeCheck,
} from './interaction-smoke.js';

const DEFAULT_HOST = 'https://proxy.treehole.qaq.ac.cn';
const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

interface CliOptions {
  readonly command: string[];
  readonly host: string;
  readonly hostExplicit: boolean;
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
    case 'core smoke':
    case 'core-read':
      await runCoreSmoke(store, options);
      return;
    case 'personal smoke':
    case 'personal-read':
      await runPersonalSmoke(store, options);
      return;
    case 'interaction smoke':
      await runInteractionSmokeCommand(store, options);
      return;
    case 'interaction rating-transition':
      await runRatingTransitionCommand(store, options);
      return;
    case 'interaction identity-mutation':
      await runIdentityMutationCommand(store, options);
      return;
    case 'interaction appreciation-repeat':
      await runAppreciationRepeatCommand(store, options);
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

async function runCoreSmoke(store: FileAuthStore, options: CliOptions): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks: CoreSmokeCheck[] = [];

  await collectSmokeCheck(
    checks,
    'GetSiteConfig',
    () => client.getSiteConfig(),
    (response) => ({
      hasUserBackground: Boolean(response.response.userBgUrl),
    }),
  );
  await collectSmokeCheck(
    checks,
    'GetProfile',
    () => client.getProfile(),
    (response) => ({
      identityCount: response.response.identities.length,
    }),
  );
  await collectSmokeCheck(
    checks,
    'GetAllCategories',
    () => client.getAllCategories(),
    (response) => ({ count: response.response.categories.length }),
  );
  await collectSmokeCheck(
    checks,
    'GetBrowsableTags',
    () => client.getBrowsableTags(),
    (response) => ({ count: response.response.tags.length }),
  );
  await collectSmokeCheck(
    checks,
    'GetAllTags',
    () => client.getAllTags({ all: true }),
    (response) => ({
      count: response.response.tags.length,
    }),
  );

  let firstThreadId: Int64Input | undefined;
  await collectSmokeCheck(
    checks,
    'GetLatestThreads',
    () => client.getLatestThreads({ size: 20 }),
    (response) => {
      const candidate = response.response.threads[0]?.model?.id;
      if (candidate !== undefined && candidate !== null) {
        firstThreadId = candidate;
      }
      return { count: response.response.threads.length };
    },
  );
  await collectSmokeCheck(
    checks,
    'GetHottestThreads',
    () => client.getHottestThreads({ size: 20 }),
    (response) => ({ count: response.response.threads.length }),
  );

  if (firstThreadId !== undefined) {
    await collectSmokeCheck(
      checks,
      'GetThread',
      () => client.getThread(firstThreadId as Int64Input),
      () => ({ received: true }),
    );
    await collectSmokeCheck(
      checks,
      'GetThreadPostsEx',
      () =>
        client.getThreadPostsEx({
          threadId: firstThreadId as Int64Input,
          top: 0,
          last: 0,
          size: 15,
          sort: model.Sort.SORTASC,
          onlyAuthor: false,
          direction: model.LoadDirection.LOADDIRECTIONDOWN,
        }),
      (response) => ({
        count: response.response.posts.length,
        total: valueToSafeString(response.response.total),
      }),
    );
  } else {
    checks.push({ operation: 'GetThread', skipped: true, reason: 'latest thread list was empty' });
    checks.push({
      operation: 'GetThreadPostsEx',
      skipped: true,
      reason: 'latest thread list was empty',
    });
  }

  printJson({
    operation: 'core-smoke',
    host,
    authenticated: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runPersonalSmoke(store: FileAuthStore, options: CliOptions): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks: CoreSmokeCheck[] = [];

  await collectSmokeCheck(
    checks,
    'GetUserThreads',
    () => client.getUserThreads({ last: 0, size: 20, sort: model.Sort.SORTDESC }),
    (response) => ({ count: response.response.threads.length }),
  );
  await collectSmokeCheck(
    checks,
    'GetUserPosts',
    () => client.getUserPosts({ last: 0, size: 20, sort: model.Sort.SORTDESC }),
    (response) => ({
      count: response.response.posts.length,
      total: valueToSafeString(response.response.total),
    }),
  );
  await collectSmokeCheck(
    checks,
    'GetUserFavThreads',
    () => client.getUserFavThreads({ last: 0, size: 20, sort: model.Sort.SORTDESC }),
    (response) => ({ count: response.response.threads.length }),
  );
  await collectSmokeCheck(
    checks,
    'GetUnreadNotificationCount',
    () => client.getUnreadNotificationCount(),
    (response) => ({ count: valueToSafeString(response.response.count) }),
  );
  await collectSmokeCheck(
    checks,
    'GetAllNotifications',
    () => client.getAllNotifications({ last: 0, pageSize: 10 }),
    (response) => ({
      count: response.response.notifications.length,
      unreadCount: response.response.notifications.filter((notification) => !notification.hasRead)
        .length,
    }),
  );
  await collectSmokeCheck(
    checks,
    'GetCreateIdentityQuota',
    () => client.getCreateIdentityQuota(),
    (response) => ({
      remain: valueToSafeString(response.response.remain),
      monthlyRemain: valueToSafeString(response.response.monthlyRemain),
    }),
  );
  await collectSmokeCheck(
    checks,
    'GetPunishments',
    () => client.getPunishments(),
    (response) => ({ count: response.response.punishments.length }),
  );
  await collectOptionalSmokeCheck(
    checks,
    'GetUserStats',
    () => client.getUserStats(),
    () => ({ received: true }),
  );

  printJson({
    operation: 'personal-smoke',
    host,
    authenticated: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runInteractionSmokeCommand(
  store: FileAuthStore,
  options: CliOptions,
): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks: readonly InteractionSmokeCheck[] = await runInteractionSmokeChecks(client);

  printJson({
    operation: 'interaction-smoke',
    host,
    authenticated: true,
    reversibleOnly: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runRatingTransitionCommand(
  store: FileAuthStore,
  options: CliOptions,
): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks = await runRatingTransitionChecks(client);
  printJson({
    operation: 'interaction-rating-transition',
    host,
    authenticated: true,
    reversibleOnly: true,
    directSwitchTest: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runIdentityMutationCommand(
  store: FileAuthStore,
  options: CliOptions,
): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks = await runIdentityMutationChecks(client);
  printJson({
    operation: 'interaction-identity-mutation',
    host,
    authenticated: true,
    reversibleOnly: false,
    destructiveTest: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runAppreciationRepeatCommand(
  store: FileAuthStore,
  options: CliOptions,
): Promise<void> {
  const session = await store.loadSession();
  if (!session) {
    throw new Error('no saved session; complete authentication first');
  }

  const host = options.hostExplicit ? options.host : session.host;
  const client = new TreeHoleClient(new GrpcWebTransport({ host }), { token: session.token });
  const checks = await runAppreciationRepeatChecks(client);
  printJson({
    operation: 'interaction-appreciation-repeat',
    host,
    authenticated: true,
    reversibleOnly: false,
    destructiveTest: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

interface CoreSmokeSuccess {
  readonly operation: string;
  readonly httpStatus: number;
  readonly grpcStatus: number;
  readonly ok: true;
  readonly summary: Record<string, unknown>;
}

interface CoreSmokeFailure {
  readonly operation: string;
  readonly httpStatus?: number;
  readonly grpcStatus?: number;
  readonly ok: false;
  readonly message: string;
}

interface CoreSmokeSkipped {
  readonly operation: string;
  readonly skipped: true;
  readonly reason: string;
}

type CoreSmokeCheck = CoreSmokeSuccess | CoreSmokeFailure | CoreSmokeSkipped;

async function collectSmokeCheck<T>(
  checks: CoreSmokeCheck[],
  operation: string,
  call: () => Promise<{ response: T; transport: { httpStatus: number; grpcStatus: number } }>,
  summarize: (result: { response: T }) => Record<string, unknown>,
): Promise<void> {
  try {
    const result = await call();
    checks.push({
      operation,
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      ok: true,
      summary: summarize(result),
    });
  } catch (error) {
    checks.push({
      operation,
      ...(error instanceof GrpcWebError && error.httpStatus !== undefined
        ? { httpStatus: error.httpStatus }
        : {}),
      ...(error instanceof GrpcWebError && error.code !== undefined
        ? { grpcStatus: error.code }
        : {}),
      ok: false,
      message: smokeErrorMessage(error),
    });
  }
}

async function collectOptionalSmokeCheck<T>(
  checks: CoreSmokeCheck[],
  operation: string,
  call: () => Promise<{ response: T; transport: { httpStatus: number; grpcStatus: number } }>,
  summarize: (result: { response: T }) => Record<string, unknown>,
): Promise<void> {
  try {
    const result = await call();
    checks.push({
      operation,
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      ok: true,
      summary: summarize(result),
    });
  } catch (error) {
    if (error instanceof GrpcWebError && error.code === 12) {
      checks.push({
        operation,
        skipped: true,
        reason: 'server does not implement this optional RPC',
      });
      return;
    }
    checks.push({
      operation,
      ...(error instanceof GrpcWebError && error.httpStatus !== undefined
        ? { httpStatus: error.httpStatus }
        : {}),
      ...(error instanceof GrpcWebError && error.code !== undefined
        ? { grpcStatus: error.code }
        : {}),
      ok: false,
      message: smokeErrorMessage(error),
    });
  }
}

function smokeErrorMessage(error: unknown): string {
  if (error instanceof GrpcWebError) {
    return error.grpcMessage
      ? `gRPC request failed: ${sanitizeDiagnostic(error.grpcMessage)}`
      : 'gRPC request failed';
  }
  return error instanceof Error ? sanitizeDiagnostic(error.message) : 'request failed';
}

function sanitizeDiagnostic(message: string): string {
  return message
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/(?:token|authorization)[=:]\s*\S+/gi, '$1=[redacted]');
}

function valueToSafeString(value: unknown): string {
  if (typeof value === 'number' || typeof value === 'string' || typeof value === 'bigint') {
    return String(value);
  }
  if (value && typeof value === 'object' && 'toString' in value) {
    return String(value);
  }
  return '0';
}

function parseArguments(arguments_: string[]): CliOptions {
  const command: string[] = [];
  let host = process.env.TREEHOLE_HOST?.trim() || DEFAULT_HOST;
  let hostExplicit = false;
  let loginSource = model.LoginSource.LOGINSOURCEWEB;

  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === '--host') {
      host = requireOptionValue(arguments_, ++index, '--host');
      hostExplicit = true;
    } else if (argument === '--login-source') {
      const source = requireOptionValue(arguments_, ++index, '--login-source');
      loginSource = parseLoginSource(source);
    } else {
      command.push(argument);
    }
  }

  return { command, host, hostExplicit, loginSource };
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
  stdout.write(`  npm run probe -- core smoke [--host <url>]\n`);
  stdout.write(`  npm run probe -- personal smoke [--host <url>]\n`);
  stdout.write(`  npm run probe -- interaction smoke [--host <url>]\n`);
  stdout.write(`  npm run probe -- interaction rating-transition [--host <url>]\n`);
  stdout.write(`  npm run probe -- interaction identity-mutation [--host <url>]\n`);
  stdout.write(`  npm run probe -- interaction appreciation-repeat [--host <url>]\n`);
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
