import { model } from '@treehole/proto';
import Long from 'long';

import type { UnaryCallOptions, UnaryResult, UnaryTransport } from '@treehole/transport';

const TREEHOLE_SERVICE = '/model.TreeHole';

export interface RpcResult<T> {
  readonly response: T;
  readonly transport: UnaryResult;
}

export interface TreeHoleClientOptions {
  /** The raw treehole_session token. The transport sends it unchanged. */
  readonly token?: string;
}

export type ClientCallOptions = Pick<
  UnaryCallOptions,
  'token' | 'timeoutMs' | 'signal' | 'metadata'
>;

/** A lossless input representation for protobuf int64/uint64 fields. */
export type Int64Input = number | string | bigint | Long;

export interface ThreadsQueryInput {
  readonly last?: Int64Input;
  readonly size?: number;
  readonly sort?: model.Sort;
  readonly categoryId?: Int64Input;
  readonly tagIds?: readonly Int64Input[];
}

export interface PostsQueryInput {
  readonly threadId?: Int64Input;
  readonly last?: Int64Input;
  readonly top?: Int64Input;
  readonly size?: number;
  readonly sort?: model.Sort;
  readonly onlyAuthor?: boolean;
  readonly shouldStatistic?: boolean;
}

export interface PostsQueryExInput {
  readonly threadId: Int64Input;
  readonly last?: Int64Input;
  readonly top?: Int64Input;
  readonly size?: number;
  readonly sort?: model.Sort;
  readonly onlyAuthor?: boolean;
  readonly direction?: model.LoadDirection;
}

export interface SearchQueryInput {
  readonly keyword: string;
  readonly pageSize?: number;
  readonly offset?: number;
}

export interface NotificationQueryInput {
  readonly last?: Int64Input;
  readonly pageSize?: Int64Input;
  readonly onlyUnread?: boolean;
  readonly type?: model.NotificationType;
}

export interface RateRequestInput {
  readonly id: Int64Input;
  readonly type: model.RateType;
}

export interface AppreciateRequestInput {
  readonly id: Int64Input;
  readonly amount: number;
}

export interface FavRequestInput {
  readonly id: Int64Input;
  readonly isFav: boolean;
}

export interface EmailLoginOptions {
  loginSource?: model.LoginSource;
  webSource?: model.WebSource;
}

export interface PutThreadInput {
  readonly title?: string;
  readonly categoryId: Int64Input;
  readonly tagIds?: readonly Int64Input[];
  readonly identityCode: string;
  readonly content: string;
}

export interface PutPostInput {
  readonly threadId: Int64Input;
  readonly identityCode: string;
  readonly content: string;
  readonly replyToPostId?: Int64Input;
}

export interface GetPostInput {
  readonly threadId: Int64Input;
  readonly floor: Int64Input;
}

export interface PutReportInput {
  readonly target: model.ReportTarget;
  readonly targetId: Int64Input;
  readonly type?: model.ReportType;
}

export interface PutSubscribeInput {
  readonly threadId: Int64Input;
  readonly subscribeMention: boolean;
  readonly subscribePost: boolean;
}

export class TreeHoleClient {
  constructor(
    private readonly transport: UnaryTransport,
    private readonly clientOptions: TreeHoleClientOptions = {},
  ) {}

  async ping(options?: ClientCallOptions): Promise<RpcResult<model.EmptyRequest>> {
    const requestBytes = model.EmptyRequest.encode({}).finish();
    const transport = await this.call(`${TREEHOLE_SERVICE}/Ping`, requestBytes, options);
    const response = model.EmptyRequest.decode(transport.data);
    return { response, transport };
  }

