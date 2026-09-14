import { model } from '@treehole/proto';
import { GrpcWebError } from '@treehole/transport';

import type { RpcResult, TreeHoleClient } from '@treehole/api';

export interface InteractionSmokeSuccess {
  readonly operation: string;
  readonly httpStatus: number;
  readonly grpcStatus: number;
  readonly ok: true;
  readonly summary: Record<string, unknown>;
}

export interface InteractionSmokeFailure {
  readonly operation: string;
  readonly httpStatus?: number;
  readonly grpcStatus?: number;
  readonly ok: false;
  readonly message: string;
}

export interface InteractionSmokeSkipped {
  readonly operation: string;
  readonly skipped: true;
  readonly reason: string;
}

export type InteractionSmokeCheck =
  InteractionSmokeSuccess | InteractionSmokeFailure | InteractionSmokeSkipped;

interface Rateable {
  readonly isLike: boolean;
  readonly isHate: boolean;
}

interface IdentityLike {
  readonly id: string;
  readonly isActive: boolean;
  readonly status: model.IdentityStatus;
}

export async function runInteractionSmoke(
  client: TreeHoleClient,
): Promise<readonly InteractionSmokeCheck[]> {
  const checks: InteractionSmokeCheck[] = [];
  const latest = await readLatestThread(client, checks);
  if (!latest) {
    checks.push({
      operation: 'interactions',
      skipped: true,
      reason: 'no thread with a usable id was returned',
    });
    return checks;
  }

  const threadId = latest.id;
  const thread = await readThread(client, threadId, checks);
  if (!thread) {
    checks.push({
      operation: 'interactions',
      skipped: true,
      reason: 'thread detail could not be loaded',
    });
    return checks;
  }

  await testThreadRating(client, threadId, thread, checks);
  await testThreadFavorite(client, threadId, thread.isFav, checks);

  const post = await readPost(client, threadId, checks);
  const postId = idOf(post?.model?.id);
  if (post && postId) {
    await testPostRating(client, postId, post, checks);
  } else {
    checks.push({
      operation: 'RatePost',
      skipped: true,
      reason: 'the selected thread returned no post with a usable id',
    });
  }

  await testActiveIdentity(client, checks);
  checks.push({
    operation: 'AppreciateThread/AppreciatePost',
    skipped: true,
    reason: 'appreciation is irreversible and spends fish; run only after explicit confirmation',
  });
  checks.push({
    operation: 'CreateIdentity/DisableIdentity',
    skipped: true,
    reason: 'identity creation consumes quota and disabling has no restore RPC',
  });

  return checks;
}

/**
 * Verifies whether the server accepts changing a thread rating directly from
 * LIKE to HATE (and vice versa), without an intermediate NORMAL request.
 *
 * A server-side rejection is recorded as an observation with ok=true when the
 * gRPC-Web request reached the server (HTTP 200). This lets the probe answer
 * the protocol question without treating an expected policy rejection as a
 * transport failure. Every sequence is cleared and the original rating is
 * restored before returning.
 */
export async function runRatingTransitionSmoke(
  client: TreeHoleClient,
): Promise<readonly InteractionSmokeCheck[]> {
  const checks: InteractionSmokeCheck[] = [];
  const latest = await readLatestThread(client, checks);
  if (!latest) {
    checks.push({
      operation: 'rating-transition',
      skipped: true,
      reason: 'no thread with a usable id was returned',
    });
    return checks;
  }

  const thread = await readThread(client, latest.id, checks);
  if (!thread) {
    checks.push({
      operation: 'rating-transition',
      skipped: true,
      reason: 'thread detail could not be loaded',
    });
    return checks;
  }

  if (thread.disableHate?.value) {
    checks.push({
      operation: 'RateThread LIKE <-> HATE direct transition',
      skipped: true,
      reason: 'the selected category marks hate as disabled',
    });
    return checks;
  }

  await testThreadRatingTransition(client, latest.id, thread, checks);
  return checks;
}

/**
 * Creates one identity and disables that newly-created identity. If creation
 * is unavailable because the account has no remaining capacity, the caller's
 * explicitly-authorized fallback is the latest non-active normal identity.
 */
