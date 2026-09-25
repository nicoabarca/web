# Comic style personal website mockups

_Started 2026-09-25 22:42 UTC_

---

## User

Use the following mockups images to create a personal website + blog using a comic style. Please create the mockup for initial view, blog view and specific blog entry view.

Make the mockup for light/dark mode, also make it responsive.

## User

Found issues — fixing…

## User

Found issues — fixing…

## Assistant

_[tool: dc_html_str_replace]_

## User

For the index view, instead of having the cards below the hero. Just have a two column layout. Left column with title projects and below rows with the names of my projects, mostly links to github.
Right columns with title Blog, and rows with the blog image (small), besides the title and below both in grim characters the day of publishing

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

On the home view, the topic cards are gone and there are now two columns below the hero:

- **Projects (left):** each row shows a project name and a short description, with a "GitHub ↗" tag that opens the repo in a new tab.
- **Blog (right):** each row has a small post image, the title beside it, and the publish date below in small grey text. Clicking a row opens that post, and "All posts →" goes to the blog page.

On narrow screens the two columns stack.

The project names, descriptions and GitHub links are placeholders I made up, so send me your real repos and I'll swap them in. The "Read the Blog" button row under the columns is still there; I can remove it if you'd rather not have it. A background check is still running.

## User

So in the both project and blog rows should show maximum 5 rows, both with same height. Add the "All projects" button beside projects if I have more than 5 projects, else dont show it.

In the initial view project table  will show my most important ones. Blog table will show only the most recent blog posts.

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

Both lists on the home page now show at most 5 rows, and every row in both is the same height, so the two tables line up.

- **Projects:** shows your 5 most important projects, ordered by a ranking list you can edit.
- **All projects:** the link sits beside the Projects title and only shows when you have more than 5 projects. I added 2 extra placeholder projects so you can see it; the link goes to a GitHub repositories page I guessed from the placeholder links.
- **Blog:** shows the 5 most recent posts, newest first.

Long blog titles are cut at two lines and project descriptions at one line, which keeps the rows even. A background check is still running.

## User

Add a new tab where i will put my most recent reads. I'll post both books and blog posts, so its important to have a tag to separate them.

## Assistant

_[tool: run_script]_

_[tool: dc_set_props]_

_[tool: ready_for_verification]_

I added a **Reads** tab to the nav. Each read has a type tag, **Book** (yellow) or **Blog post** (blue), and filter buttons at the top show All, Books or Blog posts with a count for each.

Each row shows:
- a small image, tall like a book cover for books and wide like a thumbnail for posts
- the title and the author or source
- the month you read it
- a one-line note
- a link that opens in a new tab

The 5 reads in the list are placeholders, and their links don't go anywhere yet; send me your real list and I'll swap it in. I also added Reads to the starting-view options in the Tweaks panel. A background check is still running.

## User

Add a section with my socials, one poiting to github (https://github.com/nicoabarca), other to linkedin (www.linkedin.com/in/nicolas-a-08b9a312b)

## Assistant

_[tool: run_script]_

_[tool: ready_for_verification]_

I added GitHub (@nicoabarca) and LinkedIn buttons to the home page, just below your intro paragraph. Both open in a new tab.

I also changed the placeholder project links and the "All projects" link to use your real GitHub username (nicoabarca).

