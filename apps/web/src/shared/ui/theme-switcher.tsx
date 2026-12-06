import { Monitor, Moon, Sun } from 'lucide-react';

import { useTheme, type ThemeMode } from '../../app/theme';
import { cn } from '../lib/cn';

const options: ReadonlyArray<{
  readonly mode: ThemeMode;
  readonly label: string;
  readonly icon: typeof Sun;
}> = [
  { mode: 'light', label: '浅色', icon: Sun },
  { mode: 'dark', label: '深色', icon: Moon },
  { mode: 'system', label: '跟随系统', icon: Monitor },
];

export function ThemeSwitcher() {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="显示模式"
      className="flex h-10 items-center rounded-xl border border-line bg-surface-muted p-1"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const selected = mode === option.mode;
        return (
          <button
            key={option.mode}
            type="button"
            title={option.label}
            aria-label={option.label}
            aria-pressed={selected}
            onClick={() => setMode(option.mode)}
            className={cn(
              'inline-flex size-8 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
              selected
                ? 'bg-surface text-brand-strong shadow-sm dark:bg-line dark:shadow-none'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