export async function runIdentityMutationSmoke(
  client: TreeHoleClient,
): Promise<readonly InteractionSmokeCheck[]> {
  const checks: InteractionSmokeCheck[] = [];
  const before = await readIdentityProfile(client, checks, 'GetProfile (identity baseline)');
  if (!before) return checks;

  let quota: RpcResult<model.QuotaResponse>;
  try {
    quota = await client.getCreateIdentityQuota();
    checks.push(
      success('GetCreateIdentityQuota', quota, {
        remain: String(quota.response.remain),
        monthlyRemain: String(quota.response.monthlyRemain),
      }),
    );
  } catch (error) {
    checks.push(failure('GetCreateIdentityQuota', error));
    return checks;
  }

  if (quota.response.remain === 0 || String(quota.response.remain) === '0') {
    checks.push({
      operation: 'CreateIdentity',
      skipped: true,
      reason: 'the account has no remaining identity creation quota',
    });
    const candidate = newestIdentity(
      before.response.identities.filter(
        (identity) =>
          identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL &&
          !identity.isActive &&
          !identity.isSpecial,
      ),
    );
    const candidateId = idOf(candidate?.model?.id);
    if (!candidate || !candidateId) {
      checks.push({
        operation: 'DisableIdentity',
        skipped: true,
        reason: 'no latest non-active normal identity was available for the authorized test',
      });
    } else {
      checks.push(
        success('DisableIdentity target selection', before, {
          latestExistingIdentitySelected: true,
          targetActive: candidate.isActive ?? false,
          targetStatus: identityStatusName(
            candidate.status ?? model.IdentityStatus.IDENTITYSTATUSNORMAL,
          ),
        }),
      );
      await disableAndVerifyIdentity(client, candidateId, checks);
    }
    return checks;
  }

  let created: RpcResult<model.User>;
  try {
    created = await client.createIdentity();
    checks.push(
      success('CreateIdentity', created, {
        returnedIdentityCount: created.response.identities.length,
      }),
    );
  } catch (error) {
    checks.push(failure('CreateIdentity', error));
    return checks;
  }

  const afterCreate = await readIdentityProfile(
    client,
    checks,
    'GetProfile (verify CreateIdentity)',
  );
  if (!afterCreate) return checks;

  const beforeIds = new Set(
    before.response.identities
      .map((identity) => idOf(identity.model?.id))
      .filter((id): id is string => id !== undefined),
  );
  const newIdentities = afterCreate.response.identities.filter((identity) => {
    const id = idOf(identity.model?.id);
    return (
      id !== undefined &&
      !beforeIds.has(id) &&
      identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL
    );
  });
  const candidate = newestIdentity(newIdentities);
  checks.push(
    success('CreateIdentity effect', afterCreate, {
      identityCountBefore: before.response.identities.length,
      identityCountAfter: afterCreate.response.identities.length,
      newIdentityCount: newIdentities.length,
      testIdentitySelected: candidate !== undefined,
    }),
  );

  const candidateId = idOf(candidate?.model?.id);
  if (!candidate || !candidateId) {
    checks.push({
      operation: 'DisableIdentity',
      skipped: true,
      reason:
        'could not identify a newly-created normal identity; existing identities were not touched',
    });
    return checks;
  }

  await disableAndVerifyIdentity(client, candidateId, checks);
  return checks;
}

/**
 * Sends one appreciation and then repeats the exact same request for a
 * thread and one reply. Appreciation cannot be undone, so this probe checks
 * the fish balance before every call and stops when fewer than one fish is
 * available.
 */