  async getSiteConfig(options?: ClientCallOptions): Promise<RpcResult<model.SiteConfig>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetSiteConfig`,
      emptyRequestBytes(),
      model.SiteConfig.decode,
      options,
    );
  }

  async getProfile(options?: ClientCallOptions): Promise<RpcResult<model.User>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetProfile`,
      emptyRequestBytes(),
      model.User.decode,
      options,
    );
  }

  async getAllCategories(
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.CategoriesResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetAllCategories`,
      emptyRequestBytes(),
      model.CategoriesResponse.decode,
      options,
    );
  }

  async getAllTags(
    request: { readonly all?: boolean } = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.TagsResponse>> {
    const requestBytes = model.TagsRequest.encode({ all: request.all ?? true }).finish();
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetAllTags`,
      requestBytes,
      model.TagsResponse.decode,
      options,
    );
  }

  async getBrowsableTags(options?: ClientCallOptions): Promise<RpcResult<model.TagsResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetBrowsableTags`,
      emptyRequestBytes(),
      model.TagsResponse.decode,
      options,
    );
  }

  async getLatestThreads(
    query: ThreadsQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    return this.getThreads('GetLatestThreads', query, options, model.Sort.SORTDESC);
  }

  async getHottestThreads(
    query: ThreadsQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    return this.getThreads('GetHottestThreads', query, options, model.Sort.SORTPOPULAR);
  }

  async getUserThreads(
    query: ThreadsQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    return this.getThreads('GetUserThreads', query, options, model.Sort.SORTDESC);
  }

  async getUserFavThreads(
    query: ThreadsQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    return this.getThreads('GetUserFavThreads', query, options, model.Sort.SORTDESC);
  }

  async getUserPosts(
    query: PostsQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.PostsResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetUserPosts`,
      encodePostsQuery(query),
      model.PostsResponse.decode,
      options,
    );
  }

  async searchThreads(
    queryOrKeyword: SearchQueryInput | string,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    const query = typeof queryOrKeyword === 'string' ? { keyword: queryOrKeyword } : queryOrKeyword;
    const keyword = query.keyword.trim();
    if (!keyword) {
      throw new Error('search keyword must not be empty');
    }

    const requestBytes = model.SearchRequest.encode({
      keyword,
      ...(query.pageSize === undefined ? {} : { pageSize: query.pageSize }),
      ...(query.offset === undefined ? {} : { offset: query.offset }),
    }).finish();
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/SearchThreads`,
      requestBytes,
      model.ThreadsResponse.decode,
      options,
    );
  }

  async putThread(
    input: PutThreadInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Thread>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutThread`,
      model.Thread.encode({
        ...(input.title === undefined ? {} : { title: input.title }),
        categoryId: toUnsignedLong(input.categoryId),
        tags: (input.tagIds ?? []).map((id) => ({ model: { id: toUnsignedLong(id) } })),
        identityCode: input.identityCode,
        content: input.content,
      }).finish(),
      model.Thread.decode,
      options,
    );
  }

  async putPost(input: PutPostInput, options?: ClientCallOptions): Promise<RpcResult<model.Post>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutPost`,
      model.Post.encode({
        threadId: toUnsignedLong(input.threadId),
        identityCode: input.identityCode,
        content: input.content,
        ...(input.replyToPostId === undefined
          ? {}
          : { replyToPostId: { value: toUnsignedLong(input.replyToPostId) } }),
      }).finish(),
      model.Post.decode,
      options,
    );
  }

  async deleteThread(
    thread: model.Thread.$Properties,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.EmptyRequest>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/DeleteThread`,
      model.Thread.encode(thread).finish(),
      model.EmptyRequest.decode,
      options,
    );
  }

  async deletePost(
    post: model.Post.$Properties,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.EmptyRequest>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/DeletePost`,
      model.Post.encode(post).finish(),
      model.EmptyRequest.decode,
      options,
    );
  }

  async putReport(
    input: PutReportInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Report>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutReport`,
      model.Report.encode({
        ...(input.target === model.ReportTarget.REPORTTARGETTHREAD ? {} : { target: input.target }),
        targetId: toUnsignedLong(input.targetId),
        ...(input.type === undefined ? {} : { type: input.type }),
      }).finish(),
      model.Report.decode,
      options,
    );
  }

  async getPost(input: GetPostInput, options?: ClientCallOptions): Promise<RpcResult<model.Post>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetPost`,
      model.Post.encode({
        threadId: toUnsignedLong(input.threadId),
        floor: toUnsignedLong(input.floor),
      }).finish(),
      model.Post.decode,
      options,
    );
  }

  async getThreadUserIdentities(
    threadId: Int64Input,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.IdentitiesResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetThreadUserIdentities`,
      model.Thread.encode({ model: { id: toUnsignedLong(threadId) } }).finish(),
      model.IdentitiesResponse.decode,
      options,
    );
  }

  async getThread(
    threadId: Int64Input,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Thread>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetThread`,
      encodePostsQuery({ threadId }),
      model.Thread.decode,
      options,
    );
  }

  async getThreadPosts(
    query: PostsQueryInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.PostsResponse>> {
    if (query.threadId === undefined) {
      throw new Error('threadId is required for getThreadPosts');
    }
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetThreadPosts`,
      encodePostsQuery(query),
      model.PostsResponse.decode,
      options,
    );
  }

  async getThreadPostsEx(
    query: PostsQueryExInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.PostsResponse>> {
    const requestBytes = model.PostsQueryRequestEx.encode({
      threadId: toUnsignedLong(query.threadId),
      ...(query.last === undefined ? {} : { last: toUnsignedLong(query.last) }),
      ...(query.top === undefined ? {} : { top: toUnsignedLong(query.top) }),
      ...(query.size === undefined ? {} : { size: query.size }),
      ...(query.sort === undefined ? { sort: model.Sort.SORTASC } : { sort: query.sort }),
      ...(query.onlyAuthor === undefined ? {} : { onlyAuthor: query.onlyAuthor }),
      ...(query.direction === undefined
        ? { direction: model.LoadDirection.LOADDIRECTIONDOWN }
        : { direction: query.direction }),
    }).finish();
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetThreadPostsEx`,
      requestBytes,
      model.PostsResponse.decode,
      options,
    );
  }

  async rateThread(
    request: RateRequestInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Thread>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/RateThread`,
      model.RateRequest.encode({
        id: toUnsignedLong(request.id),
        type: request.type,
      }).finish(),
      model.Thread.decode,
      options,
    );
  }

  async favThread(
    request: FavRequestInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Thread>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/FavThread`,
      model.FavRequest.encode({
        id: toUnsignedLong(request.id),
        isFav: request.isFav,
      }).finish(),
      model.Thread.decode,
      options,
    );
  }

  async ratePost(
    request: RateRequestInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Post>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/RatePost`,
      model.RateRequest.encode({
        id: toUnsignedLong(request.id),
        type: request.type,
      }).finish(),
      model.Post.decode,
      options,
    );
  }

  async appreciateThread(
    request: AppreciateRequestInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Thread>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/AppreciateThread`,
      model.AppreciateRequest.encode({
        id: toUnsignedLong(request.id),
        amount: request.amount,
      }).finish(),
      model.Thread.decode,
      options,
    );
  }

  async appreciatePost(
    request: AppreciateRequestInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Post>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/AppreciatePost`,
      model.AppreciateRequest.encode({
        id: toUnsignedLong(request.id),
        amount: request.amount,
      }).finish(),
      model.Post.decode,
      options,
    );
  }

  async setActiveIdentity(
    identityId: Int64Input,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.User>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/SetActiveIdentity`,
      model.IDRequest.encode({ id: toUnsignedLong(identityId) }).finish(),
      model.User.decode,
      options,
    );
  }

  async getAllNotifications(
    query: NotificationQueryInput = {},
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.NotificationResponse>> {
    const requestBytes = model.NotificationQueryRequest.encode({
      ...(query.last === undefined ? {} : { last: toSignedLong(query.last) }),
      ...(query.pageSize === undefined ? {} : { pageSize: toUnsignedLong(query.pageSize) }),
      ...(query.onlyUnread === undefined ? {} : { onlyUnread: query.onlyUnread }),
      ...(query.type === undefined ? {} : { type: query.type }),
    }).finish();
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetAllNotifications`,
      requestBytes,
      model.NotificationResponse.decode,
      options,
    );
  }

  async updateSetting(
    setting: model.Setting.$Properties,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Setting>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/UpdateSetting`,
      model.Setting.encode({
        filteredWords: setting.filteredWords,
        filteredTagIds: setting.filteredTagIds,
        inactiveRead: setting.inactiveRead,
        hideBadPosts: setting.hideBadPosts,
        hideBadThreads: setting.hideBadThreads,
        enablePushNotifications: setting.enablePushNotifications,
        enableUtilities: setting.enableUtilities,
        filteredCategoryIds: setting.filteredCategoryIds,
      }).finish(),
      model.Setting.decode,
      options,
    );
  }

  async checkIn(options?: ClientCallOptions): Promise<RpcResult<model.FishResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/CheckIn`,
      emptyRequestBytes(),
      model.FishResponse.decode,
      options,
    );
  }

  async putNotificationRead(
    notification: model.Notification.$Properties,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.EmptyRequest>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutNotificationRead`,
      model.Notification.encode({ ...notification, hasRead: true }).finish(),
      model.EmptyRequest.decode,
      options,
    );
  }

  async putAllNotificationRead(
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.EmptyRequest>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutAllNotificationRead`,
      emptyRequestBytes(),
      model.EmptyRequest.decode,
      options,
    );
  }

  async getSubscribe(
    threadId: Int64Input,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Subscribe>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetSubscribe`,
      model.Subscribe.encode({ threadId: toUnsignedLong(threadId) }).finish(),
      model.Subscribe.decode,
      options,
    );
  }

  async putSubscribe(
    input: PutSubscribeInput,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.Subscribe>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/PutSubscribe`,
      model.Subscribe.encode({
        threadId: toUnsignedLong(input.threadId),
        subscribeMention: input.subscribeMention ? { value: true } : {},
        subscribePost: input.subscribePost ? { value: true } : {},
      }).finish(),
      model.Subscribe.decode,
      options,
    );
  }

  async getUnreadNotificationCount(
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.CountReply>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetUnreadNotificationCount`,
      emptyRequestBytes(),
      model.CountReply.decode,
      options,
    );
  }

  async getCreateIdentityQuota(
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.QuotaResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetCreateIdentityQuota`,
      emptyRequestBytes(),
      model.QuotaResponse.decode,
      options,
    );
  }

  async createIdentity(options?: ClientCallOptions): Promise<RpcResult<model.User>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/CreateIdentity`,
      emptyRequestBytes(),
      model.User.decode,
      options,
    );
  }

  async disableIdentity(
    identityId: Int64Input,
    options?: ClientCallOptions,
  ): Promise<RpcResult<model.User>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/DisableIdentity`,
      model.Identity.encode({ model: { id: toUnsignedLong(identityId) } }).finish(),
      model.User.decode,
      options,
    );
  }

  async getPunishments(options?: ClientCallOptions): Promise<RpcResult<model.PunishmentsResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetPunishments`,
      emptyRequestBytes(),
      model.PunishmentsResponse.decode,
      options,
    );
  }

  async getUserStats(options?: ClientCallOptions): Promise<RpcResult<model.UserStatsResponse>> {
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/GetUserStats`,
      emptyRequestBytes(),
      model.UserStatsResponse.decode,
      options,
    );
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
    const transport = await this.call(`${TREEHOLE_SERVICE}/GetOAuthConfig`, requestBytes);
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
    const transport = await this.call(`${TREEHOLE_SERVICE}/OAuthLogin`, requestBytes);
    const response = model.OAuthLoginResponse.decode(transport.data);

    if (!response.token) {
      throw new Error('OAuthLogin succeeded without returning a token');
    }

    return { response, transport };
  }

  private async getThreads(
    method: 'GetLatestThreads' | 'GetHottestThreads' | 'GetUserThreads' | 'GetUserFavThreads',
    query: ThreadsQueryInput,
    options: ClientCallOptions | undefined,
    defaultSort: model.Sort,
  ): Promise<RpcResult<model.ThreadsResponse>> {
    const requestBytes = model.ThreadsQueryRequest.encode({
      ...(query.last === undefined ? {} : { last: toSignedLong(query.last) }),
      ...(query.size === undefined ? {} : { size: query.size }),
      sort: query.sort ?? defaultSort,
      ...(query.categoryId === undefined ? {} : { categoryId: toUnsignedLong(query.categoryId) }),
      ...(query.tagIds === undefined
        ? {}
        : { tagIds: query.tagIds.map((tagId) => toUnsignedLong(tagId)) }),
    }).finish();
    return this.callDecoded(
      `${TREEHOLE_SERVICE}/${method}`,
      requestBytes,
      model.ThreadsResponse.decode,
      options,
    );
  }

  private async callDecoded<T>(
    method: string,
    requestBytes: Uint8Array,
    decode: (bytes: Uint8Array) => T,
    options?: ClientCallOptions,
  ): Promise<RpcResult<T>> {
    const transport = await this.call(method, requestBytes, options);
    return { response: decode(transport.data), transport };
  }

  private call(
    method: string,
    requestBytes: Uint8Array,
    options?: ClientCallOptions,
  ): Promise<UnaryResult> {
    const callOptions: UnaryCallOptions = {
      ...options,
      ...(options?.token === undefined && this.clientOptions.token !== undefined
        ? { token: this.clientOptions.token }
        : {}),
    };
    return this.transport.unary(method, requestBytes, callOptions);
  }
}

