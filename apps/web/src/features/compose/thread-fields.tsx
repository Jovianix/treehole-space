import { Plus } from 'lucide-react';
import type { TagView } from '@treehole/api';
import type { model } from '@treehole/proto';

import { categoryMarkerClass } from '../../shared/category-colors';
import { cn } from '../../shared/lib/cn';
import { formControlClass } from '../../shared/ui/form-controls';
import { ComposerPicker, ComposerSelect } from './composer-picker';
import type { ThreadDraft } from './drafts';

const fieldClass = cn(formControlClass, 'h-10 rounded-md px-3 py-1.5');

export function ThreadFields({
  draft,
  categories,
  tags,
  onChange,
}: {
  readonly draft: ThreadDraft;
  readonly categories: readonly model.Category.$Properties[];
  readonly tags: readonly TagView[];
  readonly onChange: (changes: Partial<ThreadDraft>) => void;
}) {
  const { title, categoryId, tagIds } = draft;
  return (
    <>
      <input
        className={fieldClass}
        aria-label="标题（选填）"
        placeholder="输入标题（选填）"
        value={title}
        onChange={(event) => onChange({ title: event.target.value })}
      />
      <div className="grid shrink-0 grid-cols-2 gap-2">
        <ComposerSelect
          label="板块"
          placeholder="选择板块"
          className={cn(fieldClass, !categoryId && 'text-ink-muted')}
          value={categoryId}
          options={[
            { id: '', name: '选择板块', marker: 'bg-ink-subtle' },
            ...categories.map((category) => {
              const id = String(category.model?.id);
              return { id, name: category.name || id, marker: categoryMarkerClass(id) };
            }),
          ]}
          onChange={(categoryId) => onChange({ categoryId })}
        />
        <TagPicker tags={tags} selected={tagIds} onChange={(tagIds) => onChange({ tagIds })} />
      </div>
    </>
  );
}

function TagPicker({
  tags,
  selected,
  onChange,
}: {
  readonly tags: readonly TagView[];
  readonly selected: readonly string[];
  readonly onChange: (ids: string[]) => void;
}) {
  const names = tags
    .filter((tag) => selected.includes(tag.id))
    .map((tag) => tag.name)
    .join('、');
  const choices = tags.map((tag) => {
    const checked = selected.includes(tag.id);
    return (
      <label
        key={tag.id}
        className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-surface-muted has-[:checked]:text-brand has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
      >
        <input
          type="checkbox"
          checked={checked}
          disabled={!checked && selected.length >= 3}
          className="size-4 accent-brand"
          onChange={() =>
            onChange(checked ? selected.filter((id) => id !== tag.id) : [...selected, tag.id])
          }
        />
        {tag.name}
      </label>
    );
  });

  return (
    <ComposerPicker
      label="选择标签"
      title="标签（最多 3 个）"
      disabled={!tags.length}
      className={cn(
        fieldClass,
        'flex items-center justify-between gap-2 text-left',
        !names && 'text-ink-muted',
      )}
      trigger={
        <>
          <span className="truncate" title={names || '标签（最多 3 个）'}>
            {names || '可选标签'}
          </span>
          <Plus size={17} className="shrink-0 text-ink-muted" aria-hidden="true" />
        </>
      }
    >
      {() => (
        <>
          <p className="hidden px-3 py-1.5 text-xs text-ink-subtle lg:block">标签（最多 3 个）</p>
          {choices}
        </>
      )}
    </ComposerPicker>
  );
}