export async function runAppreciationRepeatSmoke(
  client: TreeHoleClient,
): Promise<readonly InteractionSmokeCheck[]> {
  const checks: InteractionSmokeCheck[] = [];
  const latest = await readLatestThread(client, checks);
  if (!latest) {
    checks.push({
      operation: 'appreciation-repeat',
      skipped: true,
      reason: 'no thread with a usable id was returned',
    });
    return checks;
  }

  const thread = await readThread(client, latest.id, checks);
  if (!thread) {
    checks.push({
      operation: 'appreciation-repeat',
      skipped: true,
      reason: 'thread detail could not be loaded',
    });
    return checks;
  }

  const post = await readPost(client, latest.id, checks);
  const postId = idOf(post?.model?.id);
  const fishBefore = await readFish(client, checks, 'GetProfile (capture appreciation fish)');
  if (fishBefore === undefined) return checks;

  if (thread.isAppreciated) {
    checks.push({
      operation: 'AppreciateThread repeated request',
      skipped: true,
      reason: 'the selected thread is already appreciated; no additional irreversible request sent',
    });
  } else {
    await testRepeatedAppreciation(client, 'thread', latest.id, thread, fishBefore, checks);
  }

  if (!post || !postId) {
    checks.push({
      operation: 'AppreciatePost repeated request',
      skipped: true,
      reason: 'the selected thread returned no post with a usable id',
    });
  } else if (post.isAppreciated) {
    checks.push({
      operation: 'AppreciatePost repeated request',
      skipped: true,
      reason: 'the selected post is already appreciated; no additional irreversible request sent',
    });
  } else {
    const fishBeforePost = await readFish(
      client,
      checks,
      'GetProfile (capture post appreciation fish)',
    );
    if (fishBeforePost !== undefined) {
      await testRepeatedAppreciation(client, 'post', postId, post, fishBeforePost, checks);
    }
  }

  return checks;
}

async function disableAndVerifyIdentity(
  client: TreeHoleClient,
  identityId: string,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  let disabled: RpcResult<model.User>;
  try {
    disabled = await client.disableIdentity(identityId);
    const returned = findIdentity(disabled.response, identityId);
    checks.push(
      success('DisableIdentity', disabled, {
        returnedIdentityCount: disabled.response.identities.length,
        targetStatus: returned
          ? identityStatusName(returned.status ?? model.IdentityStatus.IDENTITYSTATUSNORMAL)
          : 'omitted',
      }),
    );
  } catch (error) {
    checks.push(failure('DisableIdentity', error));
    return;
  }

  const afterDisable = await readIdentityProfile(
    client,
    checks,
    'GetProfile (verify DisableIdentity)',
  );
  if (!afterDisable) return;
  const disabledIdentity = findIdentity(afterDisable.response, identityId);
  const disabledConfirmed =
    disabledIdentity === undefined ||
    disabledIdentity.status === model.IdentityStatus.IDENTITYSTATUSDELETED;
  if (disabledConfirmed) {
    checks.push(
      success('DisableIdentity effect', afterDisable, {
        targetPresent: disabledIdentity !== undefined,
        targetStatus: disabledIdentity
          ? identityStatusName(disabledIdentity.status ?? model.IdentityStatus.IDENTITYSTATUSNORMAL)
          : 'omitted',
        disabled: true,
      }),
    );
  } else {
    checks.push(
      failure(
        'DisableIdentity effect',
        new Error(
          `identity remained ${identityStatusName(
            disabledIdentity.status ?? model.IdentityStatus.IDENTITYSTATUSNORMAL,
          )} after DisableIdentity`,
        ),
      ),
    );
  }
}

async function readIdentityProfile(
  client: TreeHoleClient,
  checks: InteractionSmokeCheck[],
  operation: string,
): Promise<RpcResult<model.User> | undefined> {
  try {
    const result = await client.getProfile();
    checks.push(
      success(operation, result, {
        identityCount: result.response.identities.length,
        activeIdentityCount: result.response.identities.filter((identity) => identity.isActive)
          .length,
      }),
    );
    return result;
  } catch (error) {
    checks.push(failure(operation, error));
    return undefined;
  }
}

async function readFish(
  client: TreeHoleClient,
  checks: InteractionSmokeCheck[],
  operation: string,
): Promise<number | undefined> {
  try {
    const result = await client.getProfile();
    const fishCount = result.response.fish?.fishCount;
    if (fishCount === undefined || fishCount === null || !Number.isFinite(fishCount)) {
      checks.push(failure(operation, new Error('profile did not include a finite fish count')));
      return undefined;
    }
    checks.push(
      success(operation, result, {
        fishCount: roundedNumber(fishCount),
      }),
    );
    return fishCount;
  } catch (error) {
    checks.push(failure(operation, error));
    return undefined;
  }
}

