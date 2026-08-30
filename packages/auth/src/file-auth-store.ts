import { chmod, mkdir, readFile, rename, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export interface PendingEmailAuth {
  readonly version: 1;
  readonly host: string;
  readonly account: string;
  readonly loginSource: number;
  readonly webSource: number;
  readonly requestedAt: string;
}

export interface PersistedSession {
  readonly version: 1;
  readonly host: string;
  readonly token: string;
  readonly createdAt: string;
}

export class FileAuthStore {
  readonly baseDir: string;
  readonly pendingPath: string;
  readonly sessionPath: string;

  constructor(baseDir = resolve(process.cwd(), '.treehole')) {
    this.baseDir = baseDir;
    this.pendingPath = resolve(baseDir, 'pending-email-auth.json');
    this.sessionPath = resolve(baseDir, 'session.json');
  }

  async savePendingEmailAuth(record: PendingEmailAuth): Promise<void> {
    await this.writePrivateJson(this.pendingPath, record);
  }

  async loadPendingEmailAuth(): Promise<PendingEmailAuth | undefined> {
    return this.readJsonIfPresent(this.pendingPath, isPendingEmailAuth);
  }

  async clearPendingEmailAuth(): Promise<void> {
    await unlinkIfPresent(this.pendingPath);
  }

  async saveSession(record: PersistedSession): Promise<void> {
    if (!record.token) {
      throw new Error('refusing to persist an empty session token');
    }
    await this.writePrivateJson(this.sessionPath, record);
  }

  async loadSession(): Promise<PersistedSession | undefined> {
    return this.readJsonIfPresent(this.sessionPath, isPersistedSession);
  }

  private async readJsonIfPresent<T>(
    path: string,
    validator: (value: unknown) => value is T,
  ): Promise<T | undefined> {
    try {
      const parsed: unknown = JSON.parse(await readFile(path, 'utf8'));
      if (!validator(parsed)) {
        throw new Error(`invalid authentication state file: ${path}`);
      }
      return parsed;
    } catch (error) {
      if (isNotFoundError(error)) {
        return undefined;
      }
      throw error;
    }
  }

  private async writePrivateJson(path: string, value: unknown): Promise<void> {
    await mkdir(this.baseDir, { recursive: true, mode: 0o700 });
    await chmod(this.baseDir, 0o700);
    const temporaryPath = `${path}.${process.pid}.tmp`;

    try {
      await writeFile(temporaryPath, `${JSON.stringify(value, null, 2)}\n`, {
        encoding: 'utf8',
        flag: 'wx',
        mode: 0o600,
      });
      await rename(temporaryPath, path);
      await chmod(path, 0o600);
    } catch (error) {
      await unlinkIfPresent(temporaryPath);
      throw error;
    }
  }
}

function isPendingEmailAuth(value: unknown): value is PendingEmailAuth {
  if (!isRecord(value)) {
    return false;
  }
  return (
    value.version === 1 &&
    typeof value.host === 'string' &&
    typeof value.account === 'string' &&
    typeof value.loginSource === 'number' &&
    typeof value.webSource === 'number' &&
    typeof value.requestedAt === 'string'
  );
}

function isPersistedSession(value: unknown): value is PersistedSession {
  if (!isRecord(value)) {
    return false;
  }
  return (
    value.version === 1 &&
    typeof value.host === 'string' &&
    typeof value.token === 'string' &&
    value.token.length > 0 &&
    typeof value.createdAt === 'string'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNotFoundError(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}

async function unlinkIfPresent(path: string): Promise<void> {
  try {
    await unlink(path);
  } catch (error) {
    if (!isNotFoundError(error)) {
      throw error;
    }
  }
}
