import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE = {
  name: 'Nicolás Abarca',
  description: 'Engineer, builder, writer. Notes on software, data, process mining and things I am learning.',
  github: 'https://github.com/nicoabarca',
  githubUser: 'nicoabarca',
  linkedin: 'https://www.linkedin.com/in/nicolas-a-08b9a312b',
};

/** Tags offered as filters on the blog page (after "all"). */
export const BLOG_TAGS = ['Process Mining', 'Web Dev', 'Data', 'Research', 'Writing'];

/** "Web Dev" → "#web-dev" */
export const tagSlug = (tag: string) => '#' + tag.toLowerCase().replace(/\s+/g, '-');

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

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
