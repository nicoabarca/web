# Nicolás Abarca: personal site + blog

This is a minimal, terminal-flavoured personal site built with [Astro](https://astro.build). It has light and dark themes and works on phones and desktops.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

## Editing content

| What | Where |
| --- | --- |
| Blog posts | `src/content/blog/*.md`: one file per post; the file name becomes the URL slug |
| Projects (`/projects/`) | The `projects` list at the top of `src/pages/projects.astro`, in display order |
| Name, socials, blog filter tags | `src/site.ts` |

Post frontmatter: `title`, `date`, `description` (the intro under the title), `tags` (the first tag is shown on the blog list), and optional `piece` (an [ascii.rest](https://ascii.rest/) piece drawn above the post), `art` (the figure caption), `sticker` (a quote beside the caption), `readTime` and `draft`.

Inside a post you can use these HTML blocks. Leave blank lines around the Markdown inside them:

- `<section class="split"> <div>…</div> <aside class="callout" data-label="aside">…</aside> </section>`: text with a side box. Add the `note` class for a dashed box.
- `<div class="code-split"><div class="code-col">` … code fence … `</div><div class="side-col">…</div></div>`: a code block with a side column.
- A code fence can carry a title for its top bar: ```` ```ts title="// store data locally ↓" ````.
- `<mark>` highlights text, and `<code class="hl">` gives a filled inline code chip.

`##` headings are numbered automatically.

