// Syntax theme and code-window chrome for Markdown code blocks,
// matching the dark "editor window" in the post design.

/** @type {import('shiki').ThemeRegistrationRaw} */
export const comicTheme = {
  name: 'comic',
  type: 'dark',
  colors: { 'editor.background': '#1B1A22', 'editor.foreground': '#EDE9F5' },
  settings: [
    { settings: { foreground: '#EDE9F5', background: '#1B1A22' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#8C8799', fontStyle: 'italic' } },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.control', 'constant.language', 'variable.language'],
      settings: { foreground: '#FF86A4' },
    },
    { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: '#FFD43B' } },
    {
      scope: ['entity.name.function', 'support.function', 'entity.name.type', 'entity.name.class', 'support.class', 'support.type', 'meta.function-call'],
      settings: { foreground: '#6CC4FF' },
    },
    { scope: ['constant.numeric'], settings: { foreground: '#5EDB8F' } },
  ],
};

const LANG_LABELS = {
  ts: 'TypeScript', typescript: 'TypeScript', js: 'JavaScript', javascript: 'JavaScript',
  tsx: 'TSX', jsx: 'JSX', py: 'Python', python: 'Python', sh: 'Shell', bash: 'Shell',
  json: 'JSON', html: 'HTML', css: 'CSS', sql: 'SQL', md: 'Markdown', rust: 'Rust', go: 'Go',
};

/** Wraps each highlighted <pre> in a window frame with traffic-light dots and a language label. */
export function codeWindow() {
  return {
    name: 'code-window',
    root(root) {
      const lang = this.options.lang;
      const label = LANG_LABELS[lang] ?? (lang && lang !== 'plaintext' && lang !== 'text' ? lang : '');
      const dot = (c) => ({ type: 'element', tagName: 'span', properties: { className: ['code-dot', c] }, children: [] });
      const bar = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-bar'], ariaHidden: 'true' },
        children: [dot('red'), dot('yellow'), dot('green'), { type: 'element', tagName: 'span', properties: { className: ['code-lang'] }, children: [{ type: 'text', value: label }] }],
      };
      return {
        type: 'root',
        children: [{ type: 'element', tagName: 'div', properties: { className: ['code-window'] }, children: [bar, ...root.children] }],
      };
    },
  };
}