async function testRepeatedAppreciation<T extends Appreciable>(
  client: TreeHoleClient,
  target: 'thread' | 'post',
  id: string,
  initial: T,
  fishBefore: number,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  let fish = fishBefore;
  let current = initial;
  for (const attempt of [1, 2]) {
    if (fish < 1) {
      checks.push({
        operation: appreciationOperation(target, attempt),
        skipped: true,
        reason: 'fewer than one fish remains; repeated appreciation was not sent',
      });
      break;
    }

    const result = await recordAppreciation(client, target, id, attempt, current, checks);
    if (result.response) current = result.response as T;

    const fishAfter = await readFish(
      client,
      checks,
      `GetProfile (fish after ${target} appreciation ${attempt})`,
    );
    if (fishAfter === undefined) break;
    fish = fishAfter;
  }
}

interface Appreciable {
  readonly appreciationCount: unknown;
  readonly isAppreciated: boolean;
}

interface AppreciationAttempt<T extends Appreciable> {
  readonly accepted: boolean;
  readonly response?: T;
}

async function recordAppreciation<T extends Appreciable>(
  client: TreeHoleClient,
  target: 'thread' | 'post',
  id: string,
  attempt: number,
  previous: T,
  checks: InteractionSmokeCheck[],
): Promise<AppreciationAttempt<T>> {
  const operation = appreciationOperation(target, attempt);
  try {
    const result = (target === 'thread'
      ? await client.appreciateThread({ id, amount: 1 })
      : await client.appreciatePost({ id, amount: 1 })) as unknown as RpcResult<T>;
    const response = result.response;
    checks.push(
      success(operation, result, {
        requestedAmount: 1,
        previousAppreciationCount: String(previous.appreciationCount),
        responseAppreciationCount: String(response.appreciationCount),
        responseIsAppreciated: response.isAppreciated,
        repeated: attempt === 2,
      }),
    );
    return { accepted: true, response };
  } catch (error) {
    if (error instanceof GrpcWebError && error.httpStatus === 200) {
      checks.push({
        operation,
        httpStatus: error.httpStatus,
        grpcStatus: error.code ?? -1,
        ok: true,
        summary: {
          requestedAmount: 1,
          repeated: attempt === 2,
          accepted: false,
          message: error.grpcMessage ? sanitize(error.grpcMessage) : 'server rejected request',
        },
      });
      return { accepted: false };
    }
    checks.push(failure(operation, error));
    return { accepted: false };
  }
}

function appreciationOperation(target: 'thread' | 'post', attempt: number): string {
  const method = target === 'thread' ? 'AppreciateThread' : 'AppreciatePost';
  return `${method} amount=1 (${attempt === 1 ? 'first request' : 'repeated request'})`;
}

function roundedNumber(value: number): number {
  return Math.round(value * 10_000) / 10_000;
}

async function readLatestThread(
  client: TreeHoleClient,
  checks: InteractionSmokeCheck[],
): Promise<{ readonly id: string } | undefined> {
  try {
    const result = await client.getLatestThreads({ size: 20 });
    const thread = result.response.threads.find((candidate) => idOf(candidate.model?.id));
    checks.push({
      operation: 'GetLatestThreads (select interaction target)',
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      ok: true,
      summary: { count: result.response.threads.length, selected: Boolean(thread) },
    });
    const id = idOf(thread?.model?.id);
    return id ? { id } : undefined;
  } catch (error) {
    checks.push(failure('GetLatestThreads (select interaction target)', error));
    return undefined;
  }
}

async function readThread(
  client: TreeHoleClient,
  threadId: string,
  checks: InteractionSmokeCheck[],
): Promise<model.Thread | undefined> {
  try {
    const result = await client.getThread(threadId);
    checks.push(
      success('GetThread (capture initial interaction state)', result, {
        hasId: Boolean(idOf(result.response.model?.id)),
        isLike: result.response.isLike,
        isHate: result.response.isHate,
        isFav: result.response.isFav,
      }),
    );
    return result.response;
  } catch (error) {
    checks.push(failure('GetThread (capture initial interaction state)', error));
    return undefined;
  }
}

