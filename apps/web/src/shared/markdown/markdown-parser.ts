import MarkdownIt from 'markdown-it';

/**
 * The forum API returns Markdown source in `content`; it does not return
 * server-rendered HTML. Keep the parser in one place so every full-content
 * view follows the same compatibility and safety rules.
 */
export const markdownParser = new MarkdownIt({
  html: false,
  linkify: true,
  breaks: false,
  typographer: false,
});

export function renderMarkdown(content: string): string {
  return markdownParser.render(content);
}
