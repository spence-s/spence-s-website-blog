import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import matter from 'gray-matter';
import {marked} from 'marked';
import {z} from 'zod';

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

const postMetadataSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.coerce.date().transform(date => date.toISOString().slice(0, 10)),
  tags: z.array(z.string().min(1)).default([]),
});

export type PostSummary = z.output<typeof postMetadataSchema> & {
  readonly slug: string;
};

export type Post = PostSummary & {
  readonly html: string;
};

/**
 Reads repository-owned Markdown on demand so local edits appear immediately.
 */
export async function getPosts(): Promise<PostSummary[]> {
  const entries = await fs.readdir(postsDirectory, {withFileTypes: true});
  const posts = await Promise.all(entries
    .filter(entry => entry.isFile() && entry.name.endsWith('.md'))
    .map(async entry => {
      const slug = path.basename(entry.name, '.md');
      const source = await fs.readFile(path.join(postsDirectory, entry.name), 'utf8');
      const {data} = matter(source);

      return {slug, ...postMetadataSchema.parse(data)};
    }));

  return posts.toSorted((left, right) => right.date.localeCompare(left.date));
}

/**
 Resolves a slug from the known post list before reading or rendering its file.
 */
export async function getPost(slug: string): Promise<Post | undefined> {
  const posts = await getPosts();
  const post = posts.find(candidate => candidate.slug === slug);
  if (!post) {
    return undefined;
  }

  const source = await fs.readFile(path.join(postsDirectory, `${post.slug}.md`), 'utf8');
  const {content} = matter(source);

  return {...post, html: await marked.parse(content)};
}