async function readPost(
  client: TreeHoleClient,
  threadId: string,
  checks: InteractionSmokeCheck[],
): Promise<model.Post | undefined> {
  try {
    const result = await client.getThreadPostsEx({
      threadId,
      top: 0,
      last: 0,
      size: 15,
      sort: model.Sort.SORTASC,
      onlyAuthor: false,
      direction: model.LoadDirection.LOADDIRECTIONDOWN,
    });
    const post = result.response.posts.find((candidate) => idOf(candidate.model?.id));
    checks.push({
      operation: 'GetThreadPostsEx (select reply target)',
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      ok: true,
      summary: { count: result.response.posts.length, selected: Boolean(post) },
    });
    return post ? model.Post.create(post) : undefined;
  } catch (error) {
    checks.push(failure('GetThreadPostsEx (select reply target)', error));
    return undefined;
  }
}

async function testThreadRating(
  client: TreeHoleClient,
  threadId: string,
  initial: model.Thread,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  const original = rateOf(initial);
  let current: model.RateType | undefined = original;
  try {
    if (original !== model.RateType.RATETYPENORMAL) {
      current = (await recordRate(
        checks,
        'RateThread NORMAL (prepare)',
        () => client.rateThread({ id: threadId, type: model.RateType.RATETYPENORMAL }),
        model.RateType.RATETYPENORMAL,
      ))
        ? model.RateType.RATETYPENORMAL
        : undefined;
    }
    current = (await recordRate(
      checks,
      'RateThread LIKE',
      () => client.rateThread({ id: threadId, type: model.RateType.RATETYPELIKE }),
      model.RateType.RATETYPELIKE,
    ))
      ? model.RateType.RATETYPELIKE
      : undefined;
    current = (await recordRate(
      checks,
      'RateThread NORMAL (cancel LIKE)',
      () => client.rateThread({ id: threadId, type: model.RateType.RATETYPENORMAL }),
      model.RateType.RATETYPENORMAL,
    ))
      ? model.RateType.RATETYPENORMAL
      : undefined;

    if (initial.disableHate?.value) {
      checks.push({
        operation: 'RateThread HATE',
        skipped: true,
        reason: 'the selected category marks hate as disabled',
      });
    } else {
      current = (await recordRate(
        checks,
        'RateThread HATE',
        () => client.rateThread({ id: threadId, type: model.RateType.RATETYPEHATE }),
        model.RateType.RATETYPEHATE,
      ))
        ? model.RateType.RATETYPEHATE
        : undefined;
      current = (await recordRate(
        checks,
        'RateThread NORMAL (cancel HATE)',
        () => client.rateThread({ id: threadId, type: model.RateType.RATETYPENORMAL }),
        model.RateType.RATETYPENORMAL,
      ))
        ? model.RateType.RATETYPENORMAL
        : undefined;
    }
  } finally {
    if (current !== original) {
      await recordRate(
        checks,
        `RateThread restore ${rateName(original)}`,
        () => client.rateThread({ id: threadId, type: original }),
        original,
      );
    }
  }
}

async function testThreadRatingTransition(
  client: TreeHoleClient,
  threadId: string,
  initial: model.Thread,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  const original = rateOf(initial);
  let current: model.RateType | undefined = original;

  try {
    if (original !== model.RateType.RATETYPENORMAL) {
      current = (await recordRate(
        checks,
        `RateThread NORMAL (prepare transition from ${rateName(original)})`,
        () => client.rateThread({ id: threadId, type: model.RateType.RATETYPENORMAL }),
        model.RateType.RATETYPENORMAL,
      ))
        ? model.RateType.RATETYPENORMAL
        : undefined;
    }

    if (current !== model.RateType.RATETYPENORMAL) {
      checks.push({
        operation: 'RateThread direct transitions',
        skipped: true,
        reason: 'could not establish a neutral rating before testing direct transitions',
      });
      return;
    }

    current = await testDirectThreadRatingTransition(
      client,
      threadId,
      model.RateType.RATETYPELIKE,
      model.RateType.RATETYPEHATE,
      checks,
    );

    if (current === model.RateType.RATETYPENORMAL) {
      current = await testDirectThreadRatingTransition(
        client,
        threadId,
        model.RateType.RATETYPEHATE,
        model.RateType.RATETYPELIKE,
        checks,
      );
    } else {
      checks.push({
        operation: 'RateThread HATE -> LIKE direct transition',
        skipped: true,
        reason: 'the preceding LIKE -> HATE sequence did not finish in a neutral state',
      });
    }
  } finally {
    if (current !== original) {
      await recordRate(
        checks,
        `RateThread restore ${rateName(original)}`,
        () => client.rateThread({ id: threadId, type: original }),
        original,
      );
    }
  }
}

