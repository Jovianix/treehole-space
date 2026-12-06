import MarkdownIt from 'markdown-it';

import { parseInternalLink } from '../links';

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

// Linkify URLs first so a URL fragment, existing link label, or code span stays intact.
markdownParser.core.ruler.after('linkify', 'thread_portals', (state) => {
  for (const block of state.tokens) {
    if (block.type !== 'inline' || !block.children) continue;
    let inLink = false;
    block.children = block.children.flatMap((token) => {
      if (token.type === 'link_open') inLink = true;
      if (token.type === 'link_close') inLink = false;
      if (inLink || token.type !== 'text' || !token.content.includes('#')) return [token];

      const parts = [];
      let start = 0;
      const text = (content: string) => {
        const part = new state.Token('text', '', 0);
        part.content = content;
        return part;
      };
      for (const match of token.content.matchAll(/#(\d{1,6})(?!\d)(?:!(\d+))?/g)) {
        if (match.index > start) parts.push(text(token.content.slice(start, match.index)));
        const [, id, floor] = match;
        const path = '/thread/' + Number(id);
        const link = new state.Token('link_open', 'a', 1);
        link.attrSet('href', floor ? path + '?floor=' + floor.replace(/^0+(?=\d)/, '') : path);
        link.attrSet('data-thread-portal', '');
        parts.push(link, text(match[0]), new state.Token('link_close', 'a', -1));
        start = match.index + match[0].length;
      }
      if (!start) return [token];
      if (start < token.content.length) parts.push(text(token.content.slice(start)));
      return parts;
    });
  }
});

// Links to known Tree Hole hosts become router links; other hosts stay external.
markdownParser.core.ruler.after('thread_portals', 'internal_links', (state) => {
  for (const block of state.tokens) {
    if (block.type !== 'inline' || !block.children) continue;
    for (const token of block.children) {
      if (token.type !== 'link_open' || token.attrGet('data-thread-portal') !== null) continue;
      const href = token.attrGet('href');
      if (!href) continue;
      const internal = parseInternalLink(href);
      if (!internal) continue;
      token.attrSet('href', internal);
      token.attrSet('data-internal-link', '');
    }
  }
});

export function renderMarkdown(content: string): string {
  return markdownParser.render(content);
}
