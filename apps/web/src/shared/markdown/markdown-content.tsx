import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { cn } from '../lib/cn';
import { renderMarkdown } from './markdown-parser';

interface MarkdownContentProps {
  readonly content: string;
  readonly className?: string;
}

export function MarkdownContent({ content, className }: MarkdownContentProps) {
  const navigate = useNavigate();
  const html = useMemo(() => renderMarkdown(content), [content]);

  if (!html) {
    return null;
  }

  return (
    <div
      className={cn('markdown-content text-base leading-7 text-ink', className)}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          !(event.target instanceof Element)
        )
          return;
        const portal = event.target.closest<HTMLAnchorElement>(
          'a[data-thread-portal], a[data-internal-link]',
        );
        if (portal) {
          event.preventDefault();
          void navigate(portal.getAttribute('href') ?? portal.pathname + portal.search);
        }
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
