import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import type { SubscribeView, TreeHoleClient } from '@treehole/api';

import { cn } from '../../shared/lib/cn';
import { useIsDesktop } from '../../shared/lib/use-media-query';
import { BottomSheet } from '../../shared/ui/bottom-sheet';
import { Button } from '../../shared/ui/button';
import { ToggleField } from '../../shared/ui/form-controls';
import { RequestError } from '../../shared/ui/async-state';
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
  const desktop = useIsDesktop();
  const panel = useRef<HTMLDivElement>(null);
  const [above, setAbove] = useState(true);

  useLayoutEffect(() => {
    if (!desktop) return;
    const anchor = panel.current!.parentElement!.getBoundingClientRect();
    setAbove(anchor.top - 56 > window.innerHeight - anchor.bottom);
    panel.current!.focus({ preventScroll: true });
  }, [desktop]);

  useEffect(() => {
    if (!desktop || save.isPending) return;
    const menu = panel.current!;
    const boundary = menu.parentElement!;
    function dismiss(event: Event) {
      if (!boundary.contains(event.target as Node)) onClose();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        boundary.querySelector<HTMLButtonElement>('button[aria-haspopup]')?.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [desktop, onClose, save.isPending]);

  const content = (
    <>
      {query.isError ? (
        <>
          <RequestError error={query.error} />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={busy}
            onClick={() => void query.refetch()}
          >
            <RefreshCw size={15} aria-hidden="true" />
            重新读取
          </Button>
        </>
      ) : null}
      {save.isError ? <RequestError error={save.error} /> : null}
      <SubscriptionForm
        key={query.dataUpdatedAt}
        value={query.data}
        disabled={busy || !query.isSuccess}
        onSave={(input) => save.mutate(input)}
        onClose={onClose}
      />
    </>
  );

  if (!desktop) {
    return (
      <BottomSheet open hideHeader title="订阅设置" onClose={() => !save.isPending && onClose()}>
        <div className="px-2">{content}</div>
      </BottomSheet>
    );
  }

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="订阅设置"
      tabIndex={-1}
      className={cn(
        'absolute left-1/2 z-30 -translate-x-1/2 max-h-[calc(50dvh_-_4rem)] w-80 overflow-y-auto overscroll-contain rounded-xl border border-line bg-surface px-4 py-3 text-left shadow-lg outline-none',
        above ? 'bottom-full mb-2' : 'top-full mt-2',
      )}
    >
      {content}
    </div>
  );
}

function SubscriptionForm({
  value,
  disabled,
  onSave,
  onClose,
}: {
  readonly value: SubscribeView | undefined;
  readonly disabled: boolean;
  readonly onSave: (input: { subscribeMention: boolean; subscribePost: boolean }) => void;
  readonly onClose: () => void;
}) {
  const [mention, setMention] = useState(value?.subscribeMention ?? false);
  const [post, setPost] = useState(value?.subscribePost ?? false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled) onSave({ subscribeMention: mention, subscribePost: post });
      }}
    >
      <fieldset disabled={disabled}>
        <div className="divide-y divide-line">
          <ToggleField label="我的回帖被回复" checked={mention} onChange={setMention} />
          <ToggleField label="主题有新跟帖" checked={post} onChange={setPost} />
        </div>
        <div className="flex justify-end gap-2 border-t border-line pt-3">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" variant="primary" size="sm">
            保存
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
