import { useMemo, useState } from 'react';

import {
  CORE_REQUEST_NAMES,
  createCoreRequestClient,
  runCoreRequest,
  runThreadPostsRequest,
  runThreadRequest,
  type CoreRequestName,
  type RpcResultLike,
} from './core-request-runner';

const DEFAULT_HOST =
  import.meta.env.VITE_TREEHOLE_HOST?.trim() || 'https://proxy.treehole.qaq.ac.cn';

type RequestState = 'idle' | 'running' | 'success' | 'error';
type ResponseName = CoreRequestName | 'GetThread' | 'GetThreadPostsEx';

interface RequestRecord {
  readonly state: RequestState;
  readonly summary?: string;
  readonly error?: string;
  readonly transport?: {
    readonly httpStatus: number;
    readonly grpcStatus: number;
    readonly bytes: number;
    readonly elapsedMs: number;
  };
}

const INITIAL_RESULTS: Record<CoreRequestName, RequestRecord> = Object.fromEntries(
  CORE_REQUEST_NAMES.map((name) => [name, { state: 'idle' }]),
) as Record<CoreRequestName, RequestRecord>;

function App() {
  const [host, setHost] = useState(DEFAULT_HOST);
  const [token, setToken] = useState('');
  const [results, setResults] = useState(INITIAL_RESULTS);
  const [threadId, setThreadId] = useState('');
  const [threadResult, setThreadResult] = useState<RequestRecord>({ state: 'idle' });
  const [threadPostsResult, setThreadPostsResult] = useState<RequestRecord>({ state: 'idle' });

  const client = useMemo(() => {
    try {
      return createCoreRequestClient(host, token.trim());
    } catch {
      return null;
    }
  }, [host, token]);

  const run = async (name: CoreRequestName) => {
    if (!client) {
      setResults((current) => ({
        ...current,
        [name]: { state: 'error', error: 'Host must not be empty.' },
      }));
      return;
    }

    const startedAt = performance.now();
    setResults((current) => ({
      ...current,
      [name]: { state: 'running' },
    }));

    try {
      const result = await runCoreRequest(client, name);
      if (name === 'GetLatestThreads') {
        const firstThreadId = extractFirstThreadId(result.response);
        if (firstThreadId) {
          setThreadId((current) => current || firstThreadId);
        }
      }
      setResults((current) => ({
        ...current,
        [name]: toSuccessRecord(result, performance.now() - startedAt, name),
      }));
    } catch (error) {
      setResults((current) => ({
        ...current,
        [name]: {
          state: 'error',
          error: redactError(error),
          transport: readTransport(error),
        },
      }));
    }
  };

  const runThread = async () => {
    if (!client) {
      setThreadResult({ state: 'error', error: 'Host must not be empty.' });
      return;
    }

    const requestedThreadId = threadId.trim();
    if (!requestedThreadId) {
      setThreadResult({
        state: 'error',
        error: 'Enter a thread id, or run GetLatestThreads first to use its first result.',
      });
      return;
    }

    const startedAt = performance.now();
    setThreadResult({ state: 'running' });
    try {
      const result = await runThreadRequest(client, requestedThreadId);
      setThreadResult(toSuccessRecord(result, performance.now() - startedAt, 'GetThread'));
    } catch (error) {
      setThreadResult({
        state: 'error',
        error: redactError(error),
        transport: readTransport(error),
      });
    }
  };

  const runThreadPosts = async () => {
    if (!client) {
      setThreadPostsResult({ state: 'error', error: 'Host must not be empty.' });
      return;
    }

    const requestedThreadId = threadId.trim();
    if (!requestedThreadId) {
      setThreadPostsResult({
        state: 'error',
        error: 'Enter a thread id, or run GetLatestThreads first to use its first result.',
      });
      return;
    }

    const startedAt = performance.now();
    setThreadPostsResult({ state: 'running' });
    try {
      const result = await runThreadPostsRequest(client, requestedThreadId);
      setThreadPostsResult(
        toSuccessRecord(result, performance.now() - startedAt, 'GetThreadPostsEx'),
      );
    } catch (error) {
      setThreadPostsResult({
        state: 'error',
        error: redactError(error),
        transport: readTransport(error),
      });
    }
  };

  const runThreadBundle = async () => {
    await runThread();
    await runThreadPosts();
  };

  return (
    <main>
      <h1>Treehole RPC smoke test</h1>
      <p>Read-only compatibility client probe. Credentials stay in this page&apos;s memory.</p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <p>
          <label>
            Host
            <input
              name="host"
              type="url"
              value={host}
              onChange={(event) => setHost(event.target.value)}
              size={56}
              spellCheck={false}
              autoComplete="url"
            />
          </label>
        </p>
        <p>
          <label>
            Session token
            <input
              name="token"
              type="password"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              size={56}
              spellCheck={false}
              autoComplete="off"
              placeholder="Optional for Ping; required by authenticated RPCs"
            />
          </label>
        </p>
      </form>

      <section aria-labelledby="requests-heading">
        <h2 id="requests-heading">Core requests</h2>
        <p>
          <button type="button" onClick={() => void runAll(run)}>
            Run all
          </button>
        </p>
        <ul>
          {CORE_REQUEST_NAMES.map((name) => {
            const record = results[name];
            return (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => void run(name)}
                  disabled={record.state === 'running'}
                >
                  {record.state === 'running' ? 'Running…' : `Run ${name}`}
                </button>{' '}
                <strong>{record.state}</strong>
                {record.transport ? (
                  <span>
                    {' '}
                    HTTP {record.transport.httpStatus}, gRPC {record.transport.grpcStatus},{' '}
                    {record.transport.bytes} response bytes, {record.transport.elapsedMs} ms
                  </span>
                ) : null}
                {record.summary ? <span> — {record.summary}</span> : null}
                {record.error ? <span> — {record.error}</span> : null}
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="thread-heading">
        <h2 id="thread-heading">Thread detail (optional)</h2>
        <p>
          <label>
            Thread id
            <input
              name="thread-id"
              inputMode="numeric"
              value={threadId}
              onChange={(event) => setThreadId(event.target.value)}
              size={24}
              spellCheck={false}
            />
          </label>{' '}
          <button
            type="button"
            onClick={() => void runThread()}
            disabled={threadResult.state === 'running'}
          >
            {threadResult.state === 'running' ? 'Running…' : 'Run GetThread'}
          </button>{' '}
          <button
            type="button"
            onClick={() => void runThreadBundle()}
            disabled={threadResult.state === 'running' || threadPostsResult.state === 'running'}
          >
            Run detail and posts
          </button>
        </p>
        <p>
          {threadResult.state === 'idle' ? 'Run latest threads to populate the first id.' : null}
          <strong>{threadResult.state}</strong>
          {threadResult.transport ? (
            <span>
              {' '}
              HTTP {threadResult.transport.httpStatus}, gRPC {threadResult.transport.grpcStatus},{' '}
              {threadResult.transport.bytes} response bytes, {threadResult.transport.elapsedMs} ms
            </span>
          ) : null}
          {threadResult.summary ? <span> — {threadResult.summary}</span> : null}
          {threadResult.error ? <span> — {threadResult.error}</span> : null}
        </p>
        <p>
          <button
            type="button"
            onClick={() => void runThreadPosts()}
            disabled={threadPostsResult.state === 'running'}
          >
            {threadPostsResult.state === 'running' ? 'Running…' : 'Run GetThreadPostsEx'}
          </button>{' '}
          <strong>{threadPostsResult.state}</strong>
          {threadPostsResult.transport ? (
            <span>
              {' '}
              HTTP {threadPostsResult.transport.httpStatus}, gRPC{' '}
              {threadPostsResult.transport.grpcStatus}, {threadPostsResult.transport.bytes} response
              bytes, {threadPostsResult.transport.elapsedMs} ms
            </span>
          ) : null}
          {threadPostsResult.summary ? <span> — {threadPostsResult.summary}</span> : null}
          {threadPostsResult.error ? <span> — {threadPostsResult.error}</span> : null}
        </p>
      </section>
    </main>
  );
}

async function runAll(run: (name: CoreRequestName) => Promise<void>): Promise<void> {
  for (const name of CORE_REQUEST_NAMES) {
    await run(name);
  }
}

function toSuccessRecord(
  result: RpcResultLike,
  elapsedMs: number,
  name: ResponseName,
): RequestRecord {
  return {
    state: 'success',
    summary: summarizeResponse(name, result.response),
    transport: {
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      bytes: result.transport.data.byteLength,
      elapsedMs: Math.round(elapsedMs),
    },
  };
}

function summarizeResponse(name: ResponseName, response: unknown): string {
  if (name === 'Ping') {
    return 'empty response';
  }

  const object = asRecord(response);
  if (!object) {
    return 'protobuf response received';
  }

  if (name === 'GetProfile') {
    const identities = readArray(object.identities);
    return identities
      ? `profile response received; ${identities.length} identities`
      : 'profile response received';
  }

  if (name === 'GetSiteConfig') {
    return 'site config response received';
  }

  if (name === 'GetAllCategories') {
    return collectionSummary(object.categories, 'categories');
  }

  if (name === 'GetBrowsableTags') {
    return collectionSummary(object.tags, 'browsable tags');
  }

  if (name === 'GetAllTags') {
    return collectionSummary(object.tags, 'all tags');
  }

  if (name === 'GetLatestThreads') {
    return collectionSummary(object.threads, 'latest threads');
  }

  if (name === 'GetHottestThreads') {
    return collectionSummary(object.threads, 'hottest threads');
  }

  if (name === 'GetThread') {
    return 'thread response received';
  }

  return collectionSummary(object.posts, 'thread posts');
}

function collectionSummary(value: unknown, label: string): string {
  const items = readArray(value);
  if (!items) {
    return `${label} response received`;
  }

  return `${items.length} ${label}`;
}

function readIdentifier(value: unknown): string | undefined {
  const object = asRecord(value);
  const model = object ? asRecord(object.model) : undefined;
  const id = model?.id ?? object?.id;
  if (typeof id === 'string' || typeof id === 'number') {
    return String(id);
  }
  if (typeof id === 'object' && id !== null && 'toString' in id) {
    const stringValue = String(id);
    return /^\d+$/.test(stringValue) ? stringValue : undefined;
  }
  return undefined;
}

function extractFirstThreadId(response: unknown): string | undefined {
  const object = asRecord(response);
  const threads = object ? readArray(object.threads) : undefined;
  return threads?.length ? readIdentifier(threads[0]) : undefined;
}

function readArray(value: unknown): unknown[] | undefined {
  return Array.isArray(value) ? value : undefined;
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : undefined;
}

function redactError(error: unknown): string {
  const message = error instanceof Error ? error.message : 'request failed';
  return message
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/(?:token|authorization)[=:]\s*\S+/gi, '$1=[redacted]');
}

function readTransport(error: unknown): RequestRecord['transport'] {
  const object = asRecord(error);
  const httpStatus = object?.httpStatus;
  const grpcStatus = object?.code;
  if (typeof httpStatus !== 'number' || typeof grpcStatus !== 'number') {
    return undefined;
  }
  return {
    httpStatus,
    grpcStatus,
    bytes: 0,
    elapsedMs: 0,
  };
}

export default App;