async function testDirectThreadRatingTransition(
  client: TreeHoleClient,
  threadId: string,
  from: model.RateType,
  to: model.RateType,
  checks: InteractionSmokeCheck[],
): Promise<model.RateType | undefined> {
  const started = await recordRate(
    checks,
    `RateThread ${rateName(from)} (prepare ${rateName(from)} -> ${rateName(to)})`,
    () => client.rateThread({ id: threadId, type: from }),
    from,
  );
  if (!started) {
    checks.push({
      operation: `RateThread ${rateName(from)} -> ${rateName(to)} direct transition`,
      skipped: true,
      reason: 'could not establish the source rating',
    });
    return undefined;
  }

  const observed = await recordDirectRate(
    checks,
    `RateThread ${rateName(from)} -> ${rateName(to)} direct transition`,
    () => client.rateThread({ id: threadId, type: to }),
    from,
    to,
  );

  // A direct response that is already NORMAL needs no second NORMAL request;
  // the server has already cleared the rating. On an error, state is unknown,
  // so send one cleanup request to avoid leaving the source rating behind.
  if (observed !== model.RateType.RATETYPENORMAL) {
    const cleared = await recordRate(
      checks,
      `RateThread NORMAL (clear ${rateName(from)} -> ${rateName(to)})`,
      () => client.rateThread({ id: threadId, type: model.RateType.RATETYPENORMAL }),
      model.RateType.RATETYPENORMAL,
    );
    return cleared ? model.RateType.RATETYPENORMAL : undefined;
  }
  return model.RateType.RATETYPENORMAL;
}

async function testPostRating(
  client: TreeHoleClient,
  postId: string,
  initial: model.Post,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  const original = rateOf(initial);
  let current: model.RateType | undefined = original;
  try {
    if (original !== model.RateType.RATETYPENORMAL) {
      current = (await recordRate(
        checks,
        'RatePost NORMAL (prepare)',
        () => client.ratePost({ id: postId, type: model.RateType.RATETYPENORMAL }),
        model.RateType.RATETYPENORMAL,
      ))
        ? model.RateType.RATETYPENORMAL
        : undefined;
    }
    current = (await recordRate(
      checks,
      'RatePost LIKE',
      () => client.ratePost({ id: postId, type: model.RateType.RATETYPELIKE }),
      model.RateType.RATETYPELIKE,
    ))
      ? model.RateType.RATETYPELIKE
      : undefined;
    current = (await recordRate(
      checks,
      'RatePost NORMAL (cancel LIKE)',
      () => client.ratePost({ id: postId, type: model.RateType.RATETYPENORMAL }),
      model.RateType.RATETYPENORMAL,
    ))
      ? model.RateType.RATETYPENORMAL
      : undefined;

    if (initial.disableHate?.value) {
      checks.push({
        operation: 'RatePost HATE',
        skipped: true,
        reason: 'the selected category marks hate as disabled',
      });
    } else {
      current = (await recordRate(
        checks,
        'RatePost HATE',
        () => client.ratePost({ id: postId, type: model.RateType.RATETYPEHATE }),
        model.RateType.RATETYPEHATE,
      ))
        ? model.RateType.RATETYPEHATE
        : undefined;
      current = (await recordRate(
        checks,
        'RatePost NORMAL (cancel HATE)',
        () => client.ratePost({ id: postId, type: model.RateType.RATETYPENORMAL }),
        model.RateType.RATETYPENORMAL,
      ))
        ? model.RateType.RATETYPENORMAL
        : undefined;
    }
  } finally {
    if (current !== original) {
      await recordRate(
        checks,
        `RatePost restore ${rateName(original)}`,
        () => client.ratePost({ id: postId, type: original }),
        original,
      );
    }
  }
}

