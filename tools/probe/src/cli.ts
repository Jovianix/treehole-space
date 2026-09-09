import { model } from '@treehole/proto';
import { TreeHoleClient, normalizeSjtuAccount, type Int64Input } from '@treehole/api';
import { requireTreeHoleToken, readTreeHoleToken, TREEHOLE_TOKEN_ENV } from '@treehole/auth';
import { GrpcWebError, GrpcWebTransport } from '@treehole/transport';
import { emitKeypressEvents } from 'node:readline';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

import {
  runAppreciationRepeatSmoke as runAppreciationRepeatChecks,
  runIdentityMutationSmoke as runIdentityMutationChecks,
  runInteractionSmoke as runInteractionSmokeChecks,
  runRatingTransitionSmoke as runRatingTransitionChecks,
  type InteractionSmokeCheck,
} from './interaction-smoke.js';

const DEFAULT_HOST = 'https://proxy.treehole.qaq.ac.cn';

interface CliOptions {
  readonly command: string[];
  readonly loginSource: model.LoginSource;
}

async function main(): Promise<void> {
  const options = parseArguments(process.argv.slice(2));
  const transport = new GrpcWebTransport({ host: DEFAULT_HOST });
  const client = new TreeHoleClient(transport);
  const command = options.command.join(' ');

  switch (command) {
    case 'ping':
      await runPing(client);
      return;
    case 'auth request-code':
      await requestEmailCode(client, options);
      return;
    case 'auth login':
      await loginWithEmailCode(client, options);
      return;
    case 'session status':
      await printSessionStatus();
      return;
    case 'core smoke':
    case 'core-read':
      await runCoreSmoke();
      return;
    case 'personal smoke':
    case 'personal-read':
      await runPersonalSmoke();
      return;
    case 'interaction smoke':
      await runInteractionSmokeCommand();
      return;
    case 'interaction rating-transition':
      await runRatingTransitionCommand();
      return;
    case 'interaction identity-mutation':
      await runIdentityMutationCommand();
      return;
    case 'interaction appreciation-repeat':
      await runAppreciationRepeatCommand();
      return;
    default:
      printUsage();
      process.exitCode = 2;
  }
}

async function runPing(client: TreeHoleClient): Promise<void> {
  const startedAt = performance.now();
  const result = await client.ping();
  printJson({
    operation: 'Ping',
    host: DEFAULT_HOST,
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    elapsedMs: Math.round(performance.now() - startedAt),
  });
}

async function requestEmailCode(client: TreeHoleClient, options: CliOptions): Promise<void> {
  const account = normalizeSjtuAccount(await promptLine('SJTU email or account prefix: '));
  const result = await client.requestEmailCode(account, { loginSource: options.loginSource });

  printJson({
    operation: 'GetOAuthConfig',
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    verificationRequested: true,
    authorizeUrlReturned: result.response.authorizeUrl.length > 0,
    scopeCount: result.response.scopes.length,
  });
}

async function loginWithEmailCode(client: TreeHoleClient, options: CliOptions): Promise<void> {
  const account = normalizeSjtuAccount(await promptLine('SJTU email or account prefix: '));
  const code = await promptSecret('Six-digit verification code: ');
  const result = await client.loginWithEmailCode(account, code, {
    loginSource: options.loginSource,
    webSource: model.WebSource.WEBSOURCEPRODSERVER,
  });
  const token = result.response.token.trim();
  if (!token) {
    throw new Error('OAuthLogin returned an empty token');
  }

  printJson({
    operation: 'OAuthLogin',
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    authenticated: true,
    token,
    environmentVariable: TREEHOLE_TOKEN_ENV,
  });
}

async function printSessionStatus(): Promise<void> {
  const token = readTreeHoleToken();
  printJson(
    token
      ? {
          authenticated: true,
          host: DEFAULT_HOST,
          tokenEnvironmentVariable: TREEHOLE_TOKEN_ENV,
        }
      : {
          authenticated: false,
          host: DEFAULT_HOST,
          tokenEnvironmentVariable: TREEHOLE_TOKEN_ENV,
        },
  );
}

function createAuthenticatedClient(): TreeHoleClient {
  const token = requireTreeHoleToken();
  return new TreeHoleClient(new GrpcWebTransport({ host: DEFAULT_HOST }), { token });
}

async function runCoreSmoke(): Promise<void> {
  const client = createAuthenticatedClient();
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
    host: DEFAULT_HOST,
    authenticated: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runPersonalSmoke(): Promise<void> {
  const client = createAuthenticatedClient();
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
    host: DEFAULT_HOST,
    authenticated: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runInteractionSmokeCommand(): Promise<void> {
  const client = createAuthenticatedClient();
  const checks: readonly InteractionSmokeCheck[] = await runInteractionSmokeChecks(client);

  printJson({
    operation: 'interaction-smoke',
    host: DEFAULT_HOST,
    authenticated: true,
    reversibleOnly: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runRatingTransitionCommand(): Promise<void> {
  const client = createAuthenticatedClient();
  const checks = await runRatingTransitionChecks(client);
  printJson({
    operation: 'interaction-rating-transition',
    host: DEFAULT_HOST,
    authenticated: true,
    reversibleOnly: true,
    directSwitchTest: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runIdentityMutationCommand(): Promise<void> {
  const client = createAuthenticatedClient();
  const checks = await runIdentityMutationChecks(client);
  printJson({
    operation: 'interaction-identity-mutation',
    host: DEFAULT_HOST,
    authenticated: true,
    reversibleOnly: false,
    destructiveTest: true,
    checks,
  });
  if (checks.some((check) => 'ok' in check && !check.ok)) {
    process.exitCode = 1;
  }
}

async function runAppreciationRepeatCommand(): Promise<void> {
  const client = createAuthenticatedClient();
  const checks = await runAppreciationRepeatChecks(client);
  printJson({
    operation: 'interaction-appreciation-repeat',
    host: DEFAULT_HOST,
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
  let loginSource = model.LoginSource.LOGINSOURCEWEB;

  for (let index = 0; index < arguments_.length; index += 1) {
    const argument = arguments_[index];
    if (argument === '--host') {
      requireOptionValue(arguments_, index + 1, '--host');
      throw new Error(`host is fixed at ${DEFAULT_HOST}; --host is not supported`);
    } else if (argument === '--login-source') {
      const source = requireOptionValue(arguments_, ++index, '--login-source');
      loginSource = parseLoginSource(source);
    } else {
      command.push(argument);
    }
  }

  return { command, loginSource };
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
  stdout.write(`  npm run probe -- ping\n`);
  stdout.write(`  npm run probe -- auth request-code [--login-source web|android|ios]\n`);
  stdout.write(`  npm run probe -- auth login [--login-source web|android|ios]\n`);
  stdout.write(`  npm run probe -- session status\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- core smoke\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- personal smoke\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- interaction smoke\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- interaction rating-transition\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- interaction identity-mutation\n`);
  stdout.write(`  TREEHOLE_TOKEN=<token> npm run probe -- interaction appreciation-repeat\n`);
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
