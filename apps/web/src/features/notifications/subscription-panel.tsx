import { useState } from 'react';
import type { SubscribeView, TreeHoleClient } from '@treehole/api';

import { Button } from '../../shared/ui/button';
import { LoadingState, RequestError } from '../../shared/ui/async-state';
import { useSaveSubscribe, useSubscribe } from './notification-data';

export function SubscriptionPanel({
  client,
  threadId,
  disabled,
  onClose,
}: {
  readonly client: TreeHoleClient;
  readonly threadId: string;
  readonly disabled: boolean;
  readonly onClose: () => void;
}) {
  const query = useSubscribe(client, threadId);
  const save = useSaveSubscribe(client, threadId);
  const busy = disabled || query.isFetching || save.isPending;
  return (
    <section
      className="space-y-4 rounded-xl border border-line bg-surface p-4"
      aria-label="主题订阅设置"
    >
      <h3 className="text-lg font-semibold text-ink">主题订阅设置</h3>
      {query.isFetching ? <LoadingState label="读取订阅设置中…" /> : null}
      {query.isError ? <RequestError error={query.error} /> : null}
      {save.isError ? <RequestError error={save.error} /> : null}
      {save.isSuccess ? (
        <p role="status" className="text-sm text-ink-muted">
          {query.isError
            ? '保存成功，但重新读取失败。可再次读取确认当前设置。'
            : '保存成功，已重新读取订阅设置。'}
        </p>
      ) : null}
      {query.data ? (
        <SubscriptionForm
          key={query.dataUpdatedAt}
          value={query.data}
          disabled={busy || query.isError}
          onSave={(input) => save.mutate(input)}
        />
      ) : null}
      <div className="flex gap-3">
        <Button
          type="button"
          size="sm"
          disabled={busy}
          onClick={() => {
            save.reset();
            void query.refetch();
          }}
        >
          重新读取
        </Button>
        <Button type="button" size="sm" disabled={save.isPending} onClick={onClose}>
          取消 / 关闭
        </Button>
      </div>
    </section>
  );
}

function SubscriptionForm({
  value,
  disabled,
  onSave,
}: {
  readonly value: SubscribeView;
  readonly disabled: boolean;
  readonly onSave: (input: { subscribeMention: boolean; subscribePost: boolean }) => void;
}) {
  const [mention, setMention] = useState(value.subscribeMention ?? false);
  const [post, setPost] = useState(value.subscribePost ?? false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled) onSave({ subscribeMention: mention, subscribePost: post });
      }}
    >
      <fieldset disabled={disabled} className="space-y-3 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={mention}
            onChange={(event) => setMention(event.target.checked)}
          />
          当我的回帖被回复时{value.subscribeMention === null ? '（尚未设置）' : ''}
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={post}
            onChange={(event) => setPost(event.target.checked)}
          />
          当主题帖有新跟帖时{value.subscribePost === null ? '（尚未设置）' : ''}
        </label>
        <Button type="submit" variant="primary" size="sm">
          保存订阅设置
        </Button>
      </fieldset>
    </form>
  );
}
