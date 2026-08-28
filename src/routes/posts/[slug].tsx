import type {Context} from '@kosmic/server';
import {getPost} from '../../blog.ts';
import Layout from '#components/layout.js';

/**
 Renders one cacheable article while keeping unknown slugs out of the filesystem.
 */
export const get = async (ctx: Context) => {
  const post = await getPost(ctx.params?.slug ?? '');
  ctx.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');

  if (!post) {
    ctx.status = 404;
    await ctx.render(<Layout title='Post not found — Spencer Snyder'>
      <main className='mx-auto min-h-[70vh] max-w-7xl border-x-2 border-ink px-5 py-24 sm:px-8'>
        <p className='section-label'>404 / missing</p>
        <h1 className='mt-6 text-6xl leading-none font-black tracking-[-0.07em] uppercase sm:text-8xl'>
          That page has left the grid.
        </h1>
        <a className='action-link mt-12' href='/'>← Back to writing</a>
      </main>
    </Layout>);
    return;
  }

  await ctx.render(<Layout title={`${post.title} — Spencer Snyder`} description={post.description}>
    <main className='mx-auto max-w-7xl border-x-2 border-ink'>
      <article>
        <header className='article-header'>
          <div>
            <a className='section-label hover:underline' href='/'>← All writing</a>
            <h1 className='mt-8 max-w-5xl text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.84] font-black tracking-[-0.075em] uppercase'>
              {post.title}
            </h1>
            <p className='mt-8 max-w-2xl text-lg leading-8 sm:text-xl'>{post.description}</p>
          </div>
          <div className='article-meta'>
            <time dateTime={post.date}>{post.date.replaceAll('-', ' / ')}</time>
            {post.tags.map(tag => <span key={tag}>#{tag}</span>)}
          </div>
        </header>
        <div className='article-body' dangerouslySetInnerHTML={{__html: post.html}} />
      </article>
    </main>
  </Layout>);
};
