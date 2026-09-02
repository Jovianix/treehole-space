export const forumKeys = {
  siteConfig: ['site-config'] as const,
  profile: ['profile'] as const,
  categories: ['categories'] as const,
  browsableTags: ['browsable-tags'] as const,
  allTags: ['all-tags'] as const,
  threadFeeds: ['threads'] as const,
  threadFeed: (mode: 'latest' | 'hottest', categoryId?: string, tagId?: string) =>
    ['threads', mode, categoryId ?? null, tagId ?? null] as const,
  personalThreadFeeds: ['personal-threads'] as const,
  personalThreadFeed: (mode: 'threads' | 'favorites') => ['personal-threads', mode] as const,
  userPosts: ['user-posts'] as const,
  unreadNotificationCount: ['unread-notification-count'] as const,
  notifications: ['notifications'] as const,
  notificationFeed: (onlyUnread: boolean) => ['notifications', onlyUnread] as const,
  identityQuota: ['identity-quota'] as const,
  punishments: ['punishments'] as const,
  userStats: ['user-stats'] as const,
  thread: (threadId: string) => ['thread', threadId] as const,
  threadPosts: ['thread-posts'] as const,
  threadPostFeed: (threadId: string, onlyAuthor: boolean) =>
    ['thread-posts', threadId, onlyAuthor] as const,
  searchThreads: (keyword: string) => ['search-threads', keyword] as const,
} as const;
