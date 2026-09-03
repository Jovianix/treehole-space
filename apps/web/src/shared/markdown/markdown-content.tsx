import { useMemo } from 'react';

import { cn } from '../lib/cn';
import { renderMarkdown } from './markdown-parser';

interface MarkdownContentProps {
  readonly content: string;
  readonly className?: string;
}

export function MarkdownContent({ content, className }: MarkdownContentProps) {
  const html = useMemo(() => renderMarkdown(content), [content]);

  if (!html) {
    return null;
  }

  return (
    <div
      className={cn('markdown-content text-base leading-7 text-ink', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
