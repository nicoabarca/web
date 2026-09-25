# Nicolás Abarca: personal site + blog

This is a comic / neo-brutalist personal site built with [Astro](https://astro.build). It has light and dark themes and works on phones and desktops. It implements `project/Comic Personal Site.dc.html` from the Claude Design handoff described below.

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

---

# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Read the chat transcripts first.** There are 1 chat transcript(s) in `chats/`. The transcripts show the full back-and-forth between the user and the design assistant — they tell you **what the user actually wants** and **where they landed** after iterating. Don't skip them. The final HTML files are the output, but the chat is where the intent lives.

**Read `project/Comic Personal Site.dc.html` in full.** The user had this file open when they triggered the handoff, so it's almost certainly the primary design they want built. Read it top to bottom — don't skim. Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `README.md` — this file
- `chats/` — conversation transcripts (read these!)
- `project/` — the `Comic Personal Site Mockups` project files (HTML prototypes, assets, components)
