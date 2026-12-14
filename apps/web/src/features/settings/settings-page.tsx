import { Plus, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
import type { CategoryView, TagView, TreeHoleClient } from '@treehole/api';
import type { model } from '@treehole/proto';

import { useAllTags, useCategories, useProfileWritePending } from '../../forum-data';
import { cn } from '../../shared/lib/cn';
import { Button } from '../../shared/ui/button';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { ToggleField, formControlClass } from '../../shared/ui/form-controls';
import { RequestError } from '../../shared/ui/async-state';
import {
  readFilteredIds,
  readFilteredWords,
  writeFilteredIds,
  useSaveSettings,
  useSettingsProfile,
  type SettingChanges,
} from './settings-data';

export function SettingsPage({ client }: { readonly client: TreeHoleClient }) {
  const profile = useSettingsProfile(client);
  const categories = useCategories(client);
  const tags = useAllTags(client);
  const save = useSaveSettings(client);
  const confirm = useConfirm();
  const writing = useProfileWritePending();
  const busy = writing || profile.isFetching;
  return (
    <section aria-label="偏好设置" className="pt-3">
      <header className="flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-ink">显示偏好</h3>
        <button
          type="button"
          disabled={busy || categories.isFetching || tags.isFetching}
          onClick={async () => {
            const ok = await confirm({
              title: '重新读取设置与目录？',
              description: '尚未保存的编辑会被放弃。',
              confirmLabel: '重新读取',
            });
            if (!ok) return;
            save.reset();
            void profile.refetch();
            void categories.refetch();
            void tags.refetch();
          }}
          aria-label="重新读取设置与目录"
          title="重新读取设置与目录"
          className="inline-flex size-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
        >
          <RefreshCw size={16} aria-hidden="true" />
        </button>
      </header>
      {profile.isError && <RequestError error={profile.error} />}
      {save.isSuccess && profile.isError && (
        <p role="status" className="text-sm text-ink-muted">
          设置已保存，请重新读取以确认。
        </p>
      )}
      {categories.isError && <RequestError error={categories.error} />}
      {tags.isError && <RequestError error={tags.error} />}
      {profile.data && (
        <SettingsForm
          key={profile.dataUpdatedAt}
          setting={profile.data.setting ?? {}}
          disabled={busy || profile.isError}
          categories={categories.data}
          tags={tags.data}
          onSave={(changes) => save.mutate(changes)}
          saveError={save.error}
          saved={save.isSuccess && !profile.isError}
        />
      )}
    </section>
  );
}

const displaySwitches = [
  ['inactiveRead', '置灰已读主题帖'],
  ['hideBadThreads', '折叠点踩过多的主题帖'],
  ['hideBadPosts', '折叠点踩过多的楼层'],
] as const;

function SettingsForm({
  setting,
  disabled,
  categories,
  tags,
  onSave,
  saveError,
  saved,
}: {
  readonly setting: model.Setting.$Properties;
  readonly disabled: boolean;
  readonly categories: readonly CategoryView[] | undefined;
  readonly tags: readonly TagView[] | undefined;
  readonly saveError: Error | null;
  readonly saved: boolean;
  readonly onSave: (changes: SettingChanges) => void;
}) {
  const [changes, setChanges] = useState<SettingChanges>({});
  const [word, setWord] = useState('');
  const current = { ...setting, ...changes };
  const words = readFilteredWords(current.filteredWords);
  const categoryIds = readFilteredIds(current.filteredCategoryIds);
  const tagIds = readFilteredIds(current.filteredTagIds);
  const edited = Object.keys(changes).length > 0;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled && edited) onSave(changes);
      }}
    >
      <fieldset disabled={disabled} className="min-w-0 divide-y divide-line">
        <section className="pb-3" aria-label="显示偏好">
          {displaySwitches.map(([field, label]) => (
            <ToggleField
              key={field}
              label={label}
              checked={current[field]?.value ?? false}
              onChange={(value) =>
                setChanges((previous) => ({ ...previous, [field]: value ? { value: true } : {} }))
              }
            />
          ))}
        </section>
        <section className="space-y-3 py-5" aria-label="屏蔽词">
          <h3 className="text-[15px] font-semibold text-ink">
            屏蔽词
            {words && (
              <span className="ml-2 text-xs font-normal tabular-nums text-ink-subtle">
                {words.length}/10
              </span>
            )}
          </h3>
          {words ? (
            <>
              <ul className="flex flex-wrap gap-1.5 empty:hidden">
                {words.map((item, index) => (
                  <li
                    key={`${index}:${item}`}
                    className="inline-flex max-w-full items-center gap-0.5 rounded-md bg-brand-soft py-0.5 pl-2.5 pr-0.5 text-[13px]"
                  >
                    <span className="min-w-0 whitespace-pre-wrap break-all text-brand-strong">
                      {item}
                    </span>
                    <button
                      type="button"
                      aria-label={`移除屏蔽词 ${item}`}
                      onClick={() =>
                        setChanges((previous) => ({
                          ...previous,
                          filteredWords: JSON.stringify(words.filter((value) => value !== item)),
                        }))
                      }
                      className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-ink-subtle transition-colors hover:bg-surface hover:text-ink"
                    >
                      <X size={12} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2">
                <input
                  aria-label="新屏蔽词"
                  className={cn(formControlClass, 'h-10 rounded-lg px-3')}
                  placeholder="输入屏蔽词"
                  value={word}
                  onChange={(event) => setWord(event.target.value)}
                />
                <Button
                  type="button"
                  disabled={!word || words.includes(word) || words.length >= 10}
                  onClick={() => {
                    setChanges((previous) => ({
                      ...previous,
                      filteredWords: JSON.stringify([...words, word]),
                    }));
                    setWord('');
                  }}
                >
                  <Plus size={16} aria-hidden="true" />
                  添加
                </Button>
              </div>
              {words.includes(word) ? (
                <p className="m-0 text-xs text-ink-muted">已有该屏蔽词。</p>
              ) : null}
            </>
          ) : (
            <p role="alert" className="m-0 text-xs text-danger">
              无法解析当前屏蔽词，保存其他设置时会保留原内容。
            </p>
          )}
        </section>
        <section className="space-y-3 py-5" aria-label="自定义时间线">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-[15px] font-semibold text-ink">自定义时间线</h3>
            <p className="text-xs text-ink-subtle">开启后在时间线中显示</p>
          </div>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            <TimelineOptions
              label="板块"
              items={categories}
              excluded={categoryIds}
              onChange={(ids) =>
                setChanges((previous) => ({
                  ...previous,
                  filteredCategoryIds: writeFilteredIds(ids),
                }))
              }
            />
            <TimelineOptions
              label="标签"
              items={tags}
              excluded={tagIds}
              onChange={(ids) =>
                setChanges((previous) => ({ ...previous, filteredTagIds: writeFilteredIds(ids) }))
              }
            />
          </div>
        </section>
        {saveError && <RequestError error={saveError} />}
        <div className="flex flex-wrap items-center justify-end gap-2 pt-4">
          {saved && !edited && (
            <p role="status" className="mr-auto text-[13px] text-success">
              设置已保存
            </p>
          )}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setChanges({});
              setWord('');
            }}
          >
            取消编辑
          </Button>
          <Button type="submit" variant="primary" disabled={!edited}>
            保存设置
          </Button>
        </div>
      </fieldset>
    </form>
  );
}

function TimelineOptions({
  label,
  items,
  excluded,
  onChange,
}: {
  readonly label: string;
  readonly items: readonly { id: string; name: string; hideInTimeline?: boolean }[] | undefined;
  readonly excluded: readonly string[] | null;
  readonly onChange: (ids: readonly string[]) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-[13px] font-medium text-ink-muted">{label}</legend>
      {excluded === null ? (
        <p role="alert" className="m-0 text-xs text-danger">
          无法解析当前排除列表，保存其他设置时会保留原内容。
        </p>
      ) : (
        items?.map((item) => (
          <ToggleField
            key={item.id}
            label={item.name}
            description={item.hideInTimeline ? '站点不在时间线展示' : undefined}
            disabled={item.hideInTimeline}
            checked={!item.hideInTimeline && !excluded.includes(item.id)}
            onChange={(checked) =>
              onChange(checked ? excluded.filter((id) => id !== item.id) : [...excluded, item.id])
            }
          />
        ))
      )}
    </fieldset>
  );
}
