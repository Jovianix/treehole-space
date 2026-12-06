import { useEffect, useState } from 'react';
import { useIsMutating, useQueryClient } from '@tanstack/react-query';
import { RefreshCw, WifiOff } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';

import { Button } from '../shared/ui/button';
import { useConfirm } from '../shared/ui/confirm-sheet';
import { useToastVisible } from '../shared/ui/toast';
import { cn } from '../shared/lib/cn';

export function PwaStatus() {
  const queryClient = useQueryClient();
  const confirm = useConfirm();
  const pending = useIsMutating() > 0;
  const toastVisible = useToastVisible();
  const [offline, setOffline] = useState(() => !navigator.onLine);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration>();
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registered) {
      setRegistration(registered);
    },
  });

  useEffect(() => {
    const updateConnection = () => setOffline(!navigator.onLine);
    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', updateConnection);
    return () => {
      window.removeEventListener('online', updateConnection);
      window.removeEventListener('offline', updateConnection);
    };
  }, []);

  useEffect(() => {
    if (!registration) return;
    const checkForUpdate = () => {
      if (navigator.onLine && document.visibilityState === 'visible') {
        // A transient update check failure leaves the current app usable.
        void registration.update().catch(() => undefined);
      }
    };
    const timer = window.setInterval(checkForUpdate, 60 * 60 * 1_000);
    window.addEventListener('online', checkForUpdate);
    document.addEventListener('visibilitychange', checkForUpdate);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('online', checkForUpdate);
      document.removeEventListener('visibilitychange', checkForUpdate);
    };
  }, [registration]);

  if (!offline && !needRefresh) return null;

  const update = async () => {
    if (updating || queryClient.isMutating() > 0) return;
    const ok = await confirm({
      title: '应用新版本？',
      description: '将刷新当前页面以完成更新。',
      confirmLabel: '刷新',
    });
    if (!ok) return;
    setUpdating(true);
    setError('');
    try {
      await updateServiceWorker(true);
    } catch {
      setUpdating(false);
      setError('更新未完成，请稍后重试。');
    }
  };

  return (
    <aside
      aria-label="应用状态"
      className={cn(
        'fixed inset-x-4 z-50 mx-auto max-w-md space-y-3 rounded-2xl border border-line bg-surface p-4 text-sm text-ink shadow-lg transition-[bottom] duration-200 lg:left-auto lg:right-6 lg:w-96',
        toastVisible
          ? 'bottom-[calc(148px_+_env(safe-area-inset-bottom))] lg:bottom-24'
          : 'bottom-[calc(84px_+_env(safe-area-inset-bottom))] lg:bottom-6',
      )}
    >
      <div role="status" className="space-y-2">
        {offline ? (
          <p className="flex items-start gap-2 text-ink-muted">
            <WifiOff size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
            当前离线，读取内容和提交操作需要联网。
          </p>
        ) : null}
        {needRefresh ? (
          <p className="flex items-start gap-2">
            <RefreshCw size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
            {pending ? '发现新版本，当前操作完成后可以刷新更新。' : '发现新版本，可以刷新更新。'}
          </p>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="text-danger">
          {error}
        </p>
      ) : null}
      {needRefresh ? (
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={updating}
            onClick={() => {
              setNeedRefresh(false);
              setError('');
            }}
          >
            稍后
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={pending || updating}
            onClick={() => void update()}
          >
            {updating ? '正在更新…' : '刷新更新'}
          </Button>
        </div>
      ) : null}
    </aside>
  );
}
