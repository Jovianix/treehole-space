import { useState } from 'react';
import { Bell, RefreshCw, X } from 'lucide-react';
import type { SubscribeView, TreeHoleClient } from '@treehole/api';

import { Button } from '../../shared/ui/button';
import { ToggleField } from '../../shared/ui/form-controls';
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
      className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5"
      aria-label="主题订阅设置"
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Bell size={18} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-semibold text-ink">主题订阅</h3>
            <p className="mt-1 text-xs text-ink-muted">选择希望收到的提醒，保存后生效。</p>
          </div>
        </div>
        <div className="flex shrink-0 gap-1">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="!size-8 !p-0"
            aria-label="重新读取订阅设置"
            title="重新读取"
            disabled={busy}
            onClick={() => {
              save.reset();
              void query.refetch();
            }}
          >
            <RefreshCw size={15} aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="!size-8 !p-0"
            aria-label="关闭订阅设置"
            disabled={save.isPending}
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
          </Button>
        </div>
      </header>
      <div className="mt-4 space-y-3">
        {query.isFetching ? <LoadingState label="读取订阅设置中…" /> : null}
        {query.isError ? <RequestError error={query.error} /> : null}
        {save.isError ? <RequestError error={save.error} /> : null}
        {save.isSuccess ? (
          <p role="status" className="text-sm text-success">
            {query.isError
              ? '保存成功，但重新读取失败。可再次读取确认当前设置。'
              : '订阅设置已保存。'}
          </p>
        ) : null}
        {query.data ? (
          <SubscriptionForm
            key={query.dataUpdatedAt}
            value={query.data}
            disabled={busy || query.isError}
            onSave={(input) => save.mutate(input)}
            onClose={onClose}
          />
        ) : null}
      </div>
    </section>
  );
}

function SubscriptionForm({
  value,
  disabled,
  onSave,
  onClose,
}: {
  readonly value: SubscribeView;
  readonly disabled: boolean;
  readonly onSave: (input: { subscribeMention: boolean; subscribePost: boolean }) => void;
  readonly onClose: () => void;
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
      <fieldset disabled={disabled}>
        <div className="divide-y divide-line">
          <ToggleField
            label="我的回帖被回复"
            description={value.subscribeMention === null ? '尚未设置' : '有人回复你的楼层时提醒你'}
            checked={mention}
            onChange={setMention}
          />
          <ToggleField
            label="主题有新跟帖"
            description={value.subscribePost === null ? '尚未设置' : '关注这个主题的后续讨论'}
            checked={post}
            onChange={setPost}
          />
        </div>
        <div className="mt-3 flex justify-end gap-2 border-t border-line pt-4">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" variant="primary" size="sm">
            保存订阅
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
