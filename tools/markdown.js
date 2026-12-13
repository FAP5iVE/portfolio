import { Marked } from 'marked';
import { esc, slugify } from './util.js';

// `image(href, alt)` is supplied by the build and returns <picture> markup from the image pipeline.
export function renderMarkdown(src, file, image) {
  const marked = new Marked({
    gfm: true,
    renderer: {
      image({ href, text }) {
        if (!text || !text.trim()) throw new Error(`${file}: image "${href}" has no alt text. Write what the image shows.`);
        return image(href, text, file);
      },
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        return `<h${depth} id="${slugify(inner)}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const ext = /^https?:\/\//.test(href);
        return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ''}${ext ? ' rel="noopener"' : ''}>${inner}</a>`;
      },
    },
  });
  return marked.parse(src);
}
