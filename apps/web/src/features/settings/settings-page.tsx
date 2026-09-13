import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useIsMutating } from '@tanstack/react-query';
import type { CategoryView, TagView, TreeHoleClient } from '@treehole/api';
import type { model } from '@treehole/proto';

import { useAllTags, useCategories } from '../../forum-data';
import { Button } from '../../shared/ui/button';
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
  const writing = useIsMutating({ mutationKey: ['settings-write'] }) > 0;
  const busy = writing || profile.isFetching;
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold text-ink">个人设置</h2>
      <Link to="/me">返回我的</Link>
      <p className="text-sm text-ink-muted">编辑后点击保存；取消编辑会恢复当前读取的设置。</p>
      {profile.isFetching ? <LoadingState label="读取当前设置中…" /> : null}
      {writing ? <LoadingState label="保存设置并读取结果中…" /> : null}
      {profile.isError ? <RequestError error={profile.error} /> : null}
      {save.isError ? <RequestError error={save.error} /> : null}
      {save.isSuccess ? (
        <p role="status" className="text-sm text-ink-muted">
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
      <Button
        type="button"
        disabled={busy || categories.isFetching || tags.isFetching}
        onClick={() => {
          if (!window.confirm('重新读取会放弃尚未保存的编辑，继续？')) return;
          save.reset();
          void profile.refetch();
          void categories.refetch();
          void tags.refetch();
        }}
      >
        重新读取设置与目录
      </Button>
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
        <section className="space-y-3" aria-label="显示偏好">
          <h3 className="font-semibold text-ink">显示偏好</h3>
          {displaySwitches.map(([field, label]) => (
            <label key={field} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={current[field]?.value ?? false}
                onChange={(event) => {
                  const value = event.target.checked;
                  setChanges((previous) => ({
                    ...previous,
                    [field]: value ? { value: true } : {},
                  }));
                }}
              />
              {label}
              {current[field] == null ? '（尚未设置）' : ''}
            </label>
          ))}
        </section>
        <section className="space-y-3" aria-label="屏蔽词">
          <h3 className="font-semibold text-ink">屏蔽词{words ? `（${words.length}/10）` : ''}</h3>
          {words ? (
            <>
              <ul className="space-y-2">
                {words.map((item, index) => (
                  <li key={`${index}:${item}`} className="flex items-center gap-3 text-sm">
                    <span className="whitespace-pre-wrap break-all">{item}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() =>
                        setChanges((previous) => ({
                          ...previous,
                          filteredWords: JSON.stringify(words.filter((value) => value !== item)),
                        }))
                      }
                    >
                      移除
                    </Button>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <input
                  aria-label="新屏蔽词"
                  className="rounded-lg border border-line bg-surface px-3 py-2 text-sm"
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
              {words.includes(word) ? (
                <p className="text-sm text-ink-muted">已有该屏蔽词。</p>
              ) : null}
            </>
          ) : (
            <p role="alert">无法解析当前屏蔽词，保存其他设置时会保留原内容。</p>
          )}
        </section>
        <section className="space-y-3" aria-label="自定义时间线">
          <h3 className="font-semibold text-ink">自定义时间线</h3>
          <p className="text-sm text-ink-muted">勾选表示允许在时间线中显示。</p>
          <TimelineOptions
            label="查看以下板块的帖子"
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
            label="查看包含以下标签的帖子"
            items={tags}
            excluded={tagIds}
            onChange={(ids) =>
              setChanges((previous) => ({ ...previous, filteredTagIds: writeFilteredIds(ids) }))
            }
          />
        </section>
        <div className="flex gap-3">
          <Button type="submit" variant="primary" disabled={Object.keys(changes).length === 0}>
            保存设置
          </Button>
          <Button
            type="button"
            onClick={() => {
              setChanges({});
              setWord('');
            }}
          >
            取消编辑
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
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {excluded === null ? (
        <p role="alert">无法解析当前排除列表，保存其他设置时会保留原内容。</p>
      ) : (
        items?.map((item) => (
          <label key={item.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              disabled={item.hideInTimeline}
              checked={!item.hideInTimeline && !excluded.includes(item.id)}
              onChange={(event) =>
                onChange(
                  event.target.checked
                    ? excluded.filter((id) => id !== item.id)
                    : [...excluded, item.id],
                )
              }
            />
            {item.name}
            {item.hideInTimeline ? '（站点不在时间线展示）' : ''}
          </label>
        ))
      )}
    </fieldset>
  );
}
