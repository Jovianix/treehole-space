import { useSyncExternalStore } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { isThreadNotFound } from '../../errors';
import { Button } from './button';

export function RefreshNotice() {
  const client = useQueryClient();
  const cache = client.getQueryCache();
  const getFailed = () =>
    cache
      .getAll()
      .filter(
        (query) =>
          query.state.data !== undefined &&
          query.state.status === 'error' &&
          !isThreadNotFound(query.state.error),
      );
  useSyncExternalStore(
    (notify) => cache.subscribe(notify),
    () =>
      getFailed()
        .map((query) => `${query.queryHash}:${query.state.fetchStatus}`)
        .join('\n'),
  );
  const failed = getFailed();
  const fetching = failed.some((query) => query.state.fetchStatus === 'fetching');
  if (failed.length === 0) return null;
  return (
    <div
      role="alert"
      className="mb-4 space-y-2 rounded-lg border border-line bg-surface-muted p-3 text-sm"
    >
      <p>部分数据刷新失败，当前保留已取得的结果。已确认成功的操作无需重复提交。</p>
      <Button
        type="button"
        size="sm"
        disabled={fetching}
        onClick={() => {
          for (const query of getFailed())
            void client.refetchQueries({ queryKey: query.queryKey, exact: true });
        }}
      >
        {fetching ? '重新读取中…' : '重新读取失败的数据'}
      </Button>
    </div>
  );
}