async function testThreadFavorite(
  client: TreeHoleClient,
  threadId: string,
  original: boolean,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  const target = !original;
  let current: boolean | undefined = original;
  try {
    current = (await recordCall(
      checks,
      `FavThread ${target ? 'set true' : 'set false'}`,
      () => client.favThread({ id: threadId, isFav: target }),
      (result) => {
        if (result.response.isFav !== target) {
          throw new Error(`response isFav=${result.response.isFav}, expected ${target}`);
        }
        return { isFav: result.response.isFav };
      },
    ))
      ? target
      : undefined;
  } finally {
    if (current !== original) {
      await recordCall(
        checks,
        `FavThread restore ${original ? 'true' : 'false'}`,
        () => client.favThread({ id: threadId, isFav: original }),
        (result) => {
          if (result.response.isFav !== original) {
            throw new Error(
              `restore response isFav=${result.response.isFav}, expected ${original}`,
            );
          }
          return { isFav: result.response.isFav };
        },
      );
    }
  }
}

async function testActiveIdentity(
  client: TreeHoleClient,
  checks: InteractionSmokeCheck[],
): Promise<void> {
  let identities: IdentityLike[];
  try {
    const result = await client.getProfile();
    identities = result.response.identities
      .map((identity) => {
        const id = idOf(identity.model?.id);
        return id
          ? {
              id,
              isActive: identity.isActive,
              status: identity.status,
            }
          : undefined;
      })
      .filter((identity): identity is IdentityLike => identity !== undefined);
    checks.push({
      operation: 'GetProfile (select identity targets)',
      httpStatus: result.transport.httpStatus,
      grpcStatus: result.transport.grpcStatus,
      ok: true,
      summary: {
        identityCount: identities.length,
        hasActive: identities.some((identity) => identity.isActive),
      },
    });
  } catch (error) {
    checks.push(failure('GetProfile (select identity targets)', error));
    return;
  }

  const active = identities.find((identity) => identity.isActive);
  const alternate = identities.find(
    (identity) =>
      !identity.isActive && identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL,
  );
  if (!active || !alternate) {
    checks.push({
      operation: 'SetActiveIdentity',
      skipped: true,
      reason:
        'at least two identities, including one active and one normal inactive identity, are required',
    });
    return;
  }

  try {
    await recordCall(
      checks,
      'SetActiveIdentity alternate',
      () => client.setActiveIdentity(alternate.id),
      (result) => {
        assertActiveIdentity(result.response, alternate.id);
        return { activeIdentityChanged: true };
      },
    );
  } finally {
    await recordCall(
      checks,
      'SetActiveIdentity restore original',
      () => client.setActiveIdentity(active.id),
      (result) => {
        assertActiveIdentity(result.response, active.id);
        return { activeIdentityRestored: true };
      },
    );
  }
}

async function recordRate<T extends Rateable>(
  checks: InteractionSmokeCheck[],
  operation: string,
  call: () => Promise<RpcResult<T>>,
  expected: model.RateType,
): Promise<boolean> {
  return recordCall(checks, operation, call, (result) => {
    const rateable = result.response as Rateable;
    assertRate(rateable, expected);
    return {
      rate: rateName(expected),
      isLike: rateable.isLike,
      isHate: rateable.isHate,
    };
  });
}

async function recordDirectRate<T extends Rateable>(
  checks: InteractionSmokeCheck[],
  operation: string,
  call: () => Promise<RpcResult<T>>,
  from: model.RateType,
  to: model.RateType,
): Promise<model.RateType | undefined> {
  try {
    const result = await call();
    const observed = rateOf(result.response as Rateable);
    const directSwitch = observed === to ? 'allowed' : 'not-applied';
    checks.push(
      success(operation, result, {
        from: rateName(from),
        requested: rateName(to),
        observed: rateName(observed),
        directSwitch,
      }),
    );
    return observed;
  } catch (error) {
    // HTTP 200 with a gRPC status means the request reached the application.
    // Treat this as a valid negative observation (for example, a policy that
    // requires NORMAL first), while still failing genuine transport errors.
    if (error instanceof GrpcWebError && error.httpStatus === 200) {
      checks.push({
        operation,
        httpStatus: error.httpStatus,
        grpcStatus: error.code ?? -1,
        ok: true,
        summary: {
          from: rateName(from),
          requested: rateName(to),
          directSwitch: 'rejected',
          message: error.grpcMessage ? sanitize(error.grpcMessage) : 'server rejected request',
        },
      });
      return undefined;
    }
    checks.push(failure(operation, error));
    return undefined;
  }
}