function emptyRequestBytes(): Uint8Array {
  return model.EmptyRequest.encode({}).finish();
}

function encodePostsQuery(query: PostsQueryInput): Uint8Array {
  return model.PostsQueryRequest.encode({
    ...(query.threadId === undefined ? {} : { threadId: toUnsignedLong(query.threadId) }),
    ...(query.last === undefined ? {} : { last: toUnsignedLong(query.last) }),
    ...(query.top === undefined ? {} : { top: toUnsignedLong(query.top) }),
    ...(query.size === undefined ? {} : { size: query.size }),
    ...(query.sort === undefined ? {} : { sort: query.sort }),
    ...(query.onlyAuthor === undefined ? {} : { onlyAuthor: query.onlyAuthor }),
    ...(query.shouldStatistic === undefined ? {} : { shouldStatistic: query.shouldStatistic }),
  }).finish();
}

function toUnsignedLong(value: Int64Input): number | Long {
  return toLong(value, true);
}

function toSignedLong(value: Int64Input): number | Long {
  return toLong(value, false);
}

function toLong(value: Int64Input, unsigned: boolean): number | Long {
  if (Long.isLong(value)) {
    if (unsigned) {
      return value.unsigned ? value : value.toUnsigned();
    }
    return value.unsigned ? value.toSigned() : value;
  }

  if (typeof value === 'bigint') {
    if (unsigned && value < 0n) {
      throw new Error(`invalid ${unsigned ? 'uint64' : 'int64'} value`);
    }
    return Long.fromString(value.toString(), unsigned);
  }

  if (typeof value === 'string') {
    const normalized = value.trim();
    if (!/^-?\d+$/.test(normalized) || (unsigned && normalized.startsWith('-'))) {
      throw new Error(`invalid ${unsigned ? 'uint64' : 'int64'} value`);
    }
    return Long.fromString(normalized, unsigned);
  }

  if (!Number.isSafeInteger(value) || (unsigned && value < 0)) {
    throw new Error(`invalid ${unsigned ? 'uint64' : 'int64'} value`);
  }
  return value;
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
