# Nicolás Abarca: personal site + blog

This is a comic / neo-brutalist personal site built with [Astro](https://astro.build). It has light and dark themes and works on phones and desktops.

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
| Projects (home page) | `src/data/projects.json`: `rank` sets the order, the top 5 appear on the home page, and "All projects →" only shows when there are more than 5 |
| Recent reads | `src/data/reads.json`: `type` is `book` or `post`; `date` is `YYYY-MM` |
| Name, socials, tag colours | `src/site.ts` |

Post frontmatter: `title`, `date`, `description` (the intro under the title), `tags` (the first tag sets the colour), and optional `cover` (an image path under `public/`), `art`, `sticker`, `readTime` and `draft`.

Inside a post you can use these HTML blocks. Leave blank lines around the Markdown inside them:

- `<section class="split"> <div>…</div> <aside class="callout blue|yellow|pink" data-label="Aside">…</aside> </section>`: text with a side callout. Add the `pinned` class for the pin dot.
- `<div class="code-split"><div class="code-col">` … code fence … `</div><div class="side-col">…</div></div>`: a code block with a side column.
- `<div class="scribble">TEXT ↓</div>`: a handwritten note above a code block.
- `<mark>` highlights text, and `<code class="pink">` gives a pink inline code chip.

`##` headings are numbered automatically, and their badge colours cycle.

All posts, projects and reads are placeholders. Replace them with your own.

