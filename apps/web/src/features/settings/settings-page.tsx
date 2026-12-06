import { ArrowLeft, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { CategoryView, TagView, TreeHoleClient } from '@treehole/api';
import type { model } from '@treehole/proto';

import { useAllTags, useCategories, useProfileWritePending } from '../../forum-data';
import { Button } from '../../shared/ui/button';
import { useConfirm } from '../../shared/ui/confirm-sheet';
import { ToggleField, formControlClass } from '../../shared/ui/form-controls';
import { LoadingState, RequestError } from '../../shared/ui/async-state';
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
    <section className="space-y-5">
      <Link
        to="/me"
        className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        返回我的
      </Link>
      <header>
        <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">个人设置</h2>
        <p className="mt-1 text-[13px] text-ink-muted">让这里更适合你。调整后，记得保存设置。</p>
      </header>
      {profile.isFetching ? <LoadingState label="读取当前设置中…" /> : null}
      {save.isPending ? <LoadingState label="保存设置并读取结果中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {save.isError ? <RequestError error={save.error} /> : null}
      {save.isSuccess ? (
        <p role="status" className="m-0 text-xs text-ink-muted">
          {profile.isError
            ? '保存成功，但读回失败，请重新读取确认。'
            : '保存成功，表单已显示重新读取的设置。'}
        </p>
      ) : null}
      {profile.data ? (
        <SettingsForm
          key={profile.dataUpdatedAt}
          setting={profile.data.setting ?? {}}
          disabled={busy || profile.isError}
          categories={categories.data}
          tags={tags.data}
          onSave={(changes) => save.mutate(changes)}
        />
      ) : null}
      {categories.isPending || tags.isPending ? (
        <LoadingState label="读取板块与标签目录中…" />
      ) : null}
      {categories.isError ? <RequestError error={categories.error} /> : null}
      {tags.isError ? <RequestError error={tags.error} /> : null}
      <div className="border-t border-line pt-4">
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
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50"
        >
          <RefreshCw size={13} aria-hidden="true" />
          重新读取设置与目录
        </button>
      </div>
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
}: {
  readonly setting: model.Setting.$Properties;
  readonly disabled: boolean;
  readonly categories: readonly CategoryView[] | undefined;
  readonly tags: readonly TagView[] | undefined;
  readonly onSave: (changes: SettingChanges) => void;
}) {
  const [changes, setChanges] = useState<SettingChanges>({});
  const [word, setWord] = useState('');
  const current = { ...setting, ...changes };
  const words = readFilteredWords(current.filteredWords);
  const categoryIds = readFilteredIds(current.filteredCategoryIds);
  const tagIds = readFilteredIds(current.filteredTagIds);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!disabled && Object.keys(changes).length > 0) onSave(changes);
      }}
    >
      <fieldset disabled={disabled} className="space-y-6">
        <section className="space-y-1 border-t border-line pt-4" aria-label="显示偏好">
          <h3 className="m-0 pb-1 text-[14px] font-semibold text-ink">显示偏好</h3>
          {displaySwitches.map(([field, label]) => (
            <ToggleField
              key={field}
              label={label}
              description={current[field] == null ? '尚未设置' : undefined}
              checked={current[field]?.value ?? false}
              onChange={(value) =>
                setChanges((previous) => ({ ...previous, [field]: value ? { value: true } : {} }))
              }
            />
          ))}
        </section>
        <section className="space-y-3 border-t border-line pt-4" aria-label="屏蔽词">
          <h3 className="m-0 text-[14px] font-semibold text-ink">
            屏蔽词{words ? `（${words.length}/10）` : ''}
          </h3>
          {words ? (
            <>
              <ul className="m-0 flex flex-wrap gap-1.5 p-0">
                {words.map((item, index) => (
                  <li
                    key={`${index}:${item}`}
                    className="inline-flex max-w-full items-center gap-0.5 rounded-full bg-surface-muted py-0.5 pl-2.5 pr-0.5 text-xs"
                  >
                    <span className="min-w-0 whitespace-pre-wrap break-all text-ink">{item}</span>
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
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  aria-label="新屏蔽词"
                  className={formControlClass}
                  placeholder="添加你不想看到的关键词"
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
                  添加屏蔽词
                </Button>
              </div>
              {words.length === 0 ? (
                <p className="m-0 text-xs text-ink-subtle">还没有屏蔽词。</p>
              ) : null}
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
        <section className="space-y-3 border-t border-line pt-4" aria-label="自定义时间线">
          <h3 className="m-0 text-[14px] font-semibold text-ink">自定义时间线</h3>
          <p className="m-0 text-xs text-ink-muted">勾选表示允许在时间线中显示。</p>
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
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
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
          <Button type="submit" variant="primary" disabled={Object.keys(changes).length === 0}>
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
    <fieldset className="min-w-0 divide-y divide-line">
      <legend className="mb-1 text-xs font-medium text-ink-subtle">{label}</legend>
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