async function recordCall<T>(
  checks: InteractionSmokeCheck[],
  operation: string,
  call: () => Promise<RpcResult<T>>,
  summarize: (result: RpcResult<T>) => Record<string, unknown>,
): Promise<boolean> {
  try {
    const result = await call();
    checks.push(success(operation, result, summarize(result)));
    return true;
  } catch (error) {
    checks.push(failure(operation, error));
    return false;
  }
}

function success<T>(
  operation: string,
  result: RpcResult<T>,
  summary: Record<string, unknown>,
): InteractionSmokeSuccess {
  return {
    operation,
    httpStatus: result.transport.httpStatus,
    grpcStatus: result.transport.grpcStatus,
    ok: true,
    summary,
  };
}

function failure(operation: string, error: unknown): InteractionSmokeFailure {
  if (error instanceof GrpcWebError) {
    return {
      operation,
      ...(error.httpStatus === undefined ? {} : { httpStatus: error.httpStatus }),
      ...(error.code === undefined ? {} : { grpcStatus: error.code }),
      ok: false,
      message: error.grpcMessage ? sanitize(error.grpcMessage) : 'gRPC request failed',
    };
  }
  return {
    operation,
    ok: false,
    message: error instanceof Error ? sanitize(error.message) : 'request failed',
  };
}

function assertRate(rateable: Rateable, expected: model.RateType): void {
  const actual = rateOf(rateable);
  if (actual !== expected) {
    throw new Error(`response rate=${rateName(actual)}, expected=${rateName(expected)}`);
  }
}

function rateOf(rateable: Rateable): model.RateType {
  if (rateable.isLike && !rateable.isHate) return model.RateType.RATETYPELIKE;
  if (rateable.isHate && !rateable.isLike) return model.RateType.RATETYPEHATE;
  return model.RateType.RATETYPENORMAL;
}

function rateName(rate: model.RateType): string {
  if (rate === model.RateType.RATETYPELIKE) return 'LIKE';
  if (rate === model.RateType.RATETYPEHATE) return 'HATE';
  return 'NORMAL';
}

function assertActiveIdentity(user: model.User, expectedId: string): void {
  const activeIds = user.identities
    .filter((identity) => identity.isActive)
    .map((identity) => idOf(identity.model?.id))
    .filter((id): id is string => id !== undefined);
  if (activeIds.length !== 1 || activeIds[0] !== expectedId) {
    throw new Error('response did not identify the requested active identity');
  }
}

function newestIdentity(
  identities: readonly model.Identity.$Properties[],
): model.Identity.$Properties | undefined {
  return identities.reduce<model.Identity.$Properties | undefined>((newest, identity) => {
    if (!newest) return identity;
    const newestCreatedAt = identityCreatedAt(newest);
    const candidateCreatedAt = identityCreatedAt(identity);
    if (candidateCreatedAt === undefined) {
      return newestCreatedAt === undefined ? identity : newest;
    }
    if (newestCreatedAt === undefined || candidateCreatedAt >= newestCreatedAt) {
      return identity;
    }
    return newest;
  }, undefined);
}

function identityCreatedAt(identity: model.Identity.$Properties): number | undefined {
  const seconds = identity.model?.createdAt?.seconds;
  if (seconds === undefined || seconds === null) return undefined;
  const secondsNumber = Number(String(seconds));
  if (!Number.isSafeInteger(secondsNumber)) return undefined;
  return secondsNumber + (identity.model?.createdAt?.nanos ?? 0) / 1_000_000_000;
}

function findIdentity(
  user: model.User,
  identityId: string,
): model.Identity.$Properties | undefined {
  return user.identities.find((identity) => idOf(identity.model?.id) === identityId);
}

function identityStatusName(status: model.IdentityStatus): string {
  if (status === model.IdentityStatus.IDENTITYSTATUSDELETED) return 'DELETED';
  if (status === model.IdentityStatus.IDENTITYSTATUSBANNED) return 'BANNED';
  return 'NORMAL';
}

function idOf(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  const result = String(value);
  return result === '0' ? undefined : result;
}

function sanitize(message: string): string {
  return message
    .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
    .replace(/(?:token|authorization)[=:]\s*\S+/gi, '$1=[redacted]');
}
