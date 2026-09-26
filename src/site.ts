import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE = {
  name: 'Nicolás Abarca',
  handle: 'nicoabarca',
  description: 'Engineer, builder, writer. Notes on software, data, process mining and things I am learning.',
  github: 'https://github.com/nicoabarca',
  githubUser: 'nicoabarca',
  linkedin: 'https://www.linkedin.com/in/nicolas-a-08b9a312b',
  allProjects: 'https://github.com/nicoabarca?tab=repositories',
};

/** Sections that are hidden until they have content. Disabled pages redirect home and drop out of the nav. */
export const FEATURES = {
  blog: false,
  reads: false,
};

export const HOME_LIMIT = 5;

/** Tag → accent colour. Unknown tags fall back to yellow. */
export const TAG_COLORS: Record<string, string> = {
  'Process Mining': 'var(--yellow)',
  'Web Dev': 'var(--blue)',
  Writing: 'var(--pink)',
  Research: 'var(--green)',
  Data: 'var(--yellow)',
};

/** Tags offered as filters on the blog page (after "All"). */
export const BLOG_TAGS = ['Process Mining', 'Web Dev', 'Data', 'Research', 'Writing'];

export const tagColor = (tag: string) => TAG_COLORS[tag] ?? 'var(--yellow)';

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const formatMonth = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
};

export function readTime(post: CollectionEntry<'blog'>) {
  if (post.data.readTime) return post.data.readTime;
  const words = (post.body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

/** Published posts, newest first. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
