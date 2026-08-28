import assert from 'node:assert/strict';
import test from 'node:test';
import {getPost, getPosts} from '../src/blog.ts';

/**
 Protects the complete file-to-HTML path used by both public routes.
 */
void test('loads and renders repository Markdown', async () => {
  const posts = await getPosts();

  assert.ok(posts.length > 0);
  assert.equal(posts[0]?.slug, 'hello-world');

  const post = await getPost('hello-world');
  assert.match(post?.html ?? '', /<h2>What belongs here<\/h2>/v);
  assert.equal(await getPost('../package'), undefined);
});
