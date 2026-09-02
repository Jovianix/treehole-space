import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  flattenNotificationPages,
  flattenPostPages,
  flattenThreadPages,
  useIdentityQuota,
  useNotifications,
  usePersonalThreadFeed,
  useProfile,
  usePunishments,
  useUnreadNotificationCount,
  useUserPosts,
  useUserStats,
  type PersonalThreadFeedMode,
} from './forum-data';
import { describeRequestError } from './errors';
import { useCreateIdentity, useDisableIdentity, useSetActiveIdentity } from './forum-mutations';
import type {
  IdentityView,
  NotificationView,
  PostView,
  ThreadView,
  TreeHoleClient,
} from '@treehole/api';
import { model } from '@treehole/proto';

export function ProfilePage({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const punishments = usePunishments(client);
  const detailedStats = useUserStats(client);

  return (
    <section>
      <h2>我的</h2>
      <nav aria-label="个人中心导航">
        <Link to="/me/threads">我的发帖</Link> <Link to="/me/posts">我的回复</Link>{' '}
        <Link to="/me/favorites">我的收藏</Link> <Link to="/me/identities">身份</Link>
      </nav>

      <h3>账户</h3>
      {profile.isPending ? <p>加载资料中…</p> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data ? (
        <dl>
          <dt>账号</dt>
          <dd>{profile.data.account}</dd>
          <dt>注册时间</dt>
          <dd>{profile.data.createdAt || '未知'}</dd>
          <dt>身份数量</dt>
          <dd>{profile.data.identityCount}</dd>
          <dt>小鱼干</dt>
          <dd>{profile.data.fishCount}</dd>
          <dt>账号状态</dt>
          <dd>{userStatusLabel(profile.data.status)}</dd>
          <dt>角色</dt>
          <dd>{userRoleLabel(profile.data.role)}</dd>
        </dl>
      ) : null}

      <h3>统计</h3>
      {profile.data?.profileStats ? (
        <dl>
          <dt>发帖</dt>
          <dd>{profile.data.profileStats.threadCount}</dd>
          <dt>获赞</dt>
          <dd>{profile.data.profileStats.likedCount}</dd>
          <dt>获感谢</dt>
          <dd>{profile.data.profileStats.appreciationCount}</dd>
        </dl>
      ) : profile.data ? (
        <p>当前资料没有提供基础统计。</p>
      ) : null}
      <h3>详细统计接口</h3>
      {detailedStats.isPending ? <p>测试详细统计接口中…</p> : null}
      {detailedStats.isError ? (
        <>
          <RequestError error={detailedStats.error} />
          <p>如果返回 gRPC 12，表示当前服务器没有实现这个可选接口。</p>
        </>
      ) : null}
      {detailedStats.data ? (
        <dl>
          <dt>主题数</dt>
          <dd>{detailedStats.data.threadCount}</dd>
          <dt>回复数</dt>
          <dd>{detailedStats.data.postCount}</dd>
          <dt>收到的赞</dt>
          <dd>{detailedStats.data.gotLikeCount}</dd>
          <dt>收到的踩</dt>
          <dd>{detailedStats.data.gotHateCount}</dd>
          <dt>发出的赞</dt>
          <dd>{detailedStats.data.sentLikeCount}</dd>
          <dt>发出的踩</dt>
          <dd>{detailedStats.data.sentHateCount}</dd>
        </dl>
      ) : null}

      <h3>处罚记录</h3>
      {punishments.isPending ? <p>加载处罚记录中…</p> : null}
      {punishments.isError ? <RequestError error={punishments.error} /> : null}
      {punishments.data?.length === 0 ? <p>没有处罚记录。</p> : null}
      {punishments.data ? (
        <ul>
          {punishments.data.map((punishment, index) => (
            <li key={punishment.id || `punishment-${index}`}>
              <p>{punishment.reason || `处罚类型 ${punishment.type}`}</p>
              <p>
                天数 {punishment.days} · {punishment.banUser ? '账号处罚' : '身份或内容处罚'}
              </p>
              {punishment.endAt ? <p>结束时间：{punishment.endAt}</p> : null}
              {punishment.fromThreadId !== '0' ? (
                <p>
                  <Link to={`/thread/${punishment.fromThreadId}`}>查看相关主题</Link>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function PersonalThreadsPage({
  client,
  mode,
}: {
  readonly client: TreeHoleClient;
  readonly mode: PersonalThreadFeedMode;
}) {
  const query = usePersonalThreadFeed(client, mode);
  const threads = flattenThreadPages(query.data);
  const title = mode === 'threads' ? '我的发帖' : '我的收藏';

  return (
    <section>
      <h2>{title}</h2>
      <p>
        <Link to="/me">返回我的</Link>
      </p>
      {query.isPending ? <p>加载主题中…</p> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && threads.length === 0 ? <p>暂无主题。</p> : null}
      <ThreadItems threads={threads} emptyKeyPrefix={mode} />
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={threads.length > 0}
        label="加载更多主题"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

export function PersonalPostsPage({ client }: { readonly client: TreeHoleClient }) {
  const query = useUserPosts(client);
  const posts = flattenPostPages(query.data);

  return (
    <section>
      <h2>我的回复</h2>
      <p>
        <Link to="/me">返回我的</Link>
      </p>
      {query.isPending ? <p>加载回复中…</p> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && posts.length === 0 ? <p>暂无回复。</p> : null}
      <PostItems posts={posts} />
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={posts.length > 0}
        label="加载更多回复"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

export function IdentitiesPage({ client }: { readonly client: TreeHoleClient }) {
  const profile = useProfile(client);
  const quota = useIdentityQuota(client);
  const createIdentity = useCreateIdentity(client);
  const canCreate =
    quota.data !== undefined && quota.data.remain !== '0' && quota.data.monthlyRemain !== '0';

  return (
    <section>
      <h2>身份</h2>
      <p>
        <Link to="/me">返回我的</Link>
      </p>
      <h3>额度</h3>
      {quota.isPending ? <p>加载额度中…</p> : null}
      {quota.isError ? <RequestError error={quota.error} /> : null}
      {quota.data ? (
        <dl>
          <dt>当前可创建</dt>
          <dd>{quota.data.remain}</dd>
          <dt>本月剩余额度</dt>
          <dd>{quota.data.monthlyRemain}</dd>
        </dl>
      ) : null}
      <button
        type="button"
        disabled={!canCreate || createIdentity.isPending}
        onClick={() => {
          if (quota.data) createIdentity.mutate(quota.data);
        }}
      >
        {createIdentity.isPending ? '创建中…' : '创建身份'}
      </button>
      {createIdentity.isError ? <RequestError error={createIdentity.error} /> : null}

      <h3>身份列表</h3>
      {profile.isPending ? <p>加载身份中…</p> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {profile.data?.identities.length === 0 ? <p>暂无身份。</p> : null}
      {profile.data ? <IdentityItems client={client} identities={profile.data.identities} /> : null}
    </section>
  );
}

export function NotificationsPage({ client }: { readonly client: TreeHoleClient }) {
  const [onlyUnread, setOnlyUnread] = useState(false);
  const unreadCount = useUnreadNotificationCount(client);
  const query = useNotifications(client, onlyUnread);
  const notifications = flattenNotificationPages(query.data);

  return (
    <section>
      <h2>通知</h2>
      <p>此页面只读取通知，不会自动标记单条或全部通知为已读。</p>
      {unreadCount.isPending ? <p>读取未读数量中…</p> : null}
      {unreadCount.isError ? <RequestError error={unreadCount.error} /> : null}
      {unreadCount.data ? <p>未读通知：{unreadCount.data}</p> : null}
      <p>
        <label>
          <input
            type="checkbox"
            checked={onlyUnread}
            onChange={(event) => setOnlyUnread(event.target.checked)}
          />{' '}
          仅显示未读
        </label>
      </p>
      {query.isPending ? <p>加载通知中…</p> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {!query.isPending && !query.isError && notifications.length === 0 ? <p>暂无通知。</p> : null}
      <NotificationItems notifications={notifications} />
      <LoadMoreButton
        hasNextPage={query.hasNextPage}
        isFetchingNextPage={query.isFetchingNextPage}
        hasItems={notifications.length > 0}
        label="加载更多通知"
        onLoadMore={() => void query.fetchNextPage()}
      />
    </section>
  );
}

function ThreadItems({
  threads,
  emptyKeyPrefix,
}: {
  readonly threads: readonly ThreadView[];
  readonly emptyKeyPrefix: string;
}) {
  return (
    <ul>
      {threads.map((thread, index) => (
        <li key={thread.id || `${emptyKeyPrefix}-${index}`}>
          <article>
            <h3>
              <Link to={`/thread/${thread.id}`}>{thread.title || `主题 ${thread.id}`}</Link>
            </h3>
            {thread.categoryName ? <p>版块：{thread.categoryName}</p> : null}
            {thread.preview || thread.content ? <p>{thread.preview || thread.content}</p> : null}
            <p>
              浏览 {thread.viewCount} · 回复 {thread.replyCount} · 点赞 {thread.likeCount}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

function PostItems({ posts }: { readonly posts: readonly PostView[] }) {
  return (
    <ul>
      {posts.map((post, index) => (
        <li key={post.id || `user-post-${index}`}>
          <article>
            <h3>
              <Link to={`/thread/${post.threadId}`}>
                {post.threadTitle || `主题 ${post.threadId}`}
              </Link>
            </h3>
            <p>第 {post.floor || '未知'} 楼</p>
            <p>{post.preview || post.content}</p>
            <p>点赞 {post.likeCount}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}

function IdentityItems({
  client,
  identities,
}: {
  readonly client: TreeHoleClient;
  readonly identities: readonly IdentityView[];
}) {
  return (
    <ul>
      {identities.map((identity, index) => (
        <IdentityItem
          client={client}
          identity={identity}
          key={identity.id || `identity-${index}`}
        />
      ))}
    </ul>
  );
}

function IdentityItem({
  client,
  identity,
}: {
  readonly client: TreeHoleClient;
  readonly identity: IdentityView;
}) {
  const setActive = useSetActiveIdentity(client);
  const disable = useDisableIdentity(client);
  const canDisable =
    !identity.isActive &&
    !identity.isSpecial &&
    identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL;
  const canSwitch =
    !identity.isActive &&
    identity.status === model.IdentityStatus.IDENTITYSTATUSNORMAL &&
    Boolean(identity.id);

  return (
    <li>
      <p>
        {identity.code || `身份 ${identity.id}`}
        {identity.isActive ? '（当前身份）' : ''}
      </p>
      <p>
        {identityStatusLabel(identity.status)} · {identityTypeLabel(identity.type)}
        {identity.isSpecial ? ' · 特殊身份' : ''}
      </p>
      {identity.createdAt ? <p>创建时间：{identity.createdAt}</p> : null}
      {identity.remark ? <p>备注：{identity.remark}</p> : null}
      {canSwitch ? (
        <button
          type="button"
          disabled={setActive.isPending || disable.isPending}
          onClick={() => setActive.mutate(identity)}
        >
          {setActive.isPending ? '切换中…' : '切换为当前身份'}
        </button>
      ) : null}{' '}
      {canDisable ? (
        <button
          type="button"
          disabled={setActive.isPending || disable.isPending}
          onClick={() => {
            if (window.confirm('禁用后无法恢复，确认禁用这个身份吗？')) {
              disable.mutate(identity);
            }
          }}
        >
          {disable.isPending ? '禁用中…' : '禁用身份'}
        </button>
      ) : null}
      {setActive.isError ? <RequestError error={setActive.error} /> : null}
      {disable.isError ? <RequestError error={disable.error} /> : null}
    </li>
  );
}

function NotificationItems({
  notifications,
}: {
  readonly notifications: readonly NotificationView[];
}) {
  return (
    <ul>
      {notifications.map((notification, index) => (
        <li key={notification.id || `notification-${index}`}>
          <article>
            <h3>
              {notificationTypeLabel(notification.type)}
              {notification.hasRead ? '（已读）' : '（未读）'}
            </h3>
            <p>{notification.message || '没有通知正文。'}</p>
            {notification.count !== '0' ? <p>数量：{notification.count}</p> : null}
            <p>更新时间：{notification.updatedAt || notification.lastUpdateAt}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}

function LoadMoreButton({
  hasNextPage,
  isFetchingNextPage,
  hasItems,
  label,
  onLoadMore,
}: {
  readonly hasNextPage: boolean;
  readonly isFetchingNextPage: boolean;
  readonly hasItems: boolean;
  readonly label: string;
  readonly onLoadMore: () => void;
}) {
  if (hasNextPage) {
    return (
      <button type="button" onClick={onLoadMore} disabled={isFetchingNextPage}>
        {isFetchingNextPage ? '加载中…' : label}
      </button>
    );
  }
  return hasItems ? <p>没有更多内容。</p> : null;
}

function RequestError({ error }: { readonly error: Error }) {
  return <p role="alert">{describeRequestError(error)}</p>;
}

function identityStatusLabel(status: model.IdentityStatus): string {
  if (status === model.IdentityStatus.IDENTITYSTATUSDELETED) return '已删除';
  if (status === model.IdentityStatus.IDENTITYSTATUSBANNED) return '已封禁';
  return '正常';
}

function identityTypeLabel(type: model.IdentityType): string {
  return type === model.IdentityType.IDENTITYTYPEADMIN ? '管理员身份' : '普通身份';
}

function notificationTypeLabel(type: model.NotificationType): string {
  if (type === model.NotificationType.POSTREPLIED) return '回复被回应';
  if (type === model.NotificationType.SYSTEM) return '系统通知';
  return '主题有新回复';
}

function userStatusLabel(status: model.UserStatus): string {
  if (status === model.UserStatus.USERSTATUSREADONLY) return '只读';
  if (status === model.UserStatus.USERSTATUSBANNED) return '已封禁';
  return '正常';
}

function userRoleLabel(role: model.UserRole): string {
  if (role === model.UserRole.USERROLESUPERADMIN) return '超级管理员';
  if (role === model.UserRole.USERROLEADMIN) return '管理员';
  return '普通用户';
}
