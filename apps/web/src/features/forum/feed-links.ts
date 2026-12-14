import type { TreeHoleClient } from '@treehole/api';

import { useBrowsableTags } from '../../forum-data';

export function useFeedLinks(client: TreeHoleClient) {
  const tags = useBrowsableTags(client);
  const featured = tags.data?.find((tag) => tag.name === '干货');
  const links = [
    { to: '/', label: '时间线' },
    { to: '/trend', label: '热门' },
  ];
  if (featured) links.push({ to: `/tag/${featured.id}`, label: featured.name });
  return links;
}
