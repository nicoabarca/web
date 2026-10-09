// Syntax theme and code-window chrome for Markdown code blocks.
// Colours are CSS variables so code follows the light/dark theme:
// keywords muted, strings in the accent colour, everything else ink.

/** @type {import('shiki').ThemeRegistrationRaw} */
export const siteTheme = {
  name: 'code-theme',
  type: 'light',
  colors: { 'editor.background': 'var(--code)', 'editor.foreground': 'var(--ink)' },
  settings: [
    { settings: { foreground: 'var(--ink)', background: 'var(--code)' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: 'var(--muted)', fontStyle: 'italic' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.control', 'constant.language', 'variable.language'],
      settings: { foreground: 'var(--muted)' },
    },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: 'var(--accent)' } },
  ],
};

/**
 * Wraps each highlighted <pre> in a frame whose top bar shows an optional title on the left
 * and the language on the right. Set the title in the fence meta: ```ts title="// store data locally ↓"
 */
export function codeWindow() {
  return {
    name: 'code-window',
    root(root) {
      const lang = this.options.lang;
      const label = lang && lang !== 'plaintext' && lang !== 'text' ? lang : '';
      const title = /title="([^"]*)"/.exec(this.options.meta?.__raw ?? '')?.[1] ?? '';
      const text = (value) => ({ type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value }] });
      const bar = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-bar'] },
        children: [text(title), text(label)],
      };
      return {
        type: 'root',
        children: [{ type: 'element', tagName: 'div', properties: { className: ['code-window'] }, children: [bar, ...root.children] }],
      };
    },
  };
}
