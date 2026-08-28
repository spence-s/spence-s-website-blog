import type {Context} from '@kosmic/server';
import {getPosts} from '../blog.ts';
import Layout from '#components/layout.js';
import PostCard from '#components/post-card.js';

/**
 Serves the cacheable blog index from the repository's Markdown posts.
 */
export const get = async (ctx: Context) => {
  const posts = await getPosts();
  ctx.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');

  await ctx.render(<Layout title='Spencer Snyder — Software & Design'>
    <main className='mx-auto max-w-7xl border-x-2 border-ink'>
      <section className='hero-grid border-b-2 border-ink'>
        <div className='px-5 py-16 sm:px-8 sm:py-24 lg:py-32'>
          <p className='section-label'>Software engineer / occasional writer</p>
          <h1 className='mt-6 max-w-5xl text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.78] font-black tracking-[-0.085em] uppercase'>
            Notes from<br />the sharp edge.
          </h1>
          <p className='mt-10 max-w-2xl text-lg leading-8 sm:text-xl'>
            Ideas, experiments, and practical lessons from building software for the web.
          </p>
        </div>
        <aside className='signal-panel' aria-label='Site topics'>
          <span>Code</span>
          <span>Systems</span>
          <span>Design</span>
        </aside>
      </section>

      <section className='px-5 py-14 sm:px-8 sm:py-20' aria-labelledby='latest-posts'>
        <div className='mb-10 flex items-end justify-between gap-4 border-b-2 border-ink pb-4'>
          <h2 id='latest-posts' className='text-2xl font-black tracking-[-0.04em] uppercase sm:text-3xl'>
            Latest writing
          </h2>
          <span className='font-mono text-sm font-bold'>({posts.length.toString().padStart(2, '0')})</span>
        </div>
        <div className='grid gap-8 md:grid-cols-2'>
          {posts.map(post => <PostCard key={post.slug} post={post} />)}
        </div>
      </section>
    </main>
  </Layout>);
};
