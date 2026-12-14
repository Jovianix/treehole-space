import { useMutation } from '@tanstack/react-query';
import { Fish } from 'lucide-react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { useForumClient } from '../../app/forum-client-context';
import { describeRequestError } from '../../errors';
import { useProfile, useProfileWritePending } from '../../forum-data';
import { cn } from '../../shared/lib/cn';
import { Button } from '../../shared/ui/button';
import { useToast } from '../../shared/ui/toast';
import { checkInDay, submitCheckIn } from './settings-data';

interface CheckInState {
  checkedIn: boolean;
  disabled: boolean;
  retry: () => void;
}

const CheckInContext = createContext<CheckInState | null>(null);

export function DailyCheckInProvider({ children }: { readonly children: ReactNode }) {
  const client = useForumClient();
  const { data: profile, refetch } = useProfile(client);
  const account = profile?.account;
  const storageKey = account && `treehole.check-in.${account}`;
  const pending = useProfileWritePending();
  const toast = useToast();
  const [checkedIn, setCheckedIn] = useState(false);
  const attemptedDay = useRef<string | null>(null);

  const { mutate, isError } = useMutation({
    mutationKey: ['check-in'],
    networkMode: 'always',
    mutationFn: async ({ key, date }: { key: string; date: string }) => {
      await submitCheckIn(client);
      localStorage.setItem(key, date);
    },
    onSuccess: async () => {
      setCheckedIn(true);
      // CheckIn returns the reward. Only the refreshed profile gives the balance.
      const result = await refetch();
      if (result.isSuccess) {
        toast(`已签到，剩余小鱼干：${result.data.fishCount.toFixed(1)}`, 'success');
      } else {
        toast('已签到，余额读取失败。');
      }
    },
    onError: (error) => toast(describeRequestError(error)),
  });

  useEffect(() => {
    if (!storageKey) return;
    let timer: number;

    const sync = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const { date, untilMidnight } = checkInDay(Date.now());
      timer = window.setTimeout(sync, untilMidnight);
      const done = localStorage.getItem(storageKey) === date;
      setCheckedIn(done);
      if (!done && attemptedDay.current !== date) {
        attemptedDay.current = date;
        mutate({ key: storageKey, date });
      }
    };

    function onStorage(event: StorageEvent) {
      if (event.key === storageKey) sync();
    }

    sync();
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, [storageKey, mutate]);

  return (
    <CheckInContext.Provider
      value={{
        checkedIn,
        disabled: checkedIn || pending || !isError,
        retry: () => storageKey && mutate({ key: storageKey, date: checkInDay(Date.now()).date }),
      }}
    >
      {children}
    </CheckInContext.Provider>
  );
}

export function CheckInButton({ placement }: { readonly placement: 'sidebar' | 'profile' }) {
  const { checkedIn, disabled, retry } = useContext(CheckInContext)!;
  const label = checkedIn ? '已签到' : '签到';
  return (
    <Button
      type="button"
      variant="primary"
      size={placement === 'profile' ? 'sm' : 'md'}
      aria-label={label}
      disabled={disabled}
      className={cn(
        placement === 'sidebar' && 'w-full text-sm',
        'disabled:border-transparent disabled:bg-brand/15 disabled:text-brand-strong disabled:shadow-none disabled:opacity-100',
      )}
      onClick={retry}
    >
      {placement !== 'profile' && <Fish size={19} aria-hidden="true" />}
      {label}
    </Button>
  );
}
